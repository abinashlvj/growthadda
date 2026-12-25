import type { IncomingMessage, ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";
import {
  SUPPORTED_COURSE_PRICES,
} from "../src/config/pricing.js";
import { CAREER_BLUEPRINT_OFFER_PRICE } from "../src/config/careerBlueprint.js";

export type CashfreeMode = "sandbox" | "production";

export interface ApiRequest extends IncomingMessage {
  body?: unknown;
}

export class PaymentConfigurationError extends Error {}

export class CashfreeApiError extends Error {
  constructor(readonly status: number) {
    super(`Cashfree API returned ${status}`);
  }
}

interface CashfreeOrder {
  order_id: string;
  order_amount: number;
  order_currency: string;
  order_status: string;
  payment_session_id?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function writeJson(
  response: ServerResponse,
  status: number,
  data: Record<string, unknown>,
) {
  response.statusCode = status;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store");
  response.end(JSON.stringify(data));
}

export function readCashfreeMode(): CashfreeMode {
  const configuredMode = process.env.CASHFREE_ENV?.trim().toLowerCase();
  if (!configuredMode || configuredMode === "sandbox") return "sandbox";
  if (configuredMode === "production") return "production";
  throw new PaymentConfigurationError(
    "CASHFREE_ENV must be either sandbox or production.",
  );
}

export function hasCashfreeCredentials(): boolean {
  return Boolean(
    process.env.CASHFREE_APP_ID?.trim() &&
      process.env.CASHFREE_SECRET_KEY?.trim(),
  );
}

function getCashfreeConfig() {
  const appId = process.env.CASHFREE_APP_ID?.trim();
  const secretKey = process.env.CASHFREE_SECRET_KEY?.trim();
  if (!appId || !secretKey) {
    throw new PaymentConfigurationError(
      "Cashfree API credentials are not configured.",
    );
  }

  const mode = readCashfreeMode();
  return {
    appId,
    secretKey,
    mode,
    baseUrl:
      mode === "production"
        ? "https://api.cashfree.com/pg"
        : "https://sandbox.cashfree.com/pg",
  };
}

export function getPublicSiteUrl(): string {
  const configuredUrl = process.env.APP_URL?.trim();
  const vercelHost =
    process.env.VERCEL_URL?.trim() ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const rawUrl =
    configuredUrl || (vercelHost ? `https://${vercelHost}` : undefined);

  if (!rawUrl) {
    throw new PaymentConfigurationError(
      "Set APP_URL or deploy this function on Vercel.",
    );
  }

  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new PaymentConfigurationError("APP_URL must be an absolute URL.");
  }

  const isLocalhost =
    url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" && !(isLocalhost && url.protocol === "http:")) {
    throw new PaymentConfigurationError(
      "APP_URL must use HTTPS except for localhost.",
    );
  }

  return url.origin;
}

