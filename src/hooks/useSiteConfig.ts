import { useEffect, useState } from 'react';
import { DEFAULT_SITE_CONFIG, type SiteConfig } from '../config/siteConfig';

interface RuntimeConfigResponse {
  whatsappNumber?: string;
  contactEmail?: string;
  businessLocation?: string;
  emailDispatchConfigured?: boolean;
}

export function useSiteConfig(): SiteConfig & { emailDispatchConfigured: boolean } {
  const [config, setConfig] = useState<SiteConfig & { emailDispatchConfigured: boolean }>({
    ...DEFAULT_SITE_CONFIG,
    emailDispatchConfigured: false,
  });

  useEffect(() => {
    let active = true;
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RuntimeConfigResponse | null) => {
        if (!active || !data) return;
        setConfig((prev) => ({
          ...prev,
          whatsappNumber: data.whatsappNumber || prev.whatsappNumber,
          contactEmail: data.contactEmail || prev.contactEmail,
          businessLocation: data.businessLocation || prev.businessLocation,
          emailDispatchConfigured: Boolean(data.emailDispatchConfigured),
        }));
      })
      .catch(() => {
        // Fallback silently to static defaults if /api/config is unreachable
      });

    return () => {
      active = false;
    };
  }, []);

  return config;
}
