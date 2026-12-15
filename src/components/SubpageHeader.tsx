import { SUBPAGE_FOOTER_TRANSLATIONS } from "../data/translations";
import type { Lang, NavigateFn } from "../types";
import { GrowthAddaLogo } from "./GrowthAddaLogo";
import { LanguageToggle } from "./LanguageToggle";

interface SubpageHeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
  showBuyCta?: boolean;
}

export function SubpageHeader({
  lang,
  onChangeLang,
  onNavigate,
  showBuyCta = true,
}: SubpageHeaderProps) {
  const t = SUBPAGE_FOOTER_TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant w-full overflow-x-clip">
      <div className="max-w-6xl mx-auto px-sm sm:px-md md:px-lg h-16 flex items-center justify-between gap-xs sm:gap-md">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="flex items-center min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <GrowthAddaLogo variant="light" />
        </a>

        <div className="flex items-center gap-xs sm:gap-md shrink-0">
          <LanguageToggle lang={lang} onChangeLang={onChangeLang} />

          <a
            href="/"
            aria-label={t.backToCourse}
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="inline-flex items-center gap-xs font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span className="hidden sm:inline">{t.backToCourse}</span>
          </a>

          {showBuyCta && (
            <a
              href="/#reviews"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/", { hash: "reviews" });
              }}
              className="shrink-0 inline-flex items-center justify-center px-2.5 sm:px-md py-1.5 sm:py-sm rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm sm:text-label-md hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change whitespace-nowrap tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
            >
              {t.headerCta}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
