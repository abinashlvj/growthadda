import { useEffect, useState } from "react";
import { COURSE_PRICING } from "../config/pricing";
import { LANDING_TRANSLATIONS } from "../data/translations";
import type { Lang, NavigateFn } from "../types";

interface CheckoutModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onNavigate: NavigateFn;
}

export function CheckoutModal({
  open,
  lang,
  onClose,
  onNavigate,
}: CheckoutModalProps) {
  const t = LANDING_TRANSLATIONS[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    setSubmitted(true);
    const cleanName = name.trim() || "Learner";
    const cleanEmail = email.trim() || "learner@growthadda.in";
    const params = new URLSearchParams({
      status: "success",
      txn: COURSE_PRICING.defaultTxnId,
      name: cleanName,
      email: cleanEmail,
    });
    window.setTimeout(() => {
      onClose();
      onNavigate("/payment-callback", { search: `?${params.toString()}` });
    }, 450);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-obsidian/75 flex items-center justify-center p-md"
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-md w-full p-lg flex flex-col gap-lg">
        <div className="flex items-start justify-between gap-md">
          <div>
            <span className="font-label text-label-sm text-secondary uppercase">
              {t.modalEyebrow}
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
            className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
              {COURSE_PRICING.formattedActualPrice}
            </span>
            <span className="font-headline text-title-lg text-primary tabular-nums">
              {COURSE_PRICING.formattedOfferPrice}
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
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="rounded-sm border border-outline-variant bg-surface-container-lowest px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
            />
          </label>
          <button
            type="submit"
            disabled={submitted}
            className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change tabular-nums disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            {t.modalSubmit}
          </button>
        </form>

        {submitted && (
          <p className="font-body text-body-sm text-primary bg-surface-container rounded-md p-md">
            {t.modalSuccess}
          </p>
        )}
      </div>
    </div>
  );
}
