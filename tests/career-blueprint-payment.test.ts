import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import configHandler from "../api/payments/career-blueprint/config.js";
import createOrderHandler from "../api/payments/career-blueprint/create-order.js";
import downloadHandler from "../api/payments/career-blueprint/download.js";
import verifyOrderHandler from "../api/payments/career-blueprint/verify-order.js";
import {
  createCareerBlueprintCashfreeOrder,
  fetchCareerBlueprintCashfreeOrder,
} from "../api-lib/cashfree.js";
import type { ApiRequest } from "../api-lib/cashfree.js";
import { isCareerBlueprintPdfReady } from "../api-lib/career-blueprint.js";
import {
  CAREER_BLUEPRINT_OFFER_PRICE,
  CAREER_BLUEPRINT_PRICE,
} from "../src/config/careerBlueprint.js";

const originalFetch = globalThis.fetch;
const originalEnvironment = {
  appId: process.env.CASHFREE_APP_ID,
  secretKey: process.env.CASHFREE_SECRET_KEY,
  environment: process.env.CASHFREE_ENV,
  appUrl: process.env.APP_URL,
};

let orderStatus = "ACTIVE";
let orderAmount = CAREER_BLUEPRINT_OFFER_PRICE;
let createdOrder: Record<string, unknown> | null = null;

function getCreatedOrder() {
  return createdOrder;
}

before(() => {
  process.env.CASHFREE_APP_ID = "test-app-id";
  process.env.CASHFREE_SECRET_KEY = "test-secret";
  process.env.CASHFREE_ENV = "sandbox";
  process.env.APP_URL = "https://growthadda.in";

  globalThis.fetch = async (input, init) => {
    const url =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.href
          : input.url;

    if (
      url === "https://sandbox.cashfree.com/pg/orders" &&
      init?.method === "POST"
    ) {
      createdOrder = JSON.parse(String(init.body)) as Record<string, unknown>;
      return Response.json({
        order_id: createdOrder.order_id,
        order_amount: createdOrder.order_amount,
        order_currency: createdOrder.order_currency,
        order_status: "ACTIVE",
        payment_session_id: "career-blueprint-session",
      });
    }

    if (url.startsWith("https://sandbox.cashfree.com/pg/orders/")) {
      return Response.json({
        order_id: decodeURIComponent(url.split("/").at(-1) || ""),
        order_amount: orderAmount,
        order_currency: "INR",
        order_status: orderStatus,
      });
    }

    return originalFetch(input, init);
  };
});

after(() => {
  globalThis.fetch = originalFetch;

  if (originalEnvironment.appId === undefined) {
    delete process.env.CASHFREE_APP_ID;
  } else {
    process.env.CASHFREE_APP_ID = originalEnvironment.appId;
  }
  if (originalEnvironment.secretKey === undefined) {
    delete process.env.CASHFREE_SECRET_KEY;
  } else {
    process.env.CASHFREE_SECRET_KEY = originalEnvironment.secretKey;
  }
  if (originalEnvironment.environment === undefined) {
    delete process.env.CASHFREE_ENV;
  } else {
    process.env.CASHFREE_ENV = originalEnvironment.environment;
  }
  if (originalEnvironment.appUrl === undefined) {
    delete process.env.APP_URL;
  } else {
    process.env.APP_URL = originalEnvironment.appUrl;
  }
});

