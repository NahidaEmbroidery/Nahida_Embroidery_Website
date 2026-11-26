import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../hooks/useSiteConfig';
import { NahidaLogo } from './NahidaLogo';

const EXPLORE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Contact', to: '/contact' },
] as const;

const FOOTER_PRODUCTS = [
  { label: 'Custom Tote Bags', to: '/products/tote-bags' },
  { label: 'Cushion Covers', to: '/products/cushion-covers' },
  { label: 'T-Shirts', to: '/products/t-shirts' },
  { label: 'Hoodies', to: '/products/hoodies' },
  { label: 'Dresses', to: '/products/dresses' },
  { label: 'Pouches & Purses', to: '/products/pouches-purses' },
] as const;

export function Footer() {
  const siteConfig = useSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#081629] text-white border-t border-[#293B53]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-24 sm:pt-18 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-[minmax(0,33fr)_minmax(0,22fr)_minmax(0,22fr)_minmax(0,23fr)] gap-y-10 min-[600px]:gap-x-8 lg:gap-x-8 xl:gap-x-12 items-start">
          {/* COLUMN 01 — BRAND IDENTITY */}
          <div className="space-y-5">
            <Link
              to="/"
              aria-label="Nahida Embroidery Home"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] rounded"
            >
              <NahidaLogo variant="light" size="md" />
            </Link>

            <p className="font-serif italic text-[24px] sm:text-[26px] font-normal text-white leading-snug">
              Crafted with Intention.
            </p>

            <p className="font-sans text-[14.5px] leading-[1.7] text-[#C7CDD6] max-w-sm">
              Custom embroidery and tailored manufacturing solutions for fashion brands, boutiques
              and businesses worldwide.
            </p>

            <div className="pt-1">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 font-sans text-[12px] font-semibold tracking-[0.18em] uppercase text-[#B08A60] hover:text-white transition-colors duration-200 whitespace-nowrap"
              >
                <span>DISCOVER OUR STORY</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* COLUMN 02 — EXPLORE */}
          <div>
            <h3 className="font-sans text-[11.5px] uppercase tracking-[0.2em] font-semibold text-[#B08A60] mb-5">
              Explore
            </h3>
            <ul className="space-y-3 font-sans text-[14.5px] text-[#C7CDD6]">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 03 — OUR PRODUCTS */}
          <div>
            <h3 className="font-sans text-[11.5px] uppercase tracking-[0.2em] font-semibold text-[#B08A60] mb-5">
              Our Products
            </h3>
            <ul className="space-y-3 font-sans text-[14.5px] text-[#C7CDD6]">
              {FOOTER_PRODUCTS.map((product) => (
                <li key={product.to}>
                  <Link
                    to={product.to}
                    className="inline-block hover:text-white hover:translate-x-0.5 transition-all duration-200"
                  >
                    {product.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 04 — BUSINESS INQUIRIES */}
          <div>
            <h3 className="font-sans text-[11.5px] uppercase tracking-[0.2em] font-semibold text-[#B08A60] mb-5">
              Business Inquiries
            </h3>
            <div className="space-y-4 font-sans text-[14.5px] text-[#C7CDD6]">
              {siteConfig.contactEmail && (
                <div>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-white hover:text-[#B08A60] transition-colors duration-200 break-all"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </div>
              )}

              <div>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#C7CDD6] hover:text-[#B08A60] transition-colors duration-200"
                  >
                    <span>WhatsApp Business</span>
                    <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-[#C7CDD6] hover:text-[#B08A60] transition-colors duration-200"
                  >
                    <span>WhatsApp Business Desk</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>

              <p className="text-[#C7CDD6]">
                India <span className="text-[#B08A60] mx-1">·</span> Worldwide
              </p>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-3 rounded-lg bg-[#10223B] border border-[#B08A60]/45 text-white font-sans text-[11.5px] xl:text-[12px] font-semibold tracking-[0.15em] uppercase hover:bg-[#B08A60] hover:text-[#081629] hover:border-[#B08A60] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div className="mt-14 lg:mt-16 pt-7 border-t border-[#293B53] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-sans text-[13px] text-[#C7CDD6]">
          <p className="tabular-nums">
            © {currentYear} Nahida Embroidery. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/privacy-policy"
              className="hover:text-[#B08A60] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="hover:text-[#B08A60] transition-colors duration-200"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
