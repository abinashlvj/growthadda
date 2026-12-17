/**
 * Single source of truth for the course PDF pricing.
 * Updating ACTUAL_PRICE or OFFER_PRICE here updates every price label
 * and automatically recalculates DISCOUNT_PERCENT across the app.
 */
export const ACTUAL_PRICE = 1999;
export const OFFER_PRICE = 399;

export const DISCOUNT_PERCENT =
  ACTUAL_PRICE > 0 && ACTUAL_PRICE > OFFER_PRICE
    ? Math.round(((ACTUAL_PRICE - OFFER_PRICE) / ACTUAL_PRICE) * 100)
    : 0;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const COURSE_PRICING = {
  actualPrice: ACTUAL_PRICE,
  offerPrice: OFFER_PRICE,
  discountPercent: DISCOUNT_PERCENT,
  formattedActualPrice: formatInr(ACTUAL_PRICE),
  formattedOfferPrice: formatInr(OFFER_PRICE),
  formattedOfferAmountWithDecimals: `₹${OFFER_PRICE.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`,
  discountLabelEn: `${DISCOUNT_PERCENT}% OFF`,
  discountLabelHi: `${DISCOUNT_PERCENT}% छूट`,
  defaultTxnId: `GA-PAY-20261213-${OFFER_PRICE}`,
} as const;