async function startHandlerServer(
  handler: (request: ApiRequest, response: ServerResponse) => void,
  body?: unknown,
) {
  const server = createServer((request, response) => {
    if (body !== undefined) {
      Object.assign(request, { body });
    }
    void handler(request as ApiRequest, response);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  const address = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${address.port}`,
    close: () =>
      new Promise<void>((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  };
}

test("Career Blueprint PDF readiness rejects the placeholder marker", () => {
  assert.equal(
    isCareerBlueprintPdfReady(
      Buffer.from("%PDF-1.4\nCAREER_BLUEPRINT_REPLACE_BEFORE_LAUNCH"),
    ),
    false,
  );
  assert.equal(
    isCareerBlueprintPdfReady(Buffer.from("%PDF-1.4\nFinal PDF content")),
    true,
  );
  assert.equal(isCareerBlueprintPdfReady(Buffer.from("not a PDF")), false);
});

test("Career Blueprint Cashfree order uses the server-side ₹49 offer price", async () => {
  createdOrder = null;
  const { order, mode } = await createCareerBlueprintCashfreeOrder({
    name: "Test Learner",
    email: "learner@example.com",
    phone: "9876543210",
    returnUrl:
      "https://growthadda.in/careerblueprint/paymentstatus?order_id={order_id}",
    idempotencyKey: randomUUID(),
  });

  assert.equal(mode, "sandbox");
  const submittedOrder = getCreatedOrder();
  assert.ok(submittedOrder);
  assert.equal(CAREER_BLUEPRINT_PRICE, 49);
  assert.equal(CAREER_BLUEPRINT_OFFER_PRICE, 49);
  assert.equal(submittedOrder.order_amount, CAREER_BLUEPRINT_OFFER_PRICE);
  assert.equal(submittedOrder.order_currency, "INR");
  assert.match(order.order_id, /^cb_[a-f0-9]{32}$/);
  assert.equal(order.order_amount, CAREER_BLUEPRINT_OFFER_PRICE);
  assert.equal(order.payment_session_id, "career-blueprint-session");
  assert.deepEqual(submittedOrder.order_meta, {
    return_url:
      "https://growthadda.in/careerblueprint/paymentstatus?order_id={order_id}",
  });
});

test("Career Blueprint verification accepts only its own correctly priced orders", async () => {
  const orderId = `cb_${"c".repeat(32)}`;
  orderStatus = "PAID";
  orderAmount = CAREER_BLUEPRINT_OFFER_PRICE;
  const order = await fetchCareerBlueprintCashfreeOrder(orderId);
  assert.equal(order.order_status, "PAID");
  assert.equal(order.order_amount, CAREER_BLUEPRINT_OFFER_PRICE);

  orderAmount = CAREER_BLUEPRINT_OFFER_PRICE + 1;
  await assert.rejects(fetchCareerBlueprintCashfreeOrder(orderId));
  await assert.rejects(
    fetchCareerBlueprintCashfreeOrder(`ga_${"c".repeat(32)}`),
  );
});

test("Career Blueprint order creation is available with the final PDF installed", async () => {
  createdOrder = null;
  const server = await startHandlerServer(createOrderHandler, {
    name: "Test Learner",
    email: "learner@example.com",
    phone: "+91 98765 43210",
    idempotencyKey: randomUUID(),
  });

  try {
    const response = await originalFetch(
      `${server.url}/api/payments/career-blueprint/create-order`,
      { method: "POST" },
    );
    const payload = await response.json();

    assert.equal(response.status, 200);
    assert.match(payload.orderId, /^cb_[a-f0-9]{32}$/);
    assert.equal(payload.paymentSessionId, "career-blueprint-session");
    assert.equal(getCreatedOrder()?.order_amount, CAREER_BLUEPRINT_OFFER_PRICE);
  } finally {
    await server.close();
  }
});

test("Career Blueprint checkout config is available with the final PDF installed", async () => {
  const server = await startHandlerServer(configHandler);

  try {
    const response = await originalFetch(
      `${server.url}/api/payments/career-blueprint/config`,
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      checkoutAvailable: true,
      mode: "sandbox",
    });
  } finally {
    await server.close();
  }
});

test("Career Blueprint checkout config reports missing Cashfree credentials", async () => {
  const appId = process.env.CASHFREE_APP_ID;
  const secretKey = process.env.CASHFREE_SECRET_KEY;
  delete process.env.CASHFREE_APP_ID;
  delete process.env.CASHFREE_SECRET_KEY;
  const server = await startHandlerServer(configHandler);

  try {
    const response = await originalFetch(
      `${server.url}/api/payments/career-blueprint/config`,
    );
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {
      error: "Payments are not configured yet. Please try again later.",
    });
  } finally {
    await server.close();
    if (appId === undefined) delete process.env.CASHFREE_APP_ID;
    else process.env.CASHFREE_APP_ID = appId;
    if (secretKey === undefined) delete process.env.CASHFREE_SECRET_KEY;
    else process.env.CASHFREE_SECRET_KEY = secretKey;
  }
});

test("Career Blueprint download requires payment and the final PDF asset", async () => {
  const orderId = `cb_${"d".repeat(32)}`;
  orderAmount = CAREER_BLUEPRINT_OFFER_PRICE;
  const server = await startHandlerServer(downloadHandler);

  try {
    orderStatus = "ACTIVE";
    const unpaidResponse = await originalFetch(
      `${server.url}/api/payments/career-blueprint/download?order_id=${orderId}`,
    );
    assert.equal(unpaidResponse.status, 403);

    orderStatus = "PAID";
    const paidResponse = await originalFetch(
      `${server.url}/api/payments/career-blueprint/download?order_id=${orderId}`,
    );
    assert.equal(paidResponse.status, 200);
    assert.equal(paidResponse.headers.get("content-type"), "application/pdf");
    assert.equal(
      paidResponse.headers.get("content-disposition"),
      'attachment; filename="The-Career-Blueprint.pdf"',
    );

    const pdf = Buffer.from(await paidResponse.arrayBuffer());
    assert.ok(pdf.length > 4_500_000);
    assert.equal(pdf.subarray(0, 5).toString("ascii"), "%PDF-");
    assert.equal(
      pdf.includes(Buffer.from("CAREER_BLUEPRINT_REPLACE_BEFORE_LAUNCH")),
      false,
    );
  } finally {
    await server.close();
  }
});

test("Career Blueprint verification endpoint returns the confirmed order status", async () => {
  const orderId = `cb_${"e".repeat(32)}`;
  orderStatus = "PAID";
  orderAmount = CAREER_BLUEPRINT_OFFER_PRICE;
  const server = await startHandlerServer(verifyOrderHandler);

  try {
    const response = await originalFetch(
      `${server.url}/api/payments/career-blueprint/verify-order?order_id=${orderId}`,
    );
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      orderId,
      status: "PAID",
      amount: CAREER_BLUEPRINT_OFFER_PRICE,
    });
  } finally {
    await server.close();
  }
});
