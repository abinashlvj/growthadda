import { useEffect } from 'react';
import { LANDING_TRANSLATIONS } from '../data/translations';
import type { Lang } from '../types';

interface WelcomeAudioModalProps {
  open: boolean;
  lang: Lang;
  onStartAudio: () => void;
  onDismiss: () => void;
}

export function WelcomeAudioModal({
  open,
  lang,
  onStartAudio,
  onDismiss,
}: WelcomeAudioModalProps) {
  const t = LANDING_TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onDismiss]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-welcome-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss();
      }}
      className="fixed inset-0 z-50 bg-obsidian/75 flex items-center justify-center p-md"
    >
      <div className="relative bg-obsidian text-on-obsidian border border-obsidian-outline rounded-lg max-w-md w-full p-xl flex flex-col items-center text-center gap-md">
        <button
          type="button"
          aria-label="Close prompt"
          onClick={onDismiss}
          className="absolute top-md right-md w-8 h-8 rounded-full bg-obsidian-surface border border-obsidian-outline text-on-obsidian-muted hover:text-on-obsidian flex items-center justify-center transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            close
          </span>
        </button>

        <span className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            headphones
          </span>
        </span>

        <span className="inline-flex items-center px-sm py-xs rounded-full bg-obsidian-surface border border-obsidian-outline font-label text-label-sm text-on-primary-container">
          {t.welcomeBadge}
        </span>

        <h2
          id="audio-welcome-title"
          className="font-headline text-headline-md text-on-obsidian text-balance"
        >
          {t.welcomeTitle}
        </h2>

        <p className="font-body text-body-md text-on-obsidian-muted text-pretty">
          {t.welcomeDesc}
        </p>

        <div className="w-full flex flex-col sm:flex-row items-center gap-sm pt-xs">
          <button
            type="button"
            onClick={onStartAudio}
            className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-secondary-container text-on-secondary-container font-label text-label-lg transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            <span
              className="material-symbols-outlined text-title-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              play_arrow
            </span>
            <span>{t.welcomeCta}</span>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center px-lg py-md rounded-full bg-obsidian-surface border border-obsidian-outline text-on-obsidian font-label text-label-lg hover:border-on-obsidian transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container"
          >
            <span>{t.welcomeSkip}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