async function cashfreeRequest(path: string, init?: RequestInit): Promise<unknown> {
  const config = getCashfreeConfig();
  const response = await fetch(`${config.baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "x-api-version": "2026-01-01",
      "x-client-id": config.appId,
      "x-client-secret": config.secretKey,
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new CashfreeApiError(response.status);
  }

  return response.json() as Promise<unknown>;
}

function parseCashfreeOrder(value: unknown): CashfreeOrder {
  if (!isRecord(value)) {
    throw new Error("Cashfree returned an invalid order response.");
  }

  const orderId = value.order_id;
  const amount = value.order_amount;
  const currency = value.order_currency;
  const status = value.order_status;
  const paymentSessionId = value.payment_session_id;

  if (
    typeof orderId !== "string" ||
    typeof amount !== "number" ||
    typeof currency !== "string" ||
    typeof status !== "string"
  ) {
    throw new Error("Cashfree returned an incomplete order response.");
  }

  return {
    order_id: orderId,
    order_amount: amount,
    order_currency: currency,
    order_status: status,
    ...(typeof paymentSessionId === "string"
      ? { payment_session_id: paymentSessionId }
      : {}),
  };
}

export async function createCashfreeOrder(
  input: {
    name: string;
    email: string;
    phone: string;
    returnUrl: string;
    idempotencyKey: string;
    oneTimeOffer: boolean;
  },
): Promise<{ order: CashfreeOrder; mode: CashfreeMode }> {
  const mode = readCashfreeMode();
  const amount = input.oneTimeOffer
    ? SUPPORTED_COURSE_PRICES[1]
    : SUPPORTED_COURSE_PRICES[0];
  const order = parseCashfreeOrder(
    await cashfreeRequest("/orders", {
      method: "POST",
      headers: { "x-idempotency-key": input.idempotencyKey },
      body: JSON.stringify({
        order_id: `ga_${randomUUID().replaceAll("-", "")}`,
        order_amount: amount,
        order_currency: "INR",
        customer_details: {
          customer_id: `ga_${randomUUID()}`,
          customer_name: input.name,
          customer_email: input.email,
          customer_phone: input.phone,
        },
        order_meta: {
          return_url: input.returnUrl,
        },
        order_note: "Growth Adda course PDF",
      }),
    }),
  );

  if (order.order_amount !== amount || order.order_currency !== "INR") {
    throw new Error("Cashfree order amount did not match the requested course price.");
  }

  if (!order.payment_session_id) {
    throw new Error("Cashfree did not return a payment session.");
  }

  return { order, mode };
}

export async function createCareerBlueprintCashfreeOrder(
  input: {
    name: string;
    email: string;
    phone: string;
    returnUrl: string;
    idempotencyKey: string;
  },
): Promise<{ order: CashfreeOrder; mode: CashfreeMode }> {
  const mode = readCashfreeMode();
  const orderId = `cb_${randomUUID().replaceAll("-", "")}`;
  const order = parseCashfreeOrder(
    await cashfreeRequest("/orders", {
      method: "POST",
      headers: { "x-idempotency-key": input.idempotencyKey },
      body: JSON.stringify({
        order_id: orderId,
        order_amount: CAREER_BLUEPRINT_OFFER_PRICE,
        order_currency: "INR",
        customer_details: {
          customer_id: `cb_${randomUUID()}`,
          customer_name: input.name,
          customer_email: input.email,
          customer_phone: input.phone,
        },
        order_meta: {
          return_url: input.returnUrl,
        },
        order_note: "Growth Adda Career Blueprint e-book",
      }),
    }),
  );

  if (
    order.order_id !== orderId ||
    order.order_amount !== CAREER_BLUEPRINT_OFFER_PRICE ||
    order.order_currency !== "INR"
  ) {
    throw new Error(
      "Cashfree order details did not match the Career Blueprint checkout.",
    );
  }

  if (!order.payment_session_id) {
    throw new Error("Cashfree did not return a payment session.");
  }

  return { order, mode };
}

export async function fetchCashfreeOrder(orderId: string): Promise<CashfreeOrder> {
  const order = parseCashfreeOrder(
    await cashfreeRequest(`/orders/${encodeURIComponent(orderId)}`),
  );

  if (
    !SUPPORTED_COURSE_PRICES.some((price) => price === order.order_amount) ||
    order.order_currency !== "INR"
  ) {
    throw new Error("Cashfree order amount did not match the course price.");
  }

  return order;
}

export async function fetchCareerBlueprintCashfreeOrder(
  orderId: string,
): Promise<CashfreeOrder> {
  if (!isCareerBlueprintOrderId(orderId)) {
    throw new Error("Invalid Career Blueprint order ID.");
  }

  const order = parseCashfreeOrder(
    await cashfreeRequest(`/orders/${encodeURIComponent(orderId)}`),
  );

  if (
    order.order_id !== orderId ||
    order.order_amount !== CAREER_BLUEPRINT_OFFER_PRICE ||
    order.order_currency !== "INR"
  ) {
    throw new Error(
      "Cashfree order details did not match the Career Blueprint offer price.",
    );
  }

  return order;
}

export function isCashfreeOrderId(value: string): boolean {
  return /^ga_[a-f0-9]{32}$/.test(value);
}

export function isCareerBlueprintOrderId(value: string): boolean {
  return /^cb_[a-f0-9]{32}$/.test(value);
}
