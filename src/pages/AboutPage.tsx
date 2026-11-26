import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { ArrowRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { STUDIO_ASSETS } from '../data/assets';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionHeading } from '../components/SectionHeading';
import { ProductGrid } from '../components/ProductGrid';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { NahidaMark } from '../components/NahidaLogo';

const APPROACH_PILLARS = [
  {
    index: '01',
    title: 'Understanding Client Requirements',
    description:
      "Every collaboration begins with understanding your brand's identity, creative direction, product requirements and expectations for bulk orders.",
  },
  {
    index: '02',
    title: 'Design Collaboration',
    description:
      "Whether you bring your own artwork or explore original concepts, we work with you to shape embroidery designs that align with your brand's vision.",
  },
  {
    index: '03',
    title: 'Product Customization',
    description:
      'From embroidery placement and design scale to thread colours and product-specific details, every project is discussed around your customization requirements.',
  },
  {
    index: '04',
    title: 'Attention to Detail',
    description:
      'We approach each project with care and thoughtful consideration of embroidery details, design consistency and the agreed product specifications.',
  },
];

const EXPERTISE_CARDS = [
  {
    index: '01',
    title: 'Custom Embroidery',
    description:
      "Customized embroidery across accessories, home textiles and apparel, developed around your brand's product and design requirements.",
    ctaLabel: 'Explore Manufacturing',
    to: '/manufacturing',
  },
  {
    index: '02',
    title: 'Client-Provided Designs',
    description:
      'Bring your logos, monograms, illustrations or existing artwork, and collaborate with us to translate your designs into embroidered products.',
    ctaLabel: 'Discuss Your Artwork',
    to: '/get-a-quote',
  },
  {
    index: '03',
    title: 'Original Design Development',
    description:
      'Explore original embroidery concepts developed around your brand identity, creative direction and product vision.',
    ctaLabel: 'View Our Work',
    to: '/our-work',
  },
  {
    index: '04',
    title: 'Private Label Manufacturing',
    description:
      "Develop customized embroidered collections around your brand's own designs, product specifications and identity.",
    ctaLabel: 'Explore Private Label',
    to: '/manufacturing',
  },
  {
    index: '05',
    title: 'White Label Manufacturing',
    description:
      'Explore embroidered product solutions that businesses can offer under their own brand identity through white-label partnerships.',
    ctaLabel: 'Explore White Label',
    to: '/manufacturing',
  },
];

