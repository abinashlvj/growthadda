import { useEffect, useMemo, useRef, useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { SubpageHeader } from '../components/SubpageHeader';
import { COURSE_PRICING } from '../config/pricing';
import { CALLBACK_TRANSLATIONS, COURSE_IMAGES } from '../data/translations';
import type { Lang, NavigateFn } from '../types';

const COURSE_PDF_URL =
  '/assets/aistudio/4_______35____________________Growth_Adda-combined_4f3a4aa6.pdf';

interface PaymentCallbackPageProps {
  lang: Lang;
  search: string;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

export function PaymentCallbackPage({
  lang,
  search,
  onChangeLang,
  onNavigate,
}: PaymentCallbackPageProps) {
  const t = CALLBACK_TRANSLATIONS[lang];
  const [verifying, setVerifying] = useState(false);
  const autoDownloadedRef = useRef(false);

  const { learnerName, txnId, isSuccessRedirect } = useMemo(() => {
    const params = new URLSearchParams(search);
    const nameParam = params.get('name')?.trim();
    const txnParam = params.get('txn')?.trim();
    const statusParam = params.get('status')?.trim();
    return {
      learnerName: nameParam ? decodeURIComponent(nameParam) : 'Aarav Mehta',
      txnId: txnParam || COURSE_PRICING.defaultTxnId,
      isSuccessRedirect: statusParam === 'success',
    };
  }, [search]);

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  // Trigger clean auto-download once when redirected from checkout with status=success
  useEffect(() => {
    if (!isSuccessRedirect || autoDownloadedRef.current) return;
    autoDownloadedRef.current = true;
    const anchor = document.createElement('a');
    anchor.href = COURSE_PDF_URL;
    anchor.download = '4-Days-35-Powerful-Alankars.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }, [isSuccessRedirect]);

  const handleSimulateRecheck = () => {
    if (verifying) return;
    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SubpageHeader
        lang={lang}
        onChangeLang={onChangeLang}
        onNavigate={onNavigate}
        showBuyCta={false}
      />

      <main className="flex-1 py-2xl px-md md:px-lg">
        <div className="max-w-4xl mx-auto flex flex-col gap-xl">
          {/* Payment Callback Hook Status Card */}
          <section
            aria-labelledby="callback-heading"
            className="bg-obsidian text-on-obsidian border border-obsidian-outline rounded-lg p-lg md:p-xl flex flex-col gap-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-md border-b border-obsidian-outline pb-md">
              <div className="flex items-center gap-md">
                <span className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      verifying ? 'animate-spin' : ''
                    }`}
                    aria-hidden="true"
                  >
                    {verifying ? 'sync' : 'verified'}
                  </span>
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="inline-flex items-center px-sm py-xs rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm w-fit">
                    {verifying ? t.verifyingBadge : t.callbackBadge}
                  </span>
                  <h1
                    id="callback-heading"
                    className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-obsidian"
                  >
                    {verifying ? t.verifyingHeading : t.callbackHeading}
                  </h1>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulateRecheck}
                disabled={verifying}
                className="px-md py-sm rounded-full bg-obsidian-surface border border-obsidian-outline text-on-obsidian-muted hover:text-on-obsidian font-label text-label-md transition-colors duration-state-change whitespace-nowrap disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
              >
                {t.simBtn}
              </button>
            </div>

            {/* Callback Payload & Download Progress */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="bg-obsidian-surface border border-obsidian-outline rounded-md p-md flex flex-col gap-sm">
                <span className="font-label text-label-sm text-on-obsidian-muted uppercase">
                  {t.receiptLabel}
                </span>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">{t.learnerLabel}</span>
                  <span className="text-on-obsidian font-medium">{learnerName}</span>
                </div>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">{t.txnLabel}</span>
                  <span className="font-mono text-mono-md text-on-primary-container tabular-nums">
                    {txnId}
                  </span>
                </div>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">{t.amountLabel}</span>
                  <span className="font-mono text-mono-md text-on-obsidian tabular-nums">
                    {COURSE_PRICING.formattedOfferAmountWithDecimals}
                  </span>
                </div>
                <div className="flex justify-between gap-sm font-body text-body-sm">
                  <span className="text-on-obsidian-muted">{t.webhookLabel}</span>
                  <span className="font-mono text-mono-md text-secondary-container">
                    {verifying ? t.verifyingWebhook : t.webhookStatus}
                  </span>
                </div>
              </div>

              {/* Automatic PDF Download Card */}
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
                      {verifying ? t.verifyingDownload : t.downloadStatusText}
                    </p>
                  </div>
                </div>

                <a
                  href={COURSE_PDF_URL}
                  download="4-Days-35-Powerful-Alankars.pdf"
                  className="w-full inline-flex items-center justify-center gap-sm px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    download
                  </span>
                  <span>{t.downloadBtn}</span>
                </a>
              </div>
            </div>
          </section>

          {/* Quick-Start Practice Checklist */}
          <section
            aria-labelledby="quickstart-heading"
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg md:p-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-center"
          >
            <div className="md:col-span-5">
              <ResilientImage
                src={COURSE_IMAGES.callbackJourney}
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
                  href="/#benefits"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', { hash: 'benefits' });
                  }}
                  className="inline-flex items-center gap-xs font-label text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  <span>{t.reviewCurriculum}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Simple Obsidian Footer */}
      <footer className="bg-obsidian text-on-obsidian border-t border-obsidian-outline py-lg px-md md:px-lg">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-md">
          <p className="font-body text-body-sm text-on-obsidian-muted">{t.footerCopy}</p>
          <p className="font-mono text-mono-md text-on-primary-container">{t.footerCourse}</p>
        </div>
      </footer>
    </div>
  );
}
