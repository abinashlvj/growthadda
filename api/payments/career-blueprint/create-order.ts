import type { ServerResponse } from 'node:http';
import {
  CashfreeApiError,
  PaymentConfigurationError,
  createCareerBlueprintCashfreeOrder,
  getPublicSiteUrl,
  writeJson,
} from '../../../api-lib/cashfree.js';
import {
  CareerBlueprintPdfUnavailable,
  getReadyCareerBlueprintPdfPath,
} from '../../../api-lib/career-blueprint.js';
import type { ApiRequest } from '../../../api-lib/cashfree.js';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export default async function handler(
  request: ApiRequest,
  response: ServerResponse,
) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    writeJson(response, 405, { error: 'Method not allowed.' });
    return;
  }

  if (!isRecord(request.body)) {
    writeJson(response, 400, { error: 'Invalid checkout details.' });
    return;
  }

  const name =
    typeof request.body.name === 'string' ? request.body.name.trim() : '';
  const email =
    typeof request.body.email === 'string'
      ? request.body.email.trim().toLowerCase()
      : '';
  const phone =
    typeof request.body.phone === 'string'
      ? request.body.phone.replace(/[^\d+]/g, '')
      : '';
  const phoneDigits = phone.replace(/\D/g, '');
  const normalizedPhone =
    phoneDigits.length === 12 && phoneDigits.startsWith('91')
      ? phoneDigits.slice(2)
      : phoneDigits.length === 11 && phoneDigits.startsWith('0')
        ? phoneDigits.slice(1)
        : phoneDigits;
  const idempotencyKey =
    typeof request.body.idempotencyKey === 'string'
      ? request.body.idempotencyKey
      : '';

  if (!name || name.length > 120) {
    writeJson(response, 400, { error: 'Please enter a valid name.' });
    return;
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    writeJson(response, 400, { error: 'Please enter a valid email address.' });
    return;
  }

  if (!/^\d{10}$/.test(normalizedPhone)) {
    writeJson(response, 400, { error: 'Please enter a valid phone number.' });
    return;
  }

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      idempotencyKey,
    )
  ) {
    writeJson(response, 400, { error: 'Invalid checkout request.' });
    return;
  }

  try {
    await getReadyCareerBlueprintPdfPath();
  } catch (error) {
    if (error instanceof CareerBlueprintPdfUnavailable) {
      writeJson(response, 503, {
        error:
          'Checkout is paused until the final Career Blueprint PDF is installed.',
      });
      return;
    }

    console.error('Career Blueprint PDF readiness check failed:', error);
    writeJson(response, 500, {
      error: 'Unable to prepare Career Blueprint checkout right now.',
    });
    return;
  }

  try {
    const { order, mode } = await createCareerBlueprintCashfreeOrder({
      name,
      email,
      phone: normalizedPhone,
      returnUrl: `${getPublicSiteUrl()}/careerblueprint/paymentstatus?order_id={order_id}`,
      idempotencyKey,
    });

    writeJson(response, 200, {
      orderId: order.order_id,
      paymentSessionId: order.payment_session_id,
      mode,
    });
  } catch (error) {
    if (error instanceof PaymentConfigurationError) {
      console.error('Cashfree configuration error:', error.message);
      writeJson(response, 503, {
        error: 'Payments are not configured yet. Please try again later.',
      });
      return;
    }

    if (error instanceof CashfreeApiError) {
      console.error('Career Blueprint Cashfree order creation failed:', error.status);
      writeJson(response, 502, {
        error: 'Unable to start checkout. Please try again.',
      });
      return;
    }

    console.error('Career Blueprint Cashfree order creation failed:', error);
    writeJson(response, 502, {
      error: 'Unable to start checkout. Please try again.',
    });
  }
}