export function AboutPage() {
  return (
    <>
      <PageSEO
        title="About Us | Nahida Embroidery — B2B Custom Embroidery Partner"
        description="Learn how Nahida Embroidery partners with international fashion brands, boutiques, and businesses on custom embroidery and private-label bulk manufacturing."
      />

      {/* SECTION 01 — ABOUT HERO */}
      <section className="bg-[#F4F0E8] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-24 lg:min-h-[650px] flex flex-col justify-center">
        <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

          <div className="mt-2 grid grid-cols-1 lg:grid-cols-[48fr_52fr] gap-7 sm:gap-9 lg:gap-x-[60px] lg:gap-y-6 items-center">
            <div className="min-w-0">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#18263E]/75 mb-4 sm:mb-5">
                ABOUT NAHIDA EMBROIDERY
              </p>
              <h1 className="font-serif font-normal text-[clamp(2rem,5.4vw,3.75rem)] leading-[1.08] tracking-[-0.02em] text-[#18263E]">
                Where Creativity Meets
                <br />
                <span className="italic font-normal text-[#AC7C1E]">the Art of Embroidery.</span>
              </h1>
            </div>

            <div className="w-full flex justify-end lg:col-start-2 lg:row-start-1 lg:row-span-2 min-w-0">
              <div className="w-full lg:max-w-[610px] aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[468px] rounded-[12px] overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.22)]">
                <EditorialImage
                  src={STUDIO_ASSETS.atelierManufacturingProcess}
                  alt="Editorial studio view of embroidery frames and thread spools"
                  className="w-full h-full"
                  loading="eager"
                />
              </div>
            </div>

            <div className="lg:col-start-1 lg:row-start-2 min-w-0">
              <div className="space-y-4 font-sans text-[15.5px] sm:text-[16px] lg:text-[17px] leading-[1.78] text-charcoal/82 max-w-xl">
                <p>
                  Nahida Embroidery is a B2B custom embroidery partner dedicated to creating
                  distinctive embroidered products for brands and businesses worldwide. We bring
                  together creative design concepts, personalized customization and thoughtful
                  craftsmanship to transform ideas into products that reflect each brand&apos;s
                  unique identity.
                </p>
                <p>
                  From original embroidery concepts to client-provided designs, we collaborate with
                  businesses to develop customized collections across accessories, apparel and
                  lifestyle products. Our focus is on building meaningful partnerships through
                  tailored solutions for bulk orders, private-label and white-label projects.
                </p>
              </div>
              <div className="mt-7 sm:mt-8">
                <a
                  href="#our-approach"
                  className="group inline-flex items-center gap-2 min-h-[40px] font-sans text-[12px] font-semibold tracking-[0.18em] uppercase text-[#18263E] hover:text-[#B08A60] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>EXPLORE OUR APPROACH</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — OUR STORY */}
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.22)]">
                  <EditorialImage
                    src={STUDIO_ASSETS.craftCloseupEmbroidery}
                    alt="Macro detail of silk and cotton botanical embroidery on natural linen"
                    className="aspect-[4/3]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <NahidaMark size={58} className="mb-4 sm:mb-5" />
                <SectionHeading
                  chapter="01"
                  label="Our Story"
                  title="Behind Every Detail Is"
                  accentTitle="a Creative Vision."
                />
                <div className="mt-5 sm:mt-6 space-y-4 text-[15.5px] sm:text-[16px] leading-[1.75] text-charcoal/80 max-w-2xl">
                  <p>
                    Nahida Embroidery is built on a passion for thoughtful craftsmanship and a
                    commitment to creating distinctive embroidered products for brands and
                    businesses. We specialize in B2B custom embroidery, bringing together creative
                    vision, personalized design and careful attention to detail.
                  </p>
                  <p>
                    Whether working from original concepts or client-provided artwork, we approach
                    every project with a focus on customization and brand identity. From
                    embroidered accessories to apparel and lifestyle products, we collaborate with
                    businesses across India and worldwide to bring their ideas to life through
                    custom embroidery.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — OUR APPROACH */}
      <section id="our-approach" className="bg-stone-deep section-padding scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="02"
              label="How We Collaborate"
              title="Our Approach to Every"
              accentTitle="B2B Partnership."
              className="mb-9 sm:mb-12"
            />
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
              {APPROACH_PILLARS.map((pillar) => (
                <Paper
                  key={pillar.index}
                  className="bg-stone-light rounded-2xl p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)]"
                >
                  <span className="font-serif italic text-[28px] sm:text-[30px] font-normal text-gold-deep tabular-nums leading-none">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3.5 font-serif text-[22px] sm:text-[23px] font-normal text-navy leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-charcoal/78">
                    {pillar.description}
                  </p>
                </Paper>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 04 — OUR EXPERTISE */}
      <section className="bg-[#EAE6E0] section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-3xl text-left mb-9 sm:mb-12">
              <div className="flex items-center gap-2.5 mb-3.5 justify-start">
                <span className="font-serif italic font-normal text-[14px] tracking-[2px] tabular-nums text-[#B08A60] leading-none">
                  03
                </span>
                <span aria-hidden="true" className="text-[#B08A60]">
                  ·
                </span>
                <p className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#18263E]/75">
                  CORE CAPABILITIES
                </p>
              </div>
              <h2 className="text-section-heading text-[#18263E]">
                Our <span className="italic font-normal text-[#B08A60]">Expertise.</span>
              </h2>
              <p className="mt-4 font-sans text-[15px] lg:text-[16.5px] leading-[1.7] max-w-2xl text-charcoal/80">
                Our expertise brings together custom embroidery, creative design development and
                tailored manufacturing solutions for fashion brands, boutiques and businesses
                seeking distinctive embroidered products.
              </p>
            </div>

            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-6 min-[600px]:auto-rows-fr gap-5 sm:gap-6 lg:gap-8">
              {EXPERTISE_CARDS.map((card, idx) => {
                const gridPlacement =
                  idx === 3
                    ? 'lg:col-span-2 lg:col-start-2'
                    : idx === 4
                      ? 'min-[600px]:col-span-2 min-[600px]:w-[calc(50%-0.75rem)] min-[600px]:mx-auto lg:w-full lg:mx-0 lg:col-span-2 lg:col-start-4'
                      : 'lg:col-span-2';

                return (
                  <Paper
                    key={card.title}
                    className={`${gridPlacement} h-full bg-[linear-gradient(145deg,#FCF9F3_0%,#F7F1E5_65%,#EFE3CB_100%)] border border-[#C29B59] hover:border-[#A67E3E] rounded-2xl p-6 sm:p-7 lg:p-8 flex flex-col justify-between shadow-[inset_0_0_28px_rgba(194,155,89,0.20),0_14px_34px_-16px_rgba(24,38,62,0.14)] hover:-translate-y-1 hover:shadow-[inset_0_0_32px_rgba(194,155,89,0.28),0_22px_48px_-16px_rgba(24,38,62,0.18)] transition-all duration-200`}
                  >
                    <div>
                      <p className="font-sans text-[10.5px] uppercase tracking-[0.2em] text-[#B08A60] font-semibold tabular-nums">
                        <span className="font-serif italic text-[15px] font-normal mr-1.5 text-[#B08A60]">
                          {card.index}
                        </span>
                        · Capability
                      </p>
                      <h3 className="mt-2.5 font-serif text-[25px] font-normal text-[#18263E] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-3 font-sans text-[15px] leading-[1.68] text-charcoal/80">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-7">
                      <Button
                        component={Link}
                        to={card.to}
                        variant="text"
                        size="small"
                        endIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        sx={{
                          px: 0,
                          color: '#18263E',
                          fontFamily: '"DM Sans", system-ui, sans-serif',
                          '&:hover': { backgroundColor: 'transparent', color: '#B08A60' },
                        }}
                      >
                        {card.ctaLabel}
                      </Button>
                    </div>
                  </Paper>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 05 — OUR PRODUCT RANGE */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="04"
              label="Product Categories"
              title="Our Product"
              accentTitle="Range."
              description="Customizable embroidered product categories crafted exclusively for bulk business orders."
              className="mb-12"
            />
            <ProductGrid />
          </Reveal>
        </div>
      </section>

      <CTASection
        heading="Let's Create Something"
        accentHeading="Distinctive."
        description="Share your custom embroidery requirements or private-label vision with our team."
        primaryLabel="Discuss Your Project"
        primaryTo="/get-a-quote"
      />
    </>
  );
}
