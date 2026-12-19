import { useEffect } from 'react';
import { Footer } from '../components/Footer';
import { SubpageHeader } from '../components/SubpageHeader';
import {
  PRIVACY_TRANSLATIONS,
  REFUND_TRANSLATIONS,
  TERMS_TRANSLATIONS,
} from '../data/translations';
import {
  ALANKAR_PRIVACY_TRANSLATIONS,
  ALANKAR_REFUND_TRANSLATIONS,
  ALANKAR_TERMS_TRANSLATIONS,
} from '../data/alankarPageTranslations';
import { CareerBlueprintLegalLayout } from '../components/CareerBlueprintLegalLayout';
import type { AppRoute, Lang, NavigateFn, ProductSite } from '../types';

export type LegalPolicyKind = 'privacy' | 'terms' | 'refund';

interface LegalPolicyPageProps {
  kind: LegalPolicyKind;
  product: ProductSite;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

const ROUTE_MAP: Record<ProductSite, Record<LegalPolicyKind, AppRoute>> = {
  career: {
    privacy: '/privacy-policy',
    terms: '/terms-of-service',
    refund: '/refund-policy',
  },
  alankar: {
    privacy: '/alankarpdfbook/privacy-policy',
    terms: '/alankarpdfbook/terms-of-service',
    refund: '/alankarpdfbook/refund-policy',
  },
};

export function LegalPolicyPage({
  kind,
  product,
  lang,
  onChangeLang,
  onNavigate,
}: LegalPolicyPageProps) {
  const pageLang = product === 'career' ? 'en' : lang;
  const privacy =
    product === 'alankar'
      ? ALANKAR_PRIVACY_TRANSLATIONS[pageLang]
      : PRIVACY_TRANSLATIONS[pageLang];
  const terms =
    product === 'alankar'
      ? ALANKAR_TERMS_TRANSLATIONS[pageLang]
      : TERMS_TRANSLATIONS[pageLang];
  const refund =
    product === 'alankar'
      ? ALANKAR_REFUND_TRANSLATIONS[pageLang]
      : REFUND_TRANSLATIONS[pageLang];
  const homeRoute: AppRoute =
    product === 'alankar' ? '/alankarpdfbook' : '/';
  const contactSupportRoute: AppRoute =
    product === 'alankar'
      ? '/alankarpdfbook/contact-support'
      : '/contact-support';

  const activeData = kind === 'privacy' ? privacy : kind === 'terms' ? terms : refund;

  useEffect(() => {
    document.title = activeData.pageTitle;
  }, [activeData.pageTitle]);

  if (product === 'career') {
    return (
      <CareerBlueprintLegalLayout
        title={activeData.pageHeading}
        eyebrow={activeData.eyebrow}
      >
        {activeData.sections.map((section) => (
          <section className="cb-legal-section" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.desc}</p>
          </section>
        ))}
        {kind === 'refund' && (
          <section className="cb-legal-section">
            <h2>{refund.contactSection.title}</h2>
            <p>
              {refund.contactSection.pre}
              <a href="/contact-support">{refund.contactSection.linkLabel}</a>
              {refund.contactSection.post}
            </p>
          </section>
        )}
      </CareerBlueprintLegalLayout>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SubpageHeader
        lang={lang}
        onChangeLang={onChangeLang}
        onNavigate={onNavigate}
        showBuyCta={false}
        homeRoute={homeRoute}
      />

      <main className="flex-1 py-2xl px-md md:px-lg">
        <article className="max-w-3xl mx-auto bg-surface-container-lowest border border-outline-variant rounded-lg p-lg md:p-xl flex flex-col gap-lg">
          <header className="border-b border-outline-variant pb-md flex flex-col gap-xs">
            <span className="font-label text-label-sm text-secondary uppercase">
              {activeData.eyebrow}
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {activeData.pageHeading}
            </h1>
          </header>

          {kind === 'privacy' ? (
            <>
              {privacy.sections.map((section) => (
                <section key={section.title} className="flex flex-col gap-xs">
                  <h2 className="font-headline text-title-lg text-on-surface">{section.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant">{section.desc}</p>
                </section>
              ))}
            </>
          ) : kind === 'refund' ? (
            <>
              {refund.sections.map((section) => (
                <section key={section.title} className="flex flex-col gap-xs">
                  <h2 className="font-headline text-title-lg text-on-surface">{section.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant">{section.desc}</p>
                </section>
              ))}
              <section className="flex flex-col gap-xs">
                <h2 className="font-headline text-title-lg text-on-surface">
                  {refund.contactSection.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  {refund.contactSection.pre}
                  <a
                    href={contactSupportRoute}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(contactSupportRoute);
                    }}
                    className="text-primary underline hover:text-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                  >
                    {refund.contactSection.linkLabel}
                  </a>
                  {refund.contactSection.post}
                </p>
              </section>
            </>
          ) : (
            <>
              {terms.sections.map((section) => (
                <section key={section.title} className="flex flex-col gap-xs">
                  <h2 className="font-headline text-title-lg text-on-surface">{section.title}</h2>
                  <p className="font-body text-body-md text-on-surface-variant">{section.desc}</p>
                </section>
              ))}
            </>
          )}
        </article>
      </main>

      <Footer
        lang={lang}
        activeRoute={ROUTE_MAP[product][kind]}
        onNavigate={onNavigate}
        legalLinksOnly
        homeRoute={homeRoute}
      />
    </div>
  );
}
