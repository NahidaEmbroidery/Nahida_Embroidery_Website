import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageSEO({ title, description, structuredData }: PageSEOProps) {
  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:site_name', 'Nahida Embroidery');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    const currentUrl = window.location.origin + window.location.pathname;
    setMetaTag('property', 'og:url', currentUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    const scriptId = 'nahida-json-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    const defaultOrgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Nahida Embroidery',
      url: window.location.origin,
      description:
        'International B2B custom embroidery and private-label manufacturing partner for bulk orders.',
      slogan: 'Custom Embroidery. Crafted for Brands.',
    };

    const payload = structuredData
      ? Array.isArray(structuredData)
        ? [defaultOrgSchema, ...structuredData]
        : [defaultOrgSchema, structuredData]
      : defaultOrgSchema;

    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(payload);
  }, [title, description, structuredData]);

  return null;
}
