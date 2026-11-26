interface SectionHeadingProps {
  label?: string;
  chapter?: string;
  title: string;
  accentTitle?: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  label,
  chapter,
  title,
  accentTitle,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = light ? 'text-stone-light' : 'text-navy';
  const accentColor = light ? 'text-gold' : 'text-gold-deep';
  const labelColor = light ? 'text-gold-light' : 'text-slate-ink';
  const descColor = light ? 'text-stone-light/82' : 'text-charcoal/78';

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {label && (
        <div
          className={`flex items-center gap-2.5 mb-3.5 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          }`}
        >
          {chapter && (
            <>
              <span className="font-serif italic font-normal text-[14px] tracking-[2px] tabular-nums text-[#B08A60] leading-none">
                {chapter}
              </span>
              <span aria-hidden="true" className="text-[#B08A60]">
                ·
              </span>
            </>
          )}
          <p className={`text-[11px] font-medium tracking-[0.22em] uppercase ${labelColor}`}>
            {label}
          </p>
        </div>
      )}
      <h2 className={`text-section-heading ${titleColor}`}>
        {title}
        {accentTitle && (
          <>
            {' '}
            <span className={`italic font-normal ${accentColor}`}>{accentTitle}</span>
          </>
        )}
      </h2>
      {description && (
        <p className={`mt-4 text-[15px] lg:text-[16.5px] leading-[1.7] max-w-2xl ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
