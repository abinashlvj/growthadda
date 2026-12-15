import { useEffect } from 'react';
import { SubpageFooter } from '../components/SubpageFooter';
import { SubpageHeader } from '../components/SubpageHeader';
import {
  PRIVACY_TRANSLATIONS,
  REFUND_TRANSLATIONS,
  TERMS_TRANSLATIONS,
} from '../data/translations';
import type { AppRoute, Lang, NavigateFn } from '../types';

export type LegalPolicyKind = 'privacy' | 'terms' | 'refund';

interface LegalPolicyPageProps {
  kind: LegalPolicyKind;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

const ROUTE_MAP: Record<LegalPolicyKind, AppRoute> = {
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  refund: '/refund-policy',
};

export function LegalPolicyPage({
  kind,
  lang,
  onChangeLang,
  onNavigate,
}: LegalPolicyPageProps) {
  const privacy = PRIVACY_TRANSLATIONS[lang];
  const terms = TERMS_TRANSLATIONS[lang];
  const refund = REFUND_TRANSLATIONS[lang];

  const activeData = kind === 'privacy' ? privacy : kind === 'terms' ? terms : refund;

  useEffect(() => {
    document.title = activeData.pageTitle;
  }, [activeData.pageTitle]);

  return (
    <div className="min-h-screen flex flex-col">
      <SubpageHeader lang={lang} onChangeLang={onChangeLang} onNavigate={onNavigate} />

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
                  <span className="font-mono text-primary">{refund.contactSection.code}</span>
                  {refund.contactSection.mid}
                  <a
                    href="/contact-support"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/contact-support');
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

      <SubpageFooter lang={lang} activeRoute={ROUTE_MAP[kind]} onNavigate={onNavigate} />
    </div>
  );
}
