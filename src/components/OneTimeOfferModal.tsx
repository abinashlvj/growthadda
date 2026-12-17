import { useEffect } from "react";
import { COURSE_PRICING } from "../config/pricing";
import { LANDING_TRANSLATIONS } from "../data/translations";
import type { Lang } from "../types";

interface OneTimeOfferModalProps {
  open: boolean;
  lang: Lang;
  onClaim: () => void;
  onDismiss: () => void;
}

export function OneTimeOfferModal({
  open,
  lang,
  onClaim,
  onDismiss,
}: OneTimeOfferModalProps) {
  const t = LANDING_TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onDismiss]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="one-time-offer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
      className="fixed inset-0 z-50 bg-obsidian/75 flex items-center justify-center p-md"
    >
      <div className="relative bg-obsidian text-on-obsidian border border-obsidian-outline rounded-lg max-w-md w-full p-xl flex flex-col items-center text-center gap-md">
        <button
          type="button"
          aria-label={t.oneTimeOfferClose}
          onClick={onDismiss}
          className="absolute top-md right-md w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary flex items-center justify-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>

        <span className="inline-flex items-center px-sm py-xs rounded-full bg-obsidian-surface border border-obsidian-outline font-label text-label-sm text-on-primary-container">
          {t.oneTimeOfferBadge}
        </span>

        <h2
          id="one-time-offer-title"
          className="font-headline text-headline-md text-on-obsidian text-balance"
        >
          {t.oneTimeOfferTitle}
        </h2>

        <p className="font-body text-body-md text-on-obsidian-muted text-pretty">
          {t.oneTimeOfferDescription}
        </p>

        <div className="flex items-baseline gap-sm">
          <span className="font-body text-title-md text-on-obsidian-muted line-through tabular-nums">
            {COURSE_PRICING.formattedOfferPrice}
          </span>
          <span className="font-mono text-headline-lg text-secondary-container tabular-nums">
            {COURSE_PRICING.formattedOneTimeOfferPrice}
          </span>
        </div>

        <p className="font-body text-body-sm text-on-obsidian-muted">
          {t.oneTimeOfferDisclaimer}
        </p>

        <div className="w-full flex flex-col sm:flex-row items-center gap-sm pt-xs">
          <button
            type="button"
            onClick={onClaim}
            className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            {t.oneTimeOfferClaim}
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center px-lg py-md rounded-full border border-obsidian-outline text-on-obsidian font-label text-label-md hover:bg-obsidian-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            {t.oneTimeOfferDismiss}
          </button>
        </div>
      </div>
    </div>
  );
}
