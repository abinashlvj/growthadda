import { useEffect } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { SubpageFooter } from '../components/SubpageFooter';
import { SubpageHeader } from '../components/SubpageHeader';
import { COMMUNITY_TRANSLATIONS, COURSE_IMAGES } from '../data/translations';
import type { Lang, NavigateFn } from '../types';

interface CommunityGuidelinesPageProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  onNavigate: NavigateFn;
}

export function CommunityGuidelinesPage({
  lang,
  onChangeLang,
  onNavigate,
}: CommunityGuidelinesPageProps) {
  const t = COMMUNITY_TRANSLATIONS[lang];

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  return (
    <div className="min-h-screen flex flex-col">
      <SubpageHeader lang={lang} onChangeLang={onChangeLang} onNavigate={onNavigate} />

      <main className="flex-1 py-2xl px-md md:px-lg">
        <div className="max-w-4xl mx-auto flex flex-col gap-xl">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-lg md:p-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-center">
            <div className="md:col-span-5">
              <ResilientImage
                src={COURSE_IMAGES.benefitsCommunity}
                alt={t.imgAlt}
                className="w-full h-56 object-cover rounded-md border border-outline-variant"
              />
            </div>
            <div className="md:col-span-7 flex flex-col gap-sm">
              <span className="font-label text-label-sm text-secondary uppercase">
                {t.eyebrow}
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {t.pageHeading}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant">{t.pageDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-lg flex flex-col gap-xs">
              <h2 className="font-headline text-title-lg text-primary">{t.c1Title}</h2>
              <p className="font-body text-body-md text-on-surface-variant">{t.c1Desc}</p>
            </article>
            <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-lg flex flex-col gap-xs">
              <h2 className="font-headline text-title-lg text-primary">{t.c2Title}</h2>
              <p className="font-body text-body-md text-on-surface-variant">{t.c2Desc}</p>
            </article>
          </div>
        </div>
      </main>

      <SubpageFooter lang={lang} activeRoute="/community-guidelines" onNavigate={onNavigate} />
    </div>
  );
}
