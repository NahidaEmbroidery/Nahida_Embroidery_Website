import { useState } from 'react';
import { NahidaMark } from './NahidaLogo';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  loading?: 'eager' | 'lazy';
  hoverZoom?: boolean;
}

const POSITION_CLASS_MAP: Record<NonNullable<EditorialImageProps['objectPosition']>, string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
};

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center',
  loading = 'lazy',
  hoverZoom = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative w-full max-w-full flex flex-col items-center justify-center bg-stone-deep text-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <NahidaMark size={44} className="mb-3 opacity-80" />
        <span className="font-serif text-base text-charcoal/80 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-full overflow-hidden bg-stone-deep ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`block w-full max-w-full h-full object-cover ${POSITION_CLASS_MAP[objectPosition]} ${
          hoverZoom ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]' : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
