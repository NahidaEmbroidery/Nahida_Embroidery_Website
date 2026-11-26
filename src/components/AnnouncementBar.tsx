import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';

export function AnnouncementBar() {
  return (
    <div className="bg-navy text-stone-light">
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-10 py-1.5 text-center">
        <p className="text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.22em] uppercase font-medium text-gold-light leading-snug">
          {DEFAULT_SITE_CONFIG.announcementText}
        </p>
      </div>
    </div>
  );
}
