import type { ServerResponse } from 'node:http';
import {
  PaymentConfigurationError,
  hasCashfreeCredentials,
  getPublicSiteUrl,
  readCashfreeMode,
  writeJson,
} from '../../../api-lib/cashfree.js';
import {
  CareerBlueprintPdfUnavailable,
  getReadyCareerBlueprintPdfPath,
} from '../../../api-lib/career-blueprint.js';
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

  try {
    const mode = readCashfreeMode();
    if (!hasCashfreeCredentials()) {
      throw new PaymentConfigurationError(
        'Cashfree API credentials are not configured.',
      );
    }

    getPublicSiteUrl();
    await getReadyCareerBlueprintPdfPath();
    writeJson(response, 200, { checkoutAvailable: true, mode });
  } catch (error) {
    if (error instanceof CareerBlueprintPdfUnavailable) {
      writeJson(response, 200, { checkoutAvailable: false });
      return;
    }

    if (error instanceof PaymentConfigurationError) {
      console.error('Cashfree configuration error:', error.message);
      writeJson(response, 503, {
        error: 'Payments are not configured yet. Please try again later.',
      });
      return;
    }

    console.error('Career Blueprint checkout availability failed:', error);
    writeJson(response, 500, {
      error: 'Career Blueprint checkout is unavailable right now.',
    });
  }
}
