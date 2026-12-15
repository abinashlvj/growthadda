import type { Lang } from '../types';

interface LanguageToggleProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function LanguageToggle({ lang, onChangeLang }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language toggle"
      className="inline-flex items-center p-0.5 rounded-full bg-surface-container border border-outline-variant shrink-0"
    >
      <button
        type="button"
        aria-pressed={lang === 'hi'}
        onClick={() => onChangeLang('hi')}
        className={`px-1.5 sm:px-sm py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          lang === 'hi'
            ? 'bg-primary text-on-primary'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        हिंदी
      </button>
      <button
        type="button"
        aria-pressed={lang === 'en'}
        onClick={() => onChangeLang('en')}
        className={`px-1.5 sm:px-sm py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          lang === 'en'
            ? 'bg-primary text-on-primary'
            : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        EN
      </button>
    </div>
  );
}
