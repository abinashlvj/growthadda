import express from "express";
import cashfreeConfigHandler from "../api/payments/config.js";
import createCashfreeOrderHandler from "../api/payments/create-order.js";
import careerBlueprintConfigHandler from "../api/payments/career-blueprint/config.js";
import createCareerBlueprintOrderHandler from "../api/payments/career-blueprint/create-order.js";
import careerBlueprintDownloadHandler from "../api/payments/career-blueprint/download.js";
import verifyCareerBlueprintOrderHandler from "../api/payments/career-blueprint/verify-order.js";
import cashfreeDownloadHandler from "../api/payments/download.js";
import verifyCashfreeOrderHandler from "../api/payments/verify-order.js";

export function createPaymentApiRouter() {
  const router = express();
  router.use(express.json({ limit: "16kb" }));

  router.all("/api/payments/config", (request, response) => {
    void cashfreeConfigHandler(request, response);
  });
  router.all("/api/payments/create-order", (request, response) => {
    void createCashfreeOrderHandler(request, response);
  });
  router.all(
    "/api/payments/career-blueprint/config",
    (request, response) => {
      void careerBlueprintConfigHandler(request, response);
    },
  );
  router.all(
    "/api/payments/career-blueprint/create-order",
    (request, response) => {
      void createCareerBlueprintOrderHandler(request, response);
    },
  );
  router.all(
    "/api/payments/career-blueprint/verify-order",
    (request, response) => {
      void verifyCareerBlueprintOrderHandler(request, response);
    },
  );
  router.all(
    "/api/payments/career-blueprint/download",
    (request, response) => {
      void careerBlueprintDownloadHandler(request, response);
    },
  );
  router.all("/api/payments/verify-order", (request, response) => {
    void verifyCashfreeOrderHandler(request, response);
  });
  router.all("/api/payments/download", (request, response) => {
    void cashfreeDownloadHandler(request, response);
  });

  return router;
}
