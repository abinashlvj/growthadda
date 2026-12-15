import { SUBPAGE_FOOTER_TRANSLATIONS } from "../data/translations";
import type { AppRoute, Lang, NavigateFn } from "../types";
import { GrowthAddaLogo } from "./GrowthAddaLogo";

interface FooterProps {
  lang: Lang;
  onNavigate: NavigateFn;
  activeRoute?: AppRoute;
  onCheckout?: () => void;
}

export function Footer({
  lang,
  onNavigate,
  activeRoute,
  onCheckout,
}: FooterProps) {
  const t = SUBPAGE_FOOTER_TRANSLATIONS[lang];

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string,
  ) => {
    e.preventDefault();
    onNavigate(route, hash ? { hash } : undefined);
  };

  const linkClass = (route: AppRoute) =>
    activeRoute === route
      ? "font-body text-body-sm text-on-obsidian font-medium"
      : "font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change";

  const handleEnroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onCheckout) {
      e.preventDefault();
      onCheckout();
      return;
    }

    handleNav(e, "/", "reviews");
  };

  return (
    <footer className="bg-obsidian text-on-obsidian border-t border-obsidian-outline py-2xl px-md md:px-lg">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-xl pb-xl border-b border-obsidian-outline">
        <div className="col-span-2 lg:col-span-1 flex flex-col gap-sm">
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
            href="/#hero"
            onClick={(e) => handleNav(e, "/", "hero")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec1}
          </a>
          <a
            href="/#benefits"
            onClick={(e) => handleNav(e, "/", "benefits")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec2}
          </a>
          <a
            href="/#reviews"
            onClick={(e) => handleNav(e, "/", "reviews")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec3}
          </a>
          <a
            href="/#benefits"
            onClick={(e) => handleNav(e, "/", "benefits")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec4}
          </a>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-md text-on-obsidian">
            {t.footerSupHeading}
          </h3>
          <a
            href="/#reviews"
            onClick={(e) => handleNav(e, "/", "reviews")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSup1}
          </a>
          <a
            href="/#faq"
            onClick={(e) => handleNav(e, "/", "faq")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSup2}
          </a>
          <a
            href={onCheckout ? "#checkout" : "/#reviews"}
            onClick={handleEnroll}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSup3}
          </a>
          <a
            href="/contact-support"
            onClick={(e) => handleNav(e, "/contact-support")}
            className={linkClass("/contact-support")}
          >
            {t.footerSup4}
          </a>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-md text-on-obsidian">
            {t.footerPolHeading}
          </h3>
          <a
            href="/privacy-policy"
            onClick={(e) => handleNav(e, "/privacy-policy")}
            className={linkClass("/privacy-policy")}
          >
            {t.footerPol1}
          </a>
          <a
            href="/terms-of-service"
            onClick={(e) => handleNav(e, "/terms-of-service")}
            className={linkClass("/terms-of-service")}
          >
            {t.footerPol2}
          </a>
          <a
            href="/refund-policy"
            onClick={(e) => handleNav(e, "/refund-policy")}
            className={linkClass("/refund-policy")}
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
  );
}
