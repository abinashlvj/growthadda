import { SUBPAGE_FOOTER_TRANSLATIONS } from "../data/translations";
import type { AppRoute, Lang, NavigateFn } from "../types";
import { GrowthAddaLogo } from "./GrowthAddaLogo";

interface FooterProps {
  lang: Lang;
  onNavigate: NavigateFn;
  activeRoute?: AppRoute;
  onCheckout?: () => void;
  homeRoute?: AppRoute;
  legalLinksOnly?: boolean;
}

export function Footer({
  lang,
  onNavigate,
  activeRoute,
  onCheckout,
  homeRoute = '/',
  legalLinksOnly = false,
}: FooterProps) {
  const t = SUBPAGE_FOOTER_TRANSLATIONS[lang];
  const sectionHref = (hash: string) =>
    homeRoute === '/' ? `/#${hash}` : `${homeRoute}#${hash}`;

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
  const policyLinks: Array<{ route: AppRoute; label: string }> =
    homeRoute === '/alankarpdfbook'
      ? [
          { route: '/alankarpdfbook/privacy-policy', label: t.footerPol1 },
          { route: '/alankarpdfbook/terms-of-service', label: t.footerPol2 },
          { route: '/alankarpdfbook/refund-policy', label: t.footerPol3 },
          { route: '/alankarpdfbook/contact-support', label: t.footerSup4 },
        ]
      : [
          { route: '/privacy-policy', label: t.footerPol1 },
          { route: '/terms-of-service', label: t.footerPol2 },
          { route: '/refund-policy', label: t.footerPol3 },
          { route: '/contact-support', label: t.footerSup4 },
        ];

  const handleEnroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onCheckout) {
      e.preventDefault();
      onCheckout();
      return;
    }

    handleNav(e, homeRoute, "reviews");
  };

  return (
    <footer className="bg-obsidian text-on-obsidian border-t border-obsidian-outline py-2xl px-md md:px-lg">
      {legalLinksOnly ? (
        <nav
          aria-label="Legal and support links"
          className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-md pb-xl border-b border-obsidian-outline"
        >
          {policyLinks.map(({ route, label }) => (
            <a
              key={route}
              href={route}
              onClick={(event) => handleNav(event, route)}
              className={linkClass(route)}
            >
              {label}
            </a>
          ))}
        </nav>
      ) : (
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
            href={sectionHref('hero')}
            onClick={(e) => handleNav(e, homeRoute, "hero")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec1}
          </a>
          <a
            href={sectionHref('benefits')}
            onClick={(e) => handleNav(e, homeRoute, "benefits")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec2}
          </a>
          <a
            href={sectionHref('reviews')}
            onClick={(e) => handleNav(e, homeRoute, "reviews")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSec3}
          </a>
          <a
            href={sectionHref('benefits')}
            onClick={(e) => handleNav(e, homeRoute, "benefits")}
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
            href={sectionHref('reviews')}
            onClick={(e) => handleNav(e, homeRoute, "reviews")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSup1}
          </a>
          <a
            href={sectionHref('faq')}
            onClick={(e) => handleNav(e, homeRoute, "faq")}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSup2}
          </a>
          <a
            href={onCheckout ? "#checkout" : sectionHref('reviews')}
            onClick={handleEnroll}
            className="font-body text-body-sm text-on-obsidian-muted hover:text-on-obsidian transition-colors duration-state-change"
          >
            {t.footerSup3}
          </a>
          <a
            href={policyLinks[3].route}
            onClick={(e) => handleNav(e, policyLinks[3].route)}
            className={linkClass(policyLinks[3].route)}
          >
            {t.footerSup4}
          </a>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-md text-on-obsidian">
            {t.footerPolHeading}
          </h3>
          <a
            href={policyLinks[0].route}
            onClick={(e) => handleNav(e, policyLinks[0].route)}
            className={linkClass(policyLinks[0].route)}
          >
            {t.footerPol1}
          </a>
          <a
            href={policyLinks[1].route}
            onClick={(e) => handleNav(e, policyLinks[1].route)}
            className={linkClass(policyLinks[1].route)}
          >
            {t.footerPol2}
          </a>
          <a
            href={policyLinks[2].route}
            onClick={(e) => handleNav(e, policyLinks[2].route)}
            className={linkClass(policyLinks[2].route)}
          >
            {t.footerPol3}
          </a>
        </div>
      </div>
      )}

      <div className="max-w-6xl mx-auto pt-lg flex flex-wrap items-center justify-center gap-md">
        <p className="font-body text-body-sm text-on-obsidian-muted">
          {t.footerCopy}
        </p>
        {!legalLinksOnly && (
          <p className="font-mono text-mono-md text-on-primary-container">
            {t.footerCourse}
          </p>
        )}
      </div>
    </footer>
  );
}
