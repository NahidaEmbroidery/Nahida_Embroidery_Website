export interface SocialLinkItem {
  label: string;
  href: string;
  configured: boolean;
}

export interface SiteConfig {
  companyName: string;
  tagline: string;
  announcementText: string;
  contactEmail: string;
  whatsappNumber: string;
  whatsappPrefillMessage: string;
  businessLocation: string;
  catalogPdfPath: string;
  logoPath: string;
  logoImageOverride?: string;
  socialLinks: SocialLinkItem[];
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  companyName: 'Nahida Embroidery',
  tagline: 'Custom Embroidery. Crafted for Brands.',
  announcementText: 'Custom Embroidery & Bulk Manufacturing | Worldwide Inquiries Welcome',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'nahida.embroidery1@gmail.com',
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '917065481575').replace(/[^0-9]/g, ''),
  whatsappPrefillMessage:
    'Hello Nahida Embroidery, I am interested in discussing a custom bulk embroidery order for my business.',
  businessLocation:
    import.meta.env.VITE_BUSINESS_LOCATION || 'All India & International B2B Inquiries',
  catalogPdfPath: '/assets/aistudio/Nahida_Embroidery_Product_Catalog_TShirt_Hoodie_9bb74269.pdf',
  logoPath: '/assets/aistudio/Nahida_Embroidery__Logo_6b660870.png',
  logoImageOverride: undefined,
  socialLinks: [
    {
      label: 'Instagram',
      href: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
      configured: Boolean(import.meta.env.VITE_SOCIAL_INSTAGRAM),
    },
    {
      label: 'LinkedIn',
      href: import.meta.env.VITE_SOCIAL_LINKEDIN || '',
      configured: Boolean(import.meta.env.VITE_SOCIAL_LINKEDIN),
    },
  ],
};

export function buildWhatsAppUrl(whatsappNumber: string, customMessage?: string): string | null {
  const digits = whatsappNumber.replace(/[^0-9]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(customMessage || DEFAULT_SITE_CONFIG.whatsappPrefillMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
