import type { ServerResponse } from 'node:http';
import {
  CashfreeApiError,
  PaymentConfigurationError,
  fetchCareerBlueprintCashfreeOrder,
  isCareerBlueprintOrderId,
  writeJson,
} from '../../../api-lib/cashfree.js';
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
    writeJson(response, 200, {
      orderId: order.order_id,
      status: order.order_status,
      amount: order.order_amount,
    });
  } catch (error) {
    if (error instanceof PaymentConfigurationError) {
      console.error('Cashfree configuration error:', error.message);
      writeJson(response, 503, {
        error: 'Payment verification is unavailable right now.',
      });
      return;
    }

    if (error instanceof CashfreeApiError) {
      console.error('Career Blueprint payment verification failed:', error.status);
      writeJson(response, 502, {
        error: 'Unable to verify payment right now.',
      });
      return;
    }

    console.error('Career Blueprint payment verification failed:', error);
    writeJson(response, 502, {
      error: 'Unable to verify payment right now.',
    });
  }
}
