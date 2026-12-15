import { useEffect, useRef, useState } from "react";
import { CheckoutModal } from "../components/CheckoutModal";
import { GrowthAddaLogo } from "../components/GrowthAddaLogo";
import { LanguageToggle } from "../components/LanguageToggle";
import { ResilientImage } from "../components/ResilientImage";
import { WelcomeAudioModal } from "../components/WelcomeAudioModal";
import { COURSE_PRICING } from "../config/pricing";
import { COURSE_IMAGES, LANDING_TRANSLATIONS } from "../data/translations";
import type { AppRoute, Lang, NavigateFn } from "../types";

interface LandingPageProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

function formatAudioTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function LandingPage({
  lang,
  onChangeLang,
  onNavigate,
}: LandingPageProps) {
  const t = LANDING_TRANSLATIONS[lang];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const welcomeHandledRef = useRef(false);
  const checkoutOpenRef = useRef(false);

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  useEffect(() => {
    checkoutOpenRef.current = checkoutOpen;
  }, [checkoutOpen]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const audioEl = audioRef.current;
      if (welcomeHandledRef.current) return;
      if (audioEl && !audioEl.paused) return;
      if (checkoutOpenRef.current) return;
      setWelcomeOpen(true);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, []);

  const openCheckout = () => {
    welcomeHandledRef.current = true;
    setWelcomeOpen(false);
    setCheckoutOpen(true);
  };

  const handleToggleAudio = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (audioEl.paused) {
      welcomeHandledRef.current = true;
      void audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  };

  const handleStartWelcomeAudio = () => {
    welcomeHandledRef.current = true;
    setWelcomeOpen(false);
    const audioEl = audioRef.current;
    if (audioEl) {
      void audioEl.play().catch(() => {});
    }
  };

  const handleDismissWelcome = () => {
    welcomeHandledRef.current = true;
    setWelcomeOpen(false);
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goRoute = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      {/* Top Launch Offer Bar */}
      <div className="bg-obsidian text-on-obsidian border-b border-obsidian-outline py-sm px-md">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-sm text-center">
          <span className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm uppercase tracking-wider whitespace-nowrap">
            {t.topBadge}
          </span>
          <p className="font-body text-body-sm text-on-obsidian">
            {t.topOfferPrefix}
            <span className="font-mono font-semibold tabular-nums">
              {t.topOfferPrice}
            </span>
            {t.topOfferMid}
            <span className="line-through text-on-obsidian-muted tabular-nums">
              {t.topOfferOriginal}
            </span>
          </p>
          <button
            type="button"
            onClick={openCheckout}
            className="font-label text-label-sm text-on-primary-container underline underline-offset-4 hover:text-on-obsidian transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container rounded-xs"
          >
            {t.topCta}
          </button>
        </div>
      </div>

      {/* Sticky Top Section Navigation */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant w-full overflow-x-clip">
        <div className="max-w-6xl mx-auto px-sm sm:px-md md:px-lg h-16 flex items-center justify-between gap-xs sm:gap-md">
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "hero")}
            className="flex items-center min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <GrowthAddaLogo variant="light" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-lg"
          >
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "hero")}
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap"
            >
              {t.navHome}
            </a>
            <a
              href="#benefits"
              onClick={(e) => scrollToSection(e, "benefits")}
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap"
            >
              {t.navBenefits}
            </a>
            <a
              href="#reviews"
              onClick={(e) => scrollToSection(e, "reviews")}
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap"
            >
              {t.navReviews}
            </a>
            <a
              href="#faq"
              onClick={(e) => scrollToSection(e, "faq")}
              className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors duration-state-change whitespace-nowrap"
            >
              {t.navFaq}
            </a>
          </nav>

          <div className="flex items-center gap-xs sm:gap-sm shrink-0">
            <LanguageToggle lang={lang} onChangeLang={onChangeLang} />

            <button
              type="button"
              onClick={openCheckout}
              className="shrink-0 inline-flex items-center justify-center gap-xs px-2.5 sm:px-md py-1.5 sm:py-sm rounded-full bg-primary text-on-primary font-label text-label-sm sm:text-label-md transition-transform duration-state-change ease-state-change hover:bg-primary-container hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="tabular-nums whitespace-nowrap">
                {t.headerCta}
              </span>
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-sm bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors duration-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span
                className="material-symbols-outlined text-title-lg"
                aria-hidden="true"
              >
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden bg-surface-container-lowest border-t border-outline-variant px-md py-md"
          >
            <nav aria-label="Mobile sections" className="flex flex-col gap-sm">
              <a
                href="#hero"
                onClick={(e) => scrollToSection(e, "hero")}
                className="py-xs font-label text-label-lg text-on-surface hover:text-primary"
              >
                {t.navHome}
              </a>
              <a
                href="#benefits"
                onClick={(e) => scrollToSection(e, "benefits")}
                className="py-xs font-label text-label-lg text-on-surface hover:text-primary"
              >
                {t.navBenefits}
              </a>
              <a
                href="#reviews"
                onClick={(e) => scrollToSection(e, "reviews")}
                className="py-xs font-label text-label-lg text-on-surface hover:text-primary"
              >
                {t.navReviews}
              </a>
              <a
                href="#faq"
                onClick={(e) => scrollToSection(e, "faq")}
                className="py-xs font-label text-label-lg text-on-surface hover:text-primary"
              >
                {t.navFaqMobile}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="py-2xl md:py-section-y px-md md:px-lg border-b border-outline-variant bg-surface-container-low"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            {/* Hero Right Column (on desktop) */}
            <div className="lg:col-span-6 lg:order-2 flex flex-col gap-lg">
              <div className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-container-lowest border border-outline-variant w-fit">
                <span
                  className="material-symbols-outlined text-secondary text-body-lg"
                  aria-hidden="true"
                >
                  menu_book
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {t.heroBadge}
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                {t.heroTitle}
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
                <strong>{t.heroSubtitleBold}</strong>
                {t.heroSubtitleRest}
              </p>

              {/* Quick Stats Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm sm:gap-md">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex flex-col gap-xs">
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {t.stat1Value}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t.stat1Label}
                  </span>
                </div>
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex flex-col gap-xs">
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {t.stat2Value}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t.stat2Label}
                  </span>
                </div>
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex flex-col gap-xs">
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {t.stat3Value}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {t.stat3Label}
                  </span>
                </div>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-md pt-xs">
                <button
                  type="button"
                  onClick={openCheckout}
                  className="inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-state-change ease-state-change hover:bg-primary-container hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    shopping_bag
                  </span>
                  <span className="tabular-nums">{t.heroPrimaryCta}</span>
                </button>

                <a
                  href="#benefits"
                  onClick={(e) => scrollToSection(e, "benefits")}
                  className="inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-surface-container whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>{t.heroSecondaryCta}</span>
                  <span
                    className="material-symbols-outlined text-title-md"
                    aria-hidden="true"
                  >
                    arrow_downward
                  </span>
                </a>
              </div>
            </div>

            {/* Hero Course Audio Intro Showcase */}
            <div className="lg:col-span-6 lg:order-1">
              <div className="bg-obsidian text-on-obsidian border border-obsidian-outline rounded-lg p-md md:p-lg flex flex-col gap-md">
                <div className="flex items-center justify-between gap-sm">
                  <span className="font-mono text-mono-md text-on-primary-container">
                    {t.heroCardSwar}
                  </span>
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-obsidian-surface border border-obsidian-outline font-label text-label-sm text-on-obsidian whitespace-nowrap">
                    {t.heroCardBadge}
                  </span>
                </div>

                <div className="overflow-hidden rounded-md border border-obsidian-outline">
                  <ResilientImage
                    src={COURSE_IMAGES.heroHarmonium}
                    alt={t.heroImgAlt}
                    className="w-full h-56 sm:h-64 object-cover"
                    darkFallback
                  />
                </div>

                <div className="bg-obsidian-surface border border-obsidian-outline rounded-md p-md flex items-center justify-between gap-md">
                  <div className="flex items-center gap-sm min-w-0">
                    <button
                      type="button"
                      aria-label="Play or pause course audio"
                      aria-pressed={isPlaying}
                      onClick={handleToggleAudio}
                      className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 transition-transform duration-state-change hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                    >
                      <span
                        className="material-symbols-outlined text-title-lg"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        {isPlaying ? "pause" : "play_arrow"}
                      </span>
                    </button>

                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-label-md text-on-obsidian text-balance">
                        {t.heroAudioTitle}
                      </span>
                      <span className="font-mono text-mono-md text-on-primary-container tabular-nums">
                        {formatAudioTime(currentTime)} /{" "}
                        {duration > 0 ? formatAudioTime(duration) : "--:--"}
                      </span>
                    </div>
                  </div>

                  <span
                    className="material-symbols-outlined text-on-primary-container text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    headphones
                  </span>

                  <audio
                    ref={audioRef}
                    src="/assets/aistudio/____________________46ce5004.mp3"
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration;
                      if (Number.isFinite(dur) && dur > 0) setDuration(dur);
                    }}
                    onTimeUpdate={(e) => {
                      setCurrentTime(e.currentTarget.currentTime);
                    }}
                    onPlay={() => {
                      welcomeHandledRef.current = true;
                      setIsPlaying(true);
                    }}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setCurrentTime(0);
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-sm pt-xs">
                  <p className="font-body text-body-sm text-on-obsidian-muted">
                    {t.heroCardNote}
                  </p>
                  <div className="flex items-baseline gap-xs whitespace-nowrap">
                    <span className="font-body text-body-sm text-on-obsidian-muted line-through tabular-nums">
                      {COURSE_PRICING.formattedActualPrice}
                    </span>
                    <span className="font-mono text-mono-md text-secondary-container tabular-nums">
                      {t.heroCardPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COURSE BENEFITS SECTION (#benefits) */}
        <section
          id="benefits"
          className="py-2xl md:py-section-y px-md md:px-lg border-b border-outline-variant"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            <div className="lg:col-span-5">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
                <ResilientImage
                  src={COURSE_IMAGES.benefitsCommunity}
                  alt={t.benefitsImgAlt}
                  className="w-full h-64 sm:h-80 object-cover rounded-md"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <span className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm w-fit">
                  {t.benefitsEyebrow}
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {t.benefitsTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                  {t.benefitsSubtitle}
                </p>
              </div>

              {/* 4 Clear Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-primary text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    speed
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">
                      {t.ben1Title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.ben1Desc}
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-primary text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    piano
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">
                      {t.ben2Title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.ben2Desc}
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-primary text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    graphic_eq
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">
                      {t.ben3Title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.ben3Desc}
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex items-start gap-sm">
                  <span
                    className="material-symbols-outlined text-primary text-title-lg shrink-0"
                    aria-hidden="true"
                  >
                    all_inclusive
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">
                      {t.ben4Title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.ben4Desc}
                    </p>
                  </div>
                </div>
              </div>

              {/* Strong Buy Prompt */}
              <div className="bg-surface-container-low border border-outline-variant rounded-md p-md flex flex-wrap items-center justify-between gap-md">
                <p className="font-body text-body-sm text-on-surface">
                  <strong>{t.benOfferLabel}</strong>
                  {t.benOfferText}
                </p>
                <button
                  type="button"
                  onClick={openCheckout}
                  className="inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-primary text-on-primary font-label text-label-lg transition-transform duration-state-change hover:bg-primary-container hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="tabular-nums">{t.benCta}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* PAID PLAN BUNDLE & 4-DAY CURRICULUM (#reviews) */}
        <section
          id="reviews"
          className="py-2xl md:py-section-y px-md md:px-lg border-b border-outline-variant bg-surface-container-low"
        >
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
            {/* Left: 4-Day Curriculum Breakdown & Illustration */}
            <div className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {t.reviewsTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {t.reviewsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex flex-col justify-between gap-md">
                  <p className="font-body text-body-sm text-on-surface">
                    {t.rev1Quote}
                  </p>
                  <div className="flex items-center justify-between gap-sm border-t border-outline-variant pt-sm">
                    <span className="font-label text-label-md text-on-surface">
                      {t.rev1Name}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {t.rev1Role}
                    </span>
                  </div>
                </article>

                <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex flex-col justify-between gap-md">
                  <p className="font-body text-body-sm text-on-surface">
                    {t.rev2Quote}
                  </p>
                  <div className="flex items-center justify-between gap-sm border-t border-outline-variant pt-sm">
                    <span className="font-label text-label-md text-on-surface">
                      {t.rev2Name}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {t.rev2Role}
                    </span>
                  </div>
                </article>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-sm">
                <ResilientImage
                  src={COURSE_IMAGES.reviewsMastery}
                  alt={t.reviewsImgAlt}
                  className="w-full h-56 object-cover rounded-md"
                />
              </div>
            </div>

            {/* Right: High-Contrast Obsidian Paid Plan Card */}
            <div className="lg:col-span-5">
              <article className="bg-obsidian text-on-obsidian border border-obsidian-outline rounded-lg p-xl flex flex-col gap-lg">
                <header className="flex flex-col gap-xs">
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm w-fit">
                    {t.planBadge}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-obsidian">
                    {t.planTitle}
                  </h3>
                  <p className="font-body text-body-sm text-on-obsidian-muted">
                    {t.planSub}
                  </p>
                </header>

                <div className="flex items-baseline gap-sm border-y border-obsidian-outline py-md">
                  <span className="font-headline text-display-lg-mobile text-on-obsidian tabular-nums">
                    {COURSE_PRICING.formattedOfferPrice}
                  </span>
                  <span className="font-body text-body-md text-on-obsidian-muted line-through tabular-nums">
                    {COURSE_PRICING.formattedActualPrice}
                  </span>
                  <span className="font-label text-label-sm text-on-primary-container ml-auto whitespace-nowrap">
                    {t.planBilling}
                  </span>
                </div>

                <ul className="flex flex-col gap-sm font-body text-body-sm text-on-obsidian-muted">
                  {[
                    t.planFeat1,
                    t.planFeat2,
                    t.planFeat3,
                    t.planFeat4,
                    t.planFeat5,
                  ].map((feat) => (
                    <li key={feat} className="flex items-center gap-sm">
                      <span
                        className="material-symbols-outlined text-on-primary-container text-title-md shrink-0"
                        aria-hidden="true"
                      >
                        check
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <footer>
                  <button
                    type="button"
                    onClick={openCheckout}
                    className="w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                  >
                    <span className="tabular-nums">{t.planCta}</span>
                  </button>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* FAQ & FINAL BUY PROMPT (#faq) */}
        <section id="faq" className="py-2xl md:py-section-y px-md md:px-lg">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-lg">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md">
                <ResilientImage
                  src={COURSE_IMAGES.faqMusicNotes}
                  alt={t.faqImgAlt}
                  className="w-full h-64 object-cover rounded-md"
                />
              </div>

              <div className="bg-obsidian text-on-obsidian border border-obsidian-outline rounded-md p-lg flex flex-col gap-md">
                <h3 className="font-headline text-title-lg text-on-obsidian">
                  {t.faqCardTitle}
                </h3>
                <p className="font-body text-body-sm text-on-obsidian-muted">
                  {t.faqCardDesc}
                </p>
                <button
                  type="button"
                  onClick={openCheckout}
                  className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                >
                  <span className="tabular-nums">{t.faqCardCta}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-lg">
              <div className="flex flex-col gap-sm">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {t.faqTitle}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {t.faqSubtitle}
                </p>
              </div>

              {/* Accordion Group */}
              <div className="flex flex-col gap-sm">
                {[
                  { q: t.faqQ1, a: t.faqA1, defaultOpen: true },
                  { q: t.faqQ2, a: t.faqA2, defaultOpen: false },
                  { q: t.faqQ3, a: t.faqA3, defaultOpen: false },
                  { q: t.faqQ4, a: t.faqA4, defaultOpen: false },
                ].map((item, idx) => (
                  <details
                    key={idx}
                    open={item.defaultOpen}
                    className="group bg-surface-container-lowest border border-outline-variant rounded-md p-md"
                  >
                    <summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-on-surface">
                      <span>{item.q}</span>
                      <span
                        className="material-symbols-outlined text-on-surface-variant transition-transform duration-state-change group-open:rotate-180 shrink-0"
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </summary>
                    <div className="pt-md mt-md border-t border-outline-variant">
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* COURSE-SELLING FOOTER */}
      <footer className="bg-obsidian text-on-obsidian border-t border-obsidian-outline py-2xl px-md md:px-lg">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl pb-xl border-b border-obsidian-outline">
          <div className="flex flex-col gap-sm">
            <div className="flex items-center">
              <GrowthAddaLogo variant="dark" />
            </div>
            <p className="font-body text-body-sm text-on-obsidian-muted">
              {t.footerTagline}
            </p>
          </div>

          <div className="flex flex-col gap-sm">
            <h3 className="font-label text-label-md text-on-obsidian">
              {t.footerSecHeading}
            </h3>
            <a
              href="#hero"
              onClick={(e) => scrollToSection(e, "hero")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.footerSec1}
            </a>
            <a
              href="#benefits"
              onClick={(e) => scrollToSection(e, "benefits")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.navBenefits}
            </a>
            <a
              href="#reviews"
              onClick={(e) => scrollToSection(e, "reviews")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.navReviews}
            </a>
            <a
              href="#faq"
              onClick={(e) => scrollToSection(e, "faq")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.navFaqMobile}
            </a>
          </div>

          <div className="flex flex-col gap-sm">
            <h3 className="font-label text-label-md text-on-obsidian">
              {t.footerSupHeading}
            </h3>
            <a
              href="#checkout"
              onClick={(e) => {
                e.preventDefault();
                openCheckout();
              }}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.footerEnroll}
            </a>
            <a
              href="/contact-support"
              onClick={(e) => goRoute(e, "/contact-support")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.footerSupport}
            </a>
          </div>

          <div className="flex flex-col gap-sm">
            <h3 className="font-label text-label-md text-on-obsidian">
              {t.footerPolHeading}
            </h3>
            <a
              href="/privacy-policy"
              onClick={(e) => goRoute(e, "/privacy-policy")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.footerPol1}
            </a>
            <a
              href="/terms-of-service"
              onClick={(e) => goRoute(e, "/terms-of-service")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.footerPol2}
            </a>
            <a
              href="/refund-policy"
              onClick={(e) => goRoute(e, "/refund-policy")}
              className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
            >
              {t.footerPol3}
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto pt-lg flex flex-wrap items-center justify-between gap-md">
          <p className="font-body text-body-sm text-on-obsidian-muted">
            {t.footerCopy}
          </p>
          <p className="font-mono text-mono-md text-on-primary-container">
            {t.footerCourse}
          </p>
        </div>
      </footer>

      <CheckoutModal
        open={checkoutOpen}
        lang={lang}
        onClose={() => setCheckoutOpen(false)}
        onNavigate={onNavigate}
      />

      <WelcomeAudioModal
        open={welcomeOpen}
        lang={lang}
        onStartAudio={handleStartWelcomeAudio}
        onDismiss={handleDismissWelcome}
      />
    </div>
  );
}
