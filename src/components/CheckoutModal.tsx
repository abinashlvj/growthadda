import { useEffect, useState, type FormEvent } from "react";
import { COURSE_PRICING } from "../config/pricing";
import { LANDING_TRANSLATIONS } from "../data/translations";
import type { Lang } from "../types";

interface CheckoutModalProps {
  open: boolean;
  lang: Lang;
  oneTimeOffer?: boolean;
  onClose: () => void;
}

interface CreateOrderResponse {
  paymentSessionId: string;
  mode: "sandbox" | "production";
}

type CashfreeFactory = NonNullable<Window["Cashfree"]>;
type CashfreeClient = ReturnType<CashfreeFactory>;

interface CashfreeCheckout {
  mode: "sandbox" | "production";
  client: CashfreeClient;
}

class CheckoutFlowError extends Error {}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCashfreeMode(value: unknown): value is "sandbox" | "production" {
  return value === "sandbox" || value === "production";
}

let cashfreeSdkPromise: Promise<CashfreeFactory> | null = null;

function loadCashfreeSdk(): Promise<CashfreeFactory> {
  if (window.Cashfree) return Promise.resolve(window.Cashfree);
  if (cashfreeSdkPromise) return cashfreeSdkPromise;

  cashfreeSdkPromise = new Promise<CashfreeFactory>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => {
      if (window.Cashfree) resolve(window.Cashfree);
      else reject(new Error("Cashfree checkout SDK failed to initialize."));
    };
    script.onerror = () =>
      reject(new Error("Cashfree checkout SDK could not be loaded."));
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    cashfreeSdkPromise = null;
    throw error;
  });

  return cashfreeSdkPromise;
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function getApiError(payload: unknown, fallback: string): string {
  return isRecord(payload) && typeof payload.error === "string"
    ? payload.error
    : fallback;
}

async function initializeCashfreeCheckout(
  fallbackMessage: string,
): Promise<CashfreeCheckout> {
  const response = await fetch("/api/payments/config");
  const payload = await readJson(response);

  if (!response.ok) {
    throw new CheckoutFlowError(getApiError(payload, fallbackMessage));
  }
  if (!isRecord(payload) || !isCashfreeMode(payload.mode)) {
    throw new CheckoutFlowError(fallbackMessage);
  }

  const factory = await loadCashfreeSdk();
  return { mode: payload.mode, client: factory({ mode: payload.mode }) };
}

function isCreateOrderResponse(value: unknown): value is CreateOrderResponse {
  return (
    isRecord(value) &&
    typeof value.paymentSessionId === "string" &&
    isCashfreeMode(value.mode)
  );
}

export function CheckoutModal({
  open,
  lang,
  oneTimeOffer = false,
  onClose,
}: CheckoutModalProps) {
  const t = LANDING_TRANSLATIONS[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [cashfreeCheckout, setCashfreeCheckout] =
    useState<CashfreeCheckout | null>(null);

  useEffect(() => {
    if (!open) {
      setSubmitting(false);
      setError("");
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, submitting]);

  if (!open) return null;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError("");

    try {
      const checkout =
        cashfreeCheckout ??
        (await initializeCashfreeCheckout(t.modalPaymentError));
      if (!cashfreeCheckout) setCashfreeCheckout(checkout);

      const response = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          oneTimeOffer,
          idempotencyKey: crypto.randomUUID(),
        }),
      });
      const payload: unknown = await readJson(response);

      if (!response.ok) {
        throw new CheckoutFlowError(
          getApiError(payload, t.modalPaymentError),
        );
      }

      if (!isCreateOrderResponse(payload)) {
        throw new CheckoutFlowError(t.modalPaymentError);
      }

      if (payload.mode !== checkout.mode) {
        throw new CheckoutFlowError(t.modalPaymentError);
      }

      const checkoutResult = await checkout.client.checkout({
        paymentSessionId: payload.paymentSessionId,
        redirectTarget: "_self",
      });

      if (checkoutResult.redirect) return;
      setError(t.modalNotCompleted);
    } catch (caught) {
      setError(
        caught instanceof CheckoutFlowError
          ? caught.message
          : t.modalPaymentError,
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) onClose();
      }}
      className="fixed inset-0 z-50 bg-obsidian/75 flex items-center justify-center p-md"
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-lg flex flex-col gap-lg">
        <div className="flex items-start justify-between gap-md">
          <div>
            <span className="font-label text-label-sm text-secondary uppercase">
              {oneTimeOffer ? t.oneTimeOfferBadge : t.modalEyebrow}
            </span>
            <h3
              id="checkout-title"
              className="font-headline text-headline-md text-on-surface"
            >
              {t.modalTitle}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close checkout"
            onClick={onClose}
            disabled={submitting}
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-md p-md flex items-center justify-between gap-sm">
          <span className="font-body text-body-md text-on-surface">
            {t.modalBundle}
          </span>
          <div className="flex items-baseline gap-xs shrink-0">
            <span className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
              {oneTimeOffer
                ? COURSE_PRICING.formattedOfferPrice
                : COURSE_PRICING.formattedActualPrice}
            </span>
            <span className="font-headline text-title-lg text-primary tabular-nums">
              {oneTimeOffer
                ? COURSE_PRICING.formattedOneTimeOfferPrice
                : COURSE_PRICING.formattedOfferPrice}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">
              {t.modalNameLabel}
            </span>
            <input
              type="text"
              required
              maxLength={120}
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t.modalNamePlaceholder}
              className="rounded-sm border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">
              {t.modalEmailLabel}
            </span>
            <input
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="rounded-sm border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
          </label>
          <label className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-surface">
              {t.modalPhoneLabel}
            </span>
            <input
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder={t.modalPhonePlaceholder}
              className="rounded-sm border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change tabular-nums disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            {submitting
              ? t.modalSubmitting
              : oneTimeOffer
                ? t.oneTimeOfferCheckoutSubmit
                : t.modalSubmit}
          </button>
        </form>

        {submitting && (
          <p
            role="status"
            className="font-body text-body-sm text-primary bg-surface-container rounded-md p-md"
          >
            {t.modalSuccess}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="font-body text-body-sm text-error bg-surface-container rounded-md p-md"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
