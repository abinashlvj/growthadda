import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import type { ServerResponse } from 'node:http';
import {
  CashfreeApiError,
  PaymentConfigurationError,
  fetchCareerBlueprintCashfreeOrder,
  isCareerBlueprintOrderId,
  writeJson,
} from '../../../api-lib/cashfree.js';
import {
  CareerBlueprintPdfUnavailable,
  getReadyCareerBlueprintPdfPath,
} from '../../../api-lib/career-blueprint.js';
import { CAREER_BLUEPRINT_PDF_FILENAME } from '../../../src/config/careerBlueprint.js';
import type { ApiRequest } from '../../../api-lib/cashfree.js';

export default async function handler(
  request: ApiRequest,
  response: ServerResponse,
) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    writeJson(response, 405, { error: 'Method not allowed.' });
    return;
  }

  const requestUrl = new URL(request.url || '/', 'https://growthadda.invalid');
  const orderId = requestUrl.searchParams.get('order_id')?.trim() || '';
  if (!isCareerBlueprintOrderId(orderId)) {
    writeJson(response, 400, { error: 'A valid order ID is required.' });
    return;
  }

  try {
    const order = await fetchCareerBlueprintCashfreeOrder(orderId);
    if (order.order_status !== 'PAID') {
      writeJson(response, 403, {
        error: 'The Career Blueprint PDF is available after successful payment.',
      });
      return;
    }

    const pdfPath = await getReadyCareerBlueprintPdfPath();
    response.statusCode = 200;
    response.setHeader('Content-Type', 'application/pdf');
    response.setHeader(
      'Content-Disposition',
      `attachment; filename="${CAREER_BLUEPRINT_PDF_FILENAME}"`,
    );
    response.setHeader('Cache-Control', 'private, no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    await pipeline(createReadStream(pdfPath), response);
  } catch (error) {
    if (response.headersSent) {
      console.error('Career Blueprint PDF stream failed:', error);
      response.destroy(error instanceof Error ? error : undefined);
      return;
    }

    if (error instanceof CareerBlueprintPdfUnavailable) {
      writeJson(response, 503, {
        error: 'The final Career Blueprint PDF is not available yet.',
      });
      return;
    }

    if (error instanceof PaymentConfigurationError) {
      console.error('Cashfree configuration error:', error.message);
      writeJson(response, 503, {
        error: 'PDF delivery is unavailable right now.',
      });
      return;
    }

    if (error instanceof CashfreeApiError) {
      console.error('Career Blueprint download verification failed:', error.status);
      writeJson(response, 502, {
        error: 'Unable to verify payment for this download.',
      });
      return;
    }

    console.error('Career Blueprint PDF delivery failed:', error);
    writeJson(response, 500, {
      error: 'Unable to prepare the PDF download right now.',
    });
  }
}
