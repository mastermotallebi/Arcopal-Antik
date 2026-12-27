import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="h-9 w-auto max-w-[140px] object-contain"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Porcelain Scalloped Plate Emblem echoing Arcopal Antik */}
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 border ${
          compact ? 'w-8 h-8' : 'w-10 h-10'
        } ${
          isLightText
            ? 'bg-[#f4f2f4] border-white/25 text-[#6f1f38]'
            : 'bg-[#6f1f38] border-[#6f1f38]/20 text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          className={compact ? 'w-5 h-5' : 'w-6 h-6'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="18" cy="18" r="8.2" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          <path
            d="M18 11.5L19.6 16.4H24.5L20.5 19.3L22 24.1L18 21.1L14 24.1L15.5 19.3L11.5 16.4H16.4L18 11.5Z"
            fill="currentColor"
            opacity="0.18"
          />
          <circle cx="18" cy="18" r="2.2" fill="currentColor" />
        </svg>
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[15px]' : 'text-[17px]'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-rose-200/90' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName} · {BRAND.subLabel}
          </span>
        )}
      </span>
    </span>
  );
}
