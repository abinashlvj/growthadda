import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ServerResponse } from "node:http";
import {
  CashfreeApiError,
  PaymentConfigurationError,
  fetchCashfreeOrder,
  isCashfreeOrderId,
  writeJson,
} from "../../api-lib/cashfree.js";
import type { ApiRequest } from "../../api-lib/cashfree.js";

export default async function handler(
  request: ApiRequest,
  response: ServerResponse,
) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    writeJson(response, 405, { error: "Method not allowed." });
    return;
  }

  const requestUrl = new URL(request.url || "/", "https://growthadda.invalid");
  const orderId = requestUrl.searchParams.get("order_id")?.trim() || "";
  if (!isCashfreeOrderId(orderId)) {
    writeJson(response, 400, { error: "A valid order ID is required." });
    return;
  }

  try {
    const order = await fetchCashfreeOrder(orderId);
    if (order.order_status !== "PAID") {
      writeJson(response, 403, {
        error: "The course PDF is available after successful payment.",
      });
      return;
    }

    const pdf = await readFile(
      path.join(process.cwd(), "private", "course-workbook.pdf"),
    );
    response.statusCode = 200;
    response.setHeader("Content-Type", "application/pdf");
    response.setHeader(
      "Content-Disposition",
      'attachment; filename="4-Days-35-Powerful-Alankars.pdf"',
    );
    response.setHeader("Cache-Control", "private, no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.end(pdf);
  } catch (error) {
    if (error instanceof PaymentConfigurationError) {
      console.error("Cashfree configuration error:", error.message);
      writeJson(response, 503, {
        error: "PDF delivery is unavailable right now.",
      });
      return;
    }

    if (error instanceof CashfreeApiError) {
      console.error("Cashfree download verification failed:", error.status);
      writeJson(response, 502, {
        error: "Unable to verify payment for this download.",
      });
      return;
    }

    console.error("Paid PDF delivery failed:", error);
    writeJson(response, 500, {
      error: "Unable to prepare the PDF download right now.",
    });
  }
}
