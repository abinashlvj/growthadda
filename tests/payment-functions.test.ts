import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import createOrderHandler from "../api/payments/create-order.js";
import downloadHandler from "../api/payments/download.js";
import verifyOrderHandler from "../api/payments/verify-order.js";
import type { ApiRequest } from "../api-lib/cashfree.js";
import {
  OFFER_PRICE,
  SUPPORTED_COURSE_PRICES,
} from "../src/config/pricing.js";

const originalFetch = globalThis.fetch;
const originalEnvironment = {
  appId: process.env.CASHFREE_APP_ID,
  secretKey: process.env.CASHFREE_SECRET_KEY,
  environment: process.env.CASHFREE_ENV,
  appUrl: process.env.APP_URL,
};

let orderStatus = "ACTIVE";
let orderAmount = OFFER_PRICE;
const receivedCreateOrder: { value: Record<string, unknown> | null } = {
  value: null,
};

function getReceivedCreateOrder() {
  return receivedCreateOrder.value;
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

    if (url === "https://sandbox.cashfree.com/pg/orders" && init?.method === "POST") {
      receivedCreateOrder.value = JSON.parse(
        String(init.body),
      ) as Record<string, unknown>;
      return Response.json({
        order_id: receivedCreateOrder.value.order_id,
        order_amount: receivedCreateOrder.value.order_amount,
        order_currency: receivedCreateOrder.value.order_currency,
        order_status: "ACTIVE",
        payment_session_id: "test-payment-session",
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

test("order creation uses the server-side course price", async () => {
  receivedCreateOrder.value = null;
  orderAmount = OFFER_PRICE;
  const server = await startHandlerServer(createOrderHandler, {
    name: "Test Learner",
    email: "learner@example.com",
    phone: "+91 98765 43210",
    amount: 0.01,
    idempotencyKey: randomUUID(),
  });

  try {
    const response = await originalFetch(`${server.url}/api/payments/create-order`, {
      method: "POST",
    });
    const payload: unknown = await response.json();
    const createdOrder = getReceivedCreateOrder();

    assert.equal(response.status, 200);
    assert.ok(createdOrder);
    assert.equal(createdOrder.order_amount, OFFER_PRICE);
    assert.equal(createdOrder.order_currency, "INR");
    const orderMeta = createdOrder.order_meta;
    assert.equal(
      typeof orderMeta === "object" &&
        orderMeta !== null &&
        "return_url" in orderMeta
        ? orderMeta.return_url
        : undefined,
      "https://growthadda.in/alankarpdfbook/payment-callback?order_id={order_id}",
    );
    const customerDetails = createdOrder.customer_details;
    assert.equal(
      typeof customerDetails === "object" &&
        customerDetails !== null &&
        "customer_phone" in customerDetails
        ? customerDetails.customer_phone
        : undefined,
      "9876543210",
    );
    assert.deepEqual(payload, {
      orderId: createdOrder.order_id,
      paymentSessionId: "test-payment-session",
      mode: "sandbox",
    });
  } finally {
    await server.close();
  }
});

test("one-time offer order uses the server-side special price", async () => {
  receivedCreateOrder.value = null;
  const server = await startHandlerServer(createOrderHandler, {
    name: "Test Learner",
    email: "learner@example.com",
    phone: "+91 98765 43210",
    oneTimeOffer: true,
    idempotencyKey: randomUUID(),
  });

  try {
    const response = await originalFetch(`${server.url}/api/payments/create-order`, {
      method: "POST",
    });
    const createdOrder = getReceivedCreateOrder();

    assert.equal(response.status, 200);
    assert.equal(createdOrder?.order_amount, SUPPORTED_COURSE_PRICES[1]);
  } finally {
    await server.close();
  }
});

test("payment verification accepts current and legacy course prices", async () => {
  orderStatus = "PAID";
  const server = await startHandlerServer(verifyOrderHandler);
  const orderId = `ga_${"c".repeat(32)}`;

  try {
    for (const amount of SUPPORTED_COURSE_PRICES) {
      orderAmount = amount;
      const response = await originalFetch(
        `${server.url}/api/payments/verify-order?order_id=${orderId}`,
      );

      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), {
        orderId,
        status: "PAID",
        amount,
      });
    }
  } finally {
    await server.close();
  }
});

test("PDF download is denied until Cashfree confirms a paid order", async () => {
  orderStatus = "ACTIVE";
  orderAmount = OFFER_PRICE;
  const server = await startHandlerServer(downloadHandler);
  const orderId = `ga_${"a".repeat(32)}`;

  try {
    const response = await originalFetch(
      `${server.url}/api/payments/download?order_id=${orderId}`,
    );
    assert.equal(response.status, 403);
    assert.match(await response.text(), /available after successful payment/i);
  } finally {
    await server.close();
  }
});

test("PDF download supports all current and legacy prices after payment", async () => {
  orderStatus = "PAID";
  const server = await startHandlerServer(downloadHandler);

  try {
    for (const [index, amount] of SUPPORTED_COURSE_PRICES.entries()) {
      orderAmount = amount;
      const orderId = `ga_${String(index + 1).repeat(32)}`;
      const response = await originalFetch(
        `${server.url}/api/payments/download?order_id=${orderId}`,
      );
      const pdf = Buffer.from(await response.arrayBuffer());

      assert.equal(response.status, 200);
      assert.equal(response.headers.get("content-type"), "application/pdf");
      assert.match(
        response.headers.get("content-disposition") || "",
        /4-Days-35-Powerful-Alankars\.pdf/,
      );
      assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
    }
  } finally {
    await server.close();
  }
});
