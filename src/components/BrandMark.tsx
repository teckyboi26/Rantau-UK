import { useState } from 'react';

/**
 * Simplified, iconic geometric Rantau UK monogram emblem
 * strictly styled in the 3-colour 50/40/10 palette (#F5F6FA, #0B1033, #CCFF00).
 * Matches /public/favicon.svg for consistent identity across site and browser tabs.
 */
export function RantauWauMark({
  className = 'w-7 h-7',
  variant = 'navy',
}: {
  className?: string;
  variant?: 'navy' | 'light';
}) {
  const tileFill = variant === 'light' ? '#F5F6FA' : '#0B1033';
  const letterFill = variant === 'light' ? '#0B1033' : '#F5F6FA';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill={tileFill} />
      <path
        d="M19 47V17H34.5C41.4 17 46 21 46 27.2C46 31.9 43.2 35.4 38.4 36.7L47 47H38.6L31 37.4H26V47H19ZM26 31.6H34C37.4 31.6 39.2 29.9 39.2 27.2C39.2 24.5 37.4 22.8 34 22.8H26V31.6Z"
        fill={letterFill}
      />
      <circle cx="48" cy="16" r="5" fill="#CCFF00" />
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
 * Clean placeholder portrait silhouette for committee and member profile slots
 * in the 3-colour 50/40/10 palette (#F5F6FA, #0B1033, #CCFF00).
 */
export function CommitteeMonogram({
  hometown,
  size = 'md',
}: {
  initials?: string;
  seed?: number;
  hometown: string;
  size?: 'sm' | 'md';
}) {
  const boxSize = size === 'sm' ? 'w-10 h-10 rounded-full' : 'w-14 h-14 rounded-xl';

  return (
    <div className="relative shrink-0">
      <div
        className={`absolute -inset-1 ${size === 'sm' ? 'rounded-full' : 'rounded-xl'} bg-[#CCFF00]/55 blur-[6px] opacity-35`}
        aria-hidden="true"
      />
      <div
        className={`relative ${boxSize} overflow-hidden flex items-end justify-center bg-[#0B1033] border border-[#0B1033]/15 select-none`}
        role="img"
        aria-label={`Placeholder profile silhouette for member from ${hometown}`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Subtle electric chartreuse ambient glow behind silhouette */}
          <circle cx="32" cy="24" r="18" fill="#CCFF00" fillOpacity="0.14" />
          {/* Head silhouette */}
          <circle cx="32" cy="23.5" r="10.5" fill="#F5F6FA" fillOpacity="0.92" />
          {/* Shoulders & torso silhouette */}
          <path
            d="M11 64C11 49.6406 20.402 40 32 40C43.598 40 53 49.6406 53 64H11Z"
            fill="#F5F6FA"
            fillOpacity="0.92"
          />
        </svg>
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
