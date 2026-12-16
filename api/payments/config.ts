import type { ServerResponse } from "node:http";
import {
  PaymentConfigurationError,
  readCashfreeMode,
  writeJson,
} from "../../api-lib/cashfree.js";
import type { ApiRequest } from "../../api-lib/cashfree.js";

export default function handler(
  request: ApiRequest,
  response: ServerResponse,
) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    writeJson(response, 405, { error: "Method not allowed." });
    return;
  }

  try {
    writeJson(response, 200, { mode: readCashfreeMode() });
  } catch (error) {
    if (error instanceof PaymentConfigurationError) {
      console.error("Cashfree configuration error:", error.message);
      writeJson(response, 503, {
        error: "Payment checkout is not configured yet.",
      });
      return;
    }

    console.error("Cashfree checkout configuration failed:", error);
    writeJson(response, 500, {
      error: "Payment checkout is unavailable right now.",
    });
  }
}
