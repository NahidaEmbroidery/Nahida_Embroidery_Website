import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';

interface NahidaMarkProps {
  variant?: 'dark' | 'light';
  size?: number;
  className?: string;
}

export function NahidaMark({
  variant = 'dark',
  size = 46,
  className = '',
}: NahidaMarkProps) {
  const logoSrc = DEFAULT_SITE_CONFIG.logoImageOverride || DEFAULT_SITE_CONFIG.logoPath;

  if (variant === 'light') {
    const frameSize = size + 12;
    return (
      <span
        style={{ width: frameSize, height: frameSize }}
        className={`inline-flex items-center justify-center rounded-full bg-stone-light border border-gold/65 p-1.5 shrink-0 ${className}`}
      >
        <img
          src={logoSrc}
          alt="Nahida Embroidery emblem"
          referrerPolicy="no-referrer"
          style={{ width: size, height: size }}
          className="object-contain select-none"
        />
      </span>
    );
  }

  return (
    <img
      src={logoSrc}
      alt="Nahida Embroidery emblem"
      referrerPolicy="no-referrer"
      style={{ width: size, height: size }}
      className={`object-contain shrink-0 select-none ${className}`}
    />
  );
}

interface NahidaLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export function NahidaLogo({
  variant = 'dark',
  size = 'md',
  showTagline = true,
  className = '',
}: NahidaLogoProps) {
  const markSize = size === 'sm' ? 34 : size === 'lg' ? 48 : 42;
  const titleSize =
    size === 'sm'
      ? 'text-[16px] sm:text-[18px]'
      : size === 'lg'
      ? 'text-[20px] sm:text-[24px]'
      : 'text-[17px] sm:text-[21px]';
  const subSize = size === 'lg' ? 'text-[9px] sm:text-[9.5px]' : 'text-[8px] sm:text-[8.5px]';

  const textColor = variant === 'light' ? 'text-stone-light' : 'text-navy';
  const subColor = variant === 'light' ? 'text-gold' : 'text-gold-deep';

  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <NahidaMark variant={variant} size={markSize} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-[0.2em] uppercase ${titleSize} ${textColor}`}
        >
          Nahida
        </span>
        {showTagline && (
          <span
            className={`font-sans font-semibold tracking-[0.34em] uppercase mt-1 ${subSize} ${subColor}`}
          >
            Embroidery
          </span>
        )}
      </span>
    </span>
  );
}
