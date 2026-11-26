import { useSearchParams } from 'react-router-dom';
import { PageSEO } from '../components/PageSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InquiryForm } from '../components/InquiryForm';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { useSiteConfig } from '../hooks/useSiteConfig';
import { NahidaLogo } from '../components/NahidaLogo';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const siteConfig = useSiteConfig();
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappNumber);

  const configuredSocials = siteConfig.socialLinks.filter((item) => item.configured);
  const hasAddress = Boolean(
    siteConfig.businessLocation &&
      siteConfig.businessLocation !== 'All India & International B2B Inquiries'
  );

  return (
    <>
      <PageSEO
        title="Contact & Bulk Quote Inquiry | Nahida Embroidery"
        description="Submit a bulk custom embroidery, private-label, or white-label manufacturing inquiry with Nahida Embroidery."
      />

      {/* Full-Page Architectural Contact Experience */}
      <div className="min-h-[calc(100vh-112px)] w-full flex flex-col">
        {/* Full-Bleed Deep Navy Executive Header Band — Left Aligned */}
        <section className="w-full bg-[#0B1D38] text-white pt-8 pb-16 sm:pt-11 sm:pb-20 lg:pt-12 lg:pb-24 border-b border-[#B08A60]/25">
          <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 text-left">
            <Breadcrumbs
              items={[{ label: 'Home', to: '/' }, { label: 'Contact & Bulk Inquiry' }]}
              light
            />

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="font-sans text-[11px] font-semibold tracking-[0.22em] uppercase text-[#C8A477]">
                  Direct B2B Inquiry Desk · Bulk Custom Orders Only
                </p>
                <h1 className="mt-2.5 font-serif font-normal text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.015em] text-white">
                  Commission Your{' '}
                  <span className="italic font-normal text-[#C8A477]">Custom Collection.</span>
                </h1>
                <p className="mt-3.5 font-sans text-[15px] sm:text-[16px] leading-[1.7] text-[#F4F0E8]/82 max-w-2xl">
                  Partner with us for bespoke embroidery, private-label manufacturing, and
                  white-label bulk production tailored around your brand identity.
                </p>
              </div>

              <div className="shrink-0">
                <NahidaLogo variant="light" size="md" />
              </div>
            </div>
          </div>
        </section>

        {/* Full-Page Warm Stone Canvas with Single Unified Box (Left Desk Rail + Left-Aligned Inquiry Form) */}
        <section className="flex-1 w-full bg-[#EAE6E0] pb-16 sm:pb-24 px-4 sm:px-6 lg:px-10">
          <div className="w-full max-w-[1380px] mx-auto -mt-8 sm:-mt-10 lg:-mt-12 rounded-2xl overflow-hidden bg-[#FAF8F3] border border-[#B08A60]/40 shadow-[0_32px_84px_-24px_rgba(9,26,52,0.22)]">
            <div
              aria-hidden="true"
              className="h-[3px] w-full bg-gradient-to-r from-[#B08A60]/45 via-[#C8A477] to-[#B08A60]/45"
            />

            <div className="grid grid-cols-1 lg:grid-cols-[310px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
              {/* LEFT SIDE SECTION — DIRECT B2B CONTACT DETAILS */}
              <aside className="min-w-0 bg-[#0B1D38] text-white p-6 sm:p-8 lg:p-9 lg:border-r border-b lg:border-b-0 border-[#B08A60]/25 flex flex-col justify-between gap-8">
                <div>
                  <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C8A477]">
                    B2B Contact Desk
                  </p>
                  <h2 className="mt-2 font-serif text-[25px] sm:text-[28px] font-normal text-white leading-snug">
                    Direct Atelier <span className="italic text-[#C8A477]">Channels</span>
                  </h2>

                  <dl className="mt-6 pt-6 border-t border-[#B08A60]/25 grid grid-cols-1 min-[560px]:grid-cols-2 lg:grid-cols-1 gap-6 text-left">
                    <div className="min-w-0">
                      <dt className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A477]">
                        Business Email
                      </dt>
                      <dd className="mt-1.5">
                        {siteConfig.contactEmail ? (
                          <a
                            href={`mailto:${siteConfig.contactEmail}`}
                            className="font-sans text-[14.5px] font-medium text-white hover:text-[#C8A477] transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] rounded"
                          >
                            {siteConfig.contactEmail}
                          </a>
                        ) : (
                          <span className="font-sans text-[13.5px] text-[#F4F0E8]/75">
                            Configurable via VITE_CONTACT_EMAIL
                          </span>
                        )}
                      </dd>
                    </div>

                    <div id="whatsapp-config-note" className="min-w-0">
                      <dt className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A477]">
                        WhatsApp Business
                      </dt>
                      <dd className="mt-1.5">
                        {whatsappUrl ? (
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-sans text-[14.5px] font-medium text-white hover:text-[#C8A477] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A60] rounded"
                          >
                            <span>Direct WhatsApp Desk</span>
                            <span aria-hidden="true" className="text-[#C8A477]">
                              →
                            </span>
                          </a>
                        ) : (
                          <span className="font-sans text-[13.5px] text-[#F4F0E8]/75">
                            Submit brief beside this panel
                          </span>
                        )}
                      </dd>
                    </div>

                    {hasAddress && (
                      <div className="min-w-0">
                        <dt className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A477]">
                          Atelier Address
                        </dt>
                        <dd className="mt-1.5 font-sans text-[14px] leading-[1.55] text-[#F4F0E8]/90 break-words">
                          {siteConfig.businessLocation}
                        </dd>
                      </div>
                    )}

                    <div className="min-w-0">
                      <dt className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A477]">
                        Markets Served
                      </dt>
                      <dd className="mt-1.5 font-sans text-[14.5px] font-medium text-white">
                        India <span className="text-[#C8A477] mx-1">·</span> Worldwide
                      </dd>
                    </div>

                    {configuredSocials.length > 0 && (
                      <div className="min-w-0">
                        <dt className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A477]">
                          Official Channels
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-4">
                          {configuredSocials.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-sans text-[14px] font-medium text-white hover:text-[#C8A477] transition-colors"
                            >
                              {item.label}
                            </a>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="pt-6 border-t border-[#B08A60]/25">
                  <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C8A477]">
                    Production Standard
                  </p>
                  <p className="mt-2 font-sans text-[13.5px] leading-[1.65] text-[#F4F0E8]/78">
                    Every collection is manufactured strictly to order with no ready-made retail
                    stock. Share your specifications for a tailored quotation.
                  </p>
                </div>
              </aside>

              {/* LEFT-ALIGNED CONTACT FORM AREA INSIDE THE SINGLE BOX */}
              <div className="min-w-0 px-5 py-7 sm:px-9 sm:py-10 lg:px-11 lg:py-11 xl:px-12">
                <InquiryForm initialProductCategory={initialCategory} />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
