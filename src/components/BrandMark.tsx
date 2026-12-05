import { useState } from 'react';

/**
 * Original geometric Wau Bulan (Malaysian moon kite) & Songket diamond mark
 * strictly styled in the 3-colour 50/40/10 palette (#F5F6FA, #0B1033, #CCFF00).
 */
export function RantauWauMark({
  className = 'w-7 h-7',
  variant = 'navy',
}: {
  className?: string;
  variant?: 'navy' | 'light';
}) {
  const strokePrimary = variant === 'light' ? '#F5F6FA' : '#0B1033';
  const accentElectric = '#CCFF00';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle 10% accent halo shot behind the Wau */}
      <circle cx="20" cy="20" r="15" fill={accentElectric} fillOpacity={variant === 'light' ? '0.16' : '0.35'} />
      {/* Upper wing of Wau Bulan */}
      <path
        d="M20 5C25.5 8.5 31.5 11.5 35 16.5C30 19 25 20 20 20C15 20 10 19 5 16.5C8.5 11.5 14.5 8.5 20 5Z"
        stroke={strokePrimary}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Lower crescent moon tail */}
      <path
        d="M9.5 25.5C12.5 31 16.2 34 20 34C23.8 34 27.5 31 30.5 25.5C27.2 28.2 23.8 29.4 20 29.4C16.2 29.4 12.8 28.2 9.5 25.5Z"
        fill={accentElectric}
        stroke={strokePrimary}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Spine & Songket central diamond */}
      <line x1="20" y1="5" x2="20" y2="34" stroke={strokePrimary} strokeWidth="1.5" />
      <path d="M20 11L24 15L20 19L16 15L20 11Z" fill={strokePrimary} />
    </svg>
  );
}

/**
 * Subtle woven Songket geometric hairline divider in the 3-colour system.
 */
export function SongketDivider({ dark = false }: { dark?: boolean }) {
  const lineClass = dark ? 'bg-white/15' : 'bg-[#0B1033]/12';
  const diamondStroke = dark ? '#F5F6FA' : '#0B1033';

  return (
    <div className="flex items-center gap-4 my-2" aria-hidden="true">
      <div className={`h-px flex-1 ${lineClass}`} />
      <svg width="44" height="14" viewBox="0 0 44 14" fill="none" className="shrink-0">
        <path d="M4 7L8 3L12 7L8 11L4 7Z" stroke={diamondStroke} strokeWidth="1" opacity="0.55" />
        <path
          d="M22 1.5L27.5 7L22 12.5L16.5 7L22 1.5Z"
          fill="#CCFF00"
          stroke="#0B1033"
          strokeWidth="1.1"
        />
        <path d="M32 7L36 3L40 7L36 11L32 7Z" stroke={diamondStroke} strokeWidth="1" opacity="0.55" />
      </svg>
      <div className={`h-px flex-1 ${lineClass}`} />
    </div>
  );
}

/**
 * Curated editorial monogram portrait for committee cards using subtle woven
 * Songket geometry with a controlled 10% chartreuse accent shot from behind.
 */
export function CommitteeMonogram({
  initials,
  seed,
  hometown,
}: {
  initials: string;
  seed: number;
  hometown: string;
}) {
  const patternOffset = (seed * 7) % 18;

  return (
    <div className="relative shrink-0">
      <div
        className="absolute -inset-1 rounded-lg bg-[#CCFF00]/60 blur-[6px] opacity-40"
        aria-hidden="true"
      />
      <div
        className="relative w-14 h-14 rounded-lg overflow-hidden flex items-center justify-center bg-[#0B1033] border border-[#0B1033]/15 select-none"
        aria-label={`Portrait monogram for member from ${hometown}`}
      >
        <svg
          viewBox="0 0 56 56"
          className="absolute inset-0 w-full h-full opacity-30"
          aria-hidden="true"
        >
          <path
            d={`M0 ${14 + patternOffset} L28 0 L56 ${14 + patternOffset} L28 56 Z`}
            stroke="#CCFF00"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M28 6 L50 28 L28 50 L6 28 Z"
            stroke="#F5F6FA"
            strokeWidth="0.9"
            fill="none"
          />
          <circle cx="28" cy="28" r="14" stroke="#CCFF00" strokeWidth="0.7" fill="none" />
        </svg>
        <span className="relative font-serif text-lg font-medium tracking-wide text-[#F5F6FA]">
          {initials}
        </span>
      </div>
    </div>
  );
}

/**
 * Resilient editorial image frame with guaranteed styled fallback.
 */
export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  darkCaption = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  darkCaption?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden rounded-lg bg-[#0B1033] ${aspectClass} w-full`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center songket-dark-grid text-[#F5F6FA]">
            <RantauWauMark variant="light" className="w-10 h-10 mb-3 opacity-80" />
            <p className="font-serif text-base">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`mt-2.5 text-xs leading-relaxed ${
            darkCaption ? 'text-slate-300' : 'text-[#434B6B]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
