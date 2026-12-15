import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  darkFallback?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-56 object-cover rounded-md',
  darkFallback = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} flex flex-col items-center justify-center gap-xs p-md text-center border ${
          darkFallback
            ? 'bg-obsidian-surface border-obsidian-outline text-on-obsidian-muted'
            : 'bg-surface-container border-outline-variant text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined text-headline-md text-secondary-container" aria-hidden="true">
          music_note
        </span>
        <span className="font-label text-label-md">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
