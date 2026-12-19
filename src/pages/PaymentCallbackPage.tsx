import { useEffect, useMemo, useRef, useState } from "react";
import { ResilientImage } from "../components/ResilientImage";
import { SubpageHeader } from "../components/SubpageHeader";
import {
  COURSE_PRICING,
  COURSE_PURCHASED_STORAGE_KEY,
} from "../config/pricing";
import { CALLBACK_TRANSLATIONS } from "../data/translations";
import type { Lang, NavigateFn } from "../types";

type PaymentState = "checking" | "paid" | "pending" | "failed" | "error";

interface PaymentCallbackPageProps {
  lang: Lang;
  search: string;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function PaymentCallbackPage({
  lang,
  search,
  onChangeLang,
  onNavigate,
}: PaymentCallbackPageProps) {
  const t = CALLBACK_TRANSLATIONS[lang];
  const [paymentState, setPaymentState] = useState<PaymentState>("checking");
  const [orderAmount, setOrderAmount] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const autoDownloadedRef = useRef(false);

  const orderId = useMemo(
    () => new URLSearchParams(search).get("order_id")?.trim() || "",
    [search],
  );

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  useEffect(() => {
    let active = true;

    if (!orderId) {
      setPaymentState("failed");
      return () => {
        active = false;
      };
    }

    setPaymentState("checking");
    fetch(`/api/payments/verify-order?order_id=${encodeURIComponent(orderId)}`)
      .then(async (response) => {
        const payload: unknown = await response.json();
        if (
          !response.ok ||
          !isRecord(payload) ||
          typeof payload.amount !== "number" ||
          !Number.isFinite(payload.amount)
        ) {
          throw new Error("Payment verification request failed.");
        }
        return { status: payload.status, amount: payload.amount };
      })
      .then(({ status, amount }) => {
        if (!active) return;
        setOrderAmount(amount);
        if (status === "PAID") {
          setPaymentState("paid");
        } else if (status === "ACTIVE") {
          setPaymentState("pending");
        } else {
          setPaymentState("failed");
        }
      })
      .catch(() => {
        if (active) setPaymentState("error");
      });

    return () => {
      active = false;
    };
  }, [orderId, retryCount]);

  useEffect(() => {
    if (paymentState !== "paid") return;
    try {
      window.localStorage.setItem(COURSE_PURCHASED_STORAGE_KEY, "1");
    } catch (error) {
      console.warn("Unable to save course purchase state.", error);
    }
  }, [paymentState]);

  useEffect(() => {
    if (paymentState !== "paid" || !orderId || autoDownloadedRef.current) return;
    autoDownloadedRef.current = true;
    const anchor = document.createElement("a");
    anchor.href = `/api/payments/download?order_id=${encodeURIComponent(orderId)}`;
    anchor.download = "4-Days-35-Powerful-Alankars.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, [orderId, paymentState]);

  const heading =
    paymentState === "paid"
      ? t.callbackHeading
      : paymentState === "pending"
        ? t.pendingHeading
        : paymentState === "failed"
          ? t.failedHeading
          : paymentState === "error"
            ? t.errorHeading
            : t.verifyingHeading;

  const statusText =
    paymentState === "paid"
      ? t.paidStatus
      : paymentState === "pending"
        ? t.pendingStatus
        : paymentState === "failed"
          ? t.failedStatus
          : paymentState === "error"
            ? t.errorStatus
            : t.verifyingPayment;

  const downloadMessage =
    paymentState === "paid"
      ? t.downloadStatusText
      : paymentState === "pending"
        ? t.pendingDownloadText
        : paymentState === "failed"
          ? t.failedDownloadText
          : paymentState === "error"
            ? t.errorDownloadText
            : t.verifyingDownload;

  const formattedAmount =
    orderAmount === null
      ? COURSE_PRICING.formattedOfferAmountWithDecimals
      : `₹${orderAmount.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;

  const canRetry =
    paymentState === "pending" ||
    paymentState === "failed" ||
    paymentState === "error";

  return (
    <div className="min-h-screen flex flex-col">
      <SubpageHeader
        lang={lang}
        onChangeLang={onChangeLang}
        onNavigate={onNavigate}
        showBuyCta={false}
        homeRoute="/alankarpdfbook"
      />

      <main className="flex-1 py-2xl px-md md:px-lg">
        <div className="max-w-4xl mx-auto flex flex-col gap-xl">
          <section
            aria-labelledby="callback-heading"
            className="bg-obsidian text-on-obsidian border border-obsidian-outline rounded-lg p-lg md:p-xl flex flex-col gap-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-md border-b border-obsidian-outline pb-md">
              <div className="flex items-center gap-md">
                <span className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      paymentState === "checking" ? "animate-spin" : ""
                    }`}
                    aria-hidden="true"
                  >
                    {paymentState === "checking"
                      ? "sync"
                      : paymentState === "paid"
                        ? "verified"
                        : paymentState === "pending"
                          ? "schedule"
                          : "error"}
                  </span>
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm text-secondary-container uppercase">
                    {paymentState === "checking"
                      ? t.verifyingBadge
                      : t.callbackBadge}
                  </span>
                  <h1
                    id="callback-heading"
                    className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-obsidian"
                  >
                    {heading}
                  </h1>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="bg-obsidian-surface border border-obsidian-outline rounded-md p-md flex flex-col gap-sm">
                <span className="font-label text-label-sm text-on-obsidian-muted uppercase">
                  {t.receiptLabel}
                </span>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">{t.txnLabel}</span>
                  <span className="font-mono text-mono-md text-on-primary-container tabular-nums break-all">
                    {orderId || "—"}
                  </span>
                </div>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">
                    {t.amountLabel}
                  </span>
                  <span className="font-mono text-mono-md text-on-obsidian tabular-nums">
                    {formattedAmount}
                  </span>
                </div>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">
                    {t.paymentStatusLabel}
                  </span>
                  <span
                    className={`font-mono text-mono-md ${
                      paymentState === "paid"
                        ? "text-secondary-container"
                        : "text-on-obsidian-muted"
                    }`}
                  >
                    {statusText}
                  </span>
                </div>
                {canRetry && (
                  <button
                    type="button"
                    onClick={() => setRetryCount((count) => count + 1)}
                    className="mt-sm inline-flex items-center justify-center gap-xs px-md py-sm rounded-full border border-obsidian-outline text-on-obsidian font-label text-label-md hover:bg-obsidian-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                  >
                    {t.verifyAgainBtn}
                  </button>
                )}
              </div>

              <div className="bg-obsidian-surface border border-obsidian-outline rounded-md p-md flex flex-col justify-between gap-md">
                <div className="flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-secondary-container text-headline-md shrink-0"
                    aria-hidden="true"
                  >
                    picture_as_pdf
                  </span>
                  <div className="flex flex-col gap-xs min-w-0">
                    <h2 className="font-headline text-title-lg text-on-obsidian break-words">
                      4-Days-35-Powerful-Alankars.pdf
                    </h2>
                    <p className="font-body text-body-sm text-on-obsidian-muted">
                      {downloadMessage}
                    </p>
                  </div>
                </div>

                {paymentState === "paid" && (
                  <a
                    href={`/api/payments/download?order_id=${encodeURIComponent(orderId)}`}
                    download="4-Days-35-Powerful-Alankars.pdf"
                    className="w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      download
                    </span>
                    <span>{t.downloadBtn}</span>
                  </a>
                )}
              </div>
            </div>
          </section>

          {paymentState === "paid" && (
            <section
              aria-labelledby="quickstart-heading"
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg md:p-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-center"
            >
              <div className="md:col-span-5">
                <ResilientImage
                  src="/assets/aistudio/music5.jpg"
                  alt={t.journeyImgAlt}
                  className="w-full h-52 object-cover rounded-md border border-outline-variant"
                />
              </div>

              <div className="md:col-span-7 flex flex-col gap-md">
                <h2
                  id="quickstart-heading"
                  className="font-headline text-headline-md text-on-surface"
                >
                  {t.quickstartHeading}
                </h2>
                <ul className="flex flex-col gap-sm font-body text-body-md text-on-surface-variant">
                  <li className="flex items-start gap-sm">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>
                      {t.step1Pre}
                      <strong>{t.step1Bold}</strong>
                      {t.step1Post}
                    </span>
                  </li>
                  <li className="flex items-start gap-sm">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>
                      {t.step2Pre}
                      <strong>{t.step2Bold}</strong>
                      {t.step2Post}
                    </span>
                  </li>
                  <li className="flex items-start gap-sm">
                    <span
                      className="material-symbols-outlined text-primary text-title-md shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span>{t.step3}</span>
                  </li>
                </ul>

                <div className="pt-xs">
                  <a
                    href="/alankarpdfbook#benefits"
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate("/alankarpdfbook", { hash: "benefits" });
                    }}
                    className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    <span>{t.reviewCurriculum}</span>
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="bg-obsidian text-on-obsidian border-t border-obsidian-outline py-lg px-md md:px-lg">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-md">
          <p className="font-body text-body-sm text-on-obsidian-muted">
            {t.footerCopy}
          </p>
          <p className="font-mono text-mono-md text-on-primary-container">
            {t.footerCourse}
          </p>
        </div>
      </footer>
    </div>
  );
}
