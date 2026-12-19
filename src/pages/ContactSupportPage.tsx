import { useEffect, useState } from 'react';
import { Footer } from '../components/Footer';
import { SubpageHeader } from '../components/SubpageHeader';
import { CareerBlueprintLegalLayout } from '../components/CareerBlueprintLegalLayout';
import { SUPPORT_TRANSLATIONS } from '../data/translations';
import { ALANKAR_SUPPORT_TRANSLATIONS } from '../data/alankarPageTranslations';
import type { AppRoute, Lang, NavigateFn, ProductSite } from '../types';

const SHOW_SUPPORT_FORM = false;

interface ContactSupportPageProps {
  product: ProductSite;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

function SupportRequestForm({
  lang,
  product,
}: {
  lang: Lang;
  product: ProductSite;
}) {
  const t =
    product === 'alankar'
      ? ALANKAR_SUPPORT_TRANSLATIONS[lang]
      : SUPPORT_TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('opt1');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setTopic('opt1');
    setMessage('');
  };

  return (
    <div className="md:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-lg flex flex-col gap-md">
      <h2 className="font-headline text-headline-md text-on-surface">{t.formTitle}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-md">
        <label className="flex flex-col gap-xs">
          <span className="font-label text-label-md text-on-surface">{t.nameLabel}</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="rounded-sm border border-outline-variant bg-surface px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
          />
        </label>

        <label className="flex flex-col gap-xs">
          <span className="font-label text-label-md text-on-surface">{t.emailLabel}</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="rounded-sm border border-outline-variant bg-surface px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
          />
        </label>

        <label className="flex flex-col gap-xs">
          <span className="font-label text-label-md text-on-surface">{t.topicLabel}</span>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded-sm border border-outline-variant bg-surface px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
          >
            <option value="opt1">{t.opt1}</option>
            <option value="opt2">{t.opt2}</option>
            <option value="opt3">{t.opt3}</option>
            <option value="opt4">{t.opt4}</option>
          </select>
        </label>

        <label className="flex flex-col gap-xs">
          <span className="font-label text-label-md text-on-surface">{t.msgLabel}</span>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.msgPlaceholder}
            className="rounded-sm border border-outline-variant bg-surface px-md py-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25"
          />
        </label>

        <button
          type="submit"
          className="inline-flex items-center justify-center px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
        >
          {t.submitBtn}
        </button>
      </form>

      {submitted && (
        <p className="font-body text-body-sm text-primary bg-surface-container rounded-md p-md">
          {t.successMsg}
        </p>
      )}
    </div>
  );
}

export function ContactSupportPage({
  product,
  lang,
  onChangeLang,
  onNavigate,
}: ContactSupportPageProps) {
  const pageLang = product === 'career' ? 'en' : lang;
  const t =
    product === 'alankar'
      ? ALANKAR_SUPPORT_TRANSLATIONS[pageLang]
      : SUPPORT_TRANSLATIONS[pageLang];
  const homeRoute: AppRoute =
    product === 'alankar' ? '/alankarpdfbook' : '/';
  const supportRoute: AppRoute =
    product === 'alankar'
      ? '/alankarpdfbook/contact-support'
      : '/contact-support';

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  if (product === 'career') {
    return (
      <CareerBlueprintLegalLayout title={t.pageHeading} eyebrow={t.eyebrow}>
        <p className="cb-legal-intro">{t.pageDesc}</p>
        <section className="cb-legal-contact-panel">
          <div className="cb-legal-contact-copy">
            <span className="cb-legal-contact-icon" aria-hidden="true">
              mail
            </span>
            <div>
              <h2>Email support</h2>
              <p>Our team can help with orders, downloads, and payment receipts.</p>
            </div>
          </div>
          <a className="cb-button cb-button-secondary" href="mailto:support@growthadda.in">
            support@growthadda.in
          </a>
        </section>
        <section className="cb-legal-section">
          <h2>Support hours</h2>
          <p>{t.hours}</p>
        </section>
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
        <div
          className={
            SHOW_SUPPORT_FORM
              ? 'max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-xl items-start'
              : 'max-w-2xl mx-auto flex flex-col gap-lg'
          }
        >
          <div className={SHOW_SUPPORT_FORM ? 'md:col-span-5 flex flex-col gap-md' : 'flex flex-col gap-md'}>
            <span className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm w-fit">
              {t.eyebrow}
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {t.pageHeading}
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">{t.pageDesc}</p>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-md flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <span
                  className="material-symbols-outlined text-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  mail
                </span>
                <a
                  href="mailto:support@growthadda.in"
                  className="font-body text-body-sm text-on-surface hover:text-primary hover:underline"
                >
                  support@growthadda.in
                </a>
              </div>
              <div className="flex items-center gap-sm">
                <span
                  className="material-symbols-outlined text-primary text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <span className="font-body text-body-sm text-on-surface-variant">{t.hours}</span>
              </div>
            </div>
          </div>

          {SHOW_SUPPORT_FORM && (
            <SupportRequestForm lang={pageLang} product={product} />
          )}
        </div>
      </main>

      <Footer
        lang={lang}
        activeRoute={supportRoute}
        onNavigate={onNavigate}
        legalLinksOnly
        homeRoute={homeRoute}
      />
    </div>
  );
}
