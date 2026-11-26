import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Paper from '@mui/material/Paper';
import { ArrowRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { STUDIO_ASSETS } from '../data/assets';
import { PageSEO } from '../components/PageSEO';
import { EditorialImage } from '../components/EditorialImage';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { LightboxModal, type LightboxSlide } from '../components/LightboxModal';
import { Reveal } from '../components/Reveal';
import { NahidaMark } from '../components/NahidaLogo';

const SERVICES = [
  {
    number: '01',
    title: 'Custom Embroidery',
    description:
      'Bring your own artwork or collaborate with us to develop original embroidery concepts tailored to your product and brand identity.',
  },
  {
    number: '02',
    title: 'Original Design Development',
    description:
      'Explore original embroidery concepts and design possibilities tailored to your creative direction.',
  },
  {
    number: '03',
    title: 'Client-Provided Designs',
    description:
      'Bring your own artwork, logo, or design reference and discuss how it can be translated into embroidered products.',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Custom Design Flexibility',
    description:
      'Bring your own artwork or collaborate with us to develop original embroidery concepts tailored to your product and brand identity.',
  },
  {
    number: '02',
    title: 'Bulk B2B Orders',
    description:
      'Dedicated to business-to-business collaborations, we welcome bulk customization inquiries from fashion brands, boutiques, retailers and wholesale buyers.',
  },
  {
    number: '03',
    title: 'Attention to Embroidery Details',
    description:
      'Every design is approached with care, with a focus on embroidery detailing, visual balance and the individual character of each creation.',
  },
  {
    number: '04',
    title: 'Private & White Label Solutions',
    description:
      'Develop embroidered product collections under your own brand identity through collaborative private-label and white-label manufacturing.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description:
      'Tell us about your product category, estimated order quantity, design preferences and specific requirements through our inquiry form.',
  },
  {
    step: '02',
    title: 'Discuss Your Design',
    description:
      'Share your own artwork, logo or design references, or collaborate with us to explore original embroidery concepts for your brand.',
  },
  {
    step: '03',
    title: 'Confirm Product Specifications',
    description:
      'Discuss and finalize product details, embroidery placement, design scale, thread colours and other agreed specifications before production.',
  },
  {
    step: '04',
    title: 'Production & Order Coordination',
    description:
      'Once the project details are approved, we coordinate your bulk order and maintain clear communication throughout the agreed production process.',
  },
];

const NAHIDA_COLLECTION_ITEMS = [
  {
    number: '01',
    category: 'Accessories',
    title: 'Custom Embroidered Tote Bags',
    description:
      'Distinctive embroidered tote bags developed around your artwork, branding and customization requirements.',
    image: STUDIO_ASSETS.heroEmbroideredTote,
    alt: 'Custom embroidered natural canvas tote bag featuring refined needlework',
    to: '/products/tote-bags',
  },
  {
    number: '02',
    category: 'Home Textiles',
    title: 'Custom Embroidered Cushion Covers',
    description:
      'Personalized embroidered cushion covers designed around your creative direction and brand identity.',
    image: STUDIO_ASSETS.catCushionCover,
    alt: 'Tactile embroidered cushion cover designed for customized brand interiors',
    to: '/products/cushion-covers',
  },
  {
    number: '03',
    category: 'Apparel',
    title: 'Custom Embroidered T-Shirts',
    description:
      'Custom embroidered apparel tailored to your designs, branding and business requirements.',
    image: STUDIO_ASSETS.catEmbroideredTshirt,
    alt: 'Custom embroidered t-shirt prepared for bespoke brand apparel collections',
    to: '/products/t-shirts',
  },
  {
    number: '04',
    category: 'Outerwear',
    title: 'Custom Embroidered Hoodies',
    description:
      'Distinctive embroidered hoodies developed for customized apparel collections and brand projects.',
    image: STUDIO_ASSETS.catEmbroideredHoodie,
    alt: 'Custom embroidered hoodie created for tailored streetwear and apparel lines',
    to: '/products/hoodies',
  },
  {
    number: '05',
    category: 'Womenswear',
    title: 'Custom Embroidered Dresses',
    description:
      'Custom embroidery for dresses, bringing thoughtful detailing and individual design concepts together.',
    image: STUDIO_ASSETS.catEmbroideredDress,
    alt: 'Custom embroidered dress showcasing delicate bodice and sleeve needlework',
    to: '/products/dresses',
  },
  {
    number: '06',
    category: 'Small Goods',
    title: 'Custom Embroidered Pouches & Purses',
    description:
      'Personalized embroidered accessories created around your designs and customization preferences.',
    image: STUDIO_ASSETS.catPouchesPurses,
    alt: 'Custom embroidered pouches and purses styled in soft editorial light',
    to: '/products/pouches-purses',
  },
];

export function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const curatedShowcase = [
    GALLERY_ITEMS[0],
    GALLERY_ITEMS[2],
    GALLERY_ITEMS[4],
  ].filter(Boolean);

  const lightboxSlides: LightboxSlide[] = curatedShowcase.map((item) => ({
    id: item.id,
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.caption,
    category: item.category,
  }));

  return (
    <>
      <PageSEO
        title="Nahida Embroidery — Custom Embroidery. Crafted for Brands."
        description="International B2B custom embroidery and private-label manufacturing partner for bulk orders across tote bags, cushion covers, apparel, dresses, and accessories."
      />

      {/* SECTION 01 — SEAMLESS LUXURY HERO (Zero separator lines) */}
      <section className="bg-stone pt-8 pb-12 sm:py-14 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-14 lg:gap-y-10 items-center">
            {/* Primary Headline, Copy & CTAs */}
            <div className="lg:col-span-7 min-w-0">
              <p className="text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] sm:tracking-[0.22em] uppercase text-slate-ink mb-4 sm:mb-6">
                Bespoke Embroidery · Global B2B Partnerships
              </p>

              <h1 className="text-hero text-navy">
                The Art of Exceptional
                <br />
                Embroidery.
                <span className="mt-1.5 block whitespace-nowrap italic font-normal text-gold-deep text-[clamp(1.32rem,5.7vw,2.35rem)] sm:text-[clamp(2rem,4.6vw,3.15rem)] lg:text-[clamp(2.15rem,3.1vw,3.4rem)] leading-[1.12]">
                  Created Around Your Brand.
                </span>
              </h1>

              <p className="mt-5 sm:mt-7 text-[15.5px] sm:text-[16px] lg:text-[18px] leading-[1.72] text-charcoal/80 max-w-xl">
                We partner with brands worldwide to create distinctive embroidered products,
                combining original design concepts, bespoke customization and refined
                craftsmanship. From custom apparel to personalized accessories, every creation is
                tailored to your brand&apos;s identity and vision.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Button
                  component={Link}
                  to="/get-a-quote"
                  variant="contained"
                  color="primary"
                  size="large"
                >
                  Request a Bulk Quote
                </Button>
                <Button
                  component={Link}
                  to="/our-work"
                  variant="outlined"
                  color="primary"
                  size="large"
                  endIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Explore Our Work
                </Button>
              </div>
            </div>

            {/* Hero Showcase Image (immediately after CTAs on mobile/tablet, right column on desktop) */}
            <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex items-stretch min-w-0">
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] lg:min-h-[540px] rounded-2xl overflow-hidden shadow-[0_28px_64px_-18px_rgba(9,26,52,0.28)]">
                <EditorialImage
                  src={STUDIO_ASSETS.heroEmbroideredTote}
                  alt="Custom botanical embroidered canvas tote bag crafted for B2B brand collections"
                  className="w-full h-full"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32 bg-gradient-to-t from-navy-deep/85 via-navy/35 to-transparent flex items-end justify-between px-4 sm:px-6 pb-4 sm:pb-5"
                >
                  <span className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-stone-light/85 font-medium">
                    Atelier Signature Study
                  </span>
                  <span className="font-serif italic text-[15px] sm:text-[16px] text-gold-light">
                    Botanical Canvas
                  </span>
                </div>
              </div>
            </div>

            {/* Seamless Tonal Credential Cards */}
            <div className="lg:col-span-7 lg:row-start-2 grid grid-cols-1 min-[600px]:grid-cols-3 gap-3.5 sm:gap-4 min-w-0">
              <div className="rounded-xl bg-stone-light/90 px-4 sm:px-5 py-4 shadow-[0_8px_24px_-14px_rgba(9,26,52,0.12)]">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-slate-ink">
                  Order Model
                </p>
                <p className="mt-1 font-serif text-[19px] sm:text-[20px] font-normal text-navy">
                  Bespoke Bulk Production
                </p>
              </div>
              <div className="rounded-xl bg-stone-light/90 px-4 sm:px-5 py-4 shadow-[0_8px_24px_-14px_rgba(9,26,52,0.12)]">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-slate-ink">
                  Collaboration
                </p>
                <p className="mt-1 font-serif text-[19px] sm:text-[20px] font-normal text-navy">
                  Private &amp; White Label
                </p>
              </div>
              <div className="rounded-xl bg-stone-light/90 px-4 sm:px-5 py-4 shadow-[0_8px_24px_-14px_rgba(9,26,52,0.12)]">
                <p className="text-[10.5px] uppercase tracking-[0.18em] text-slate-ink">
                  Market Scope
                </p>
                <p className="mt-1 font-serif text-[19px] sm:text-[20px] font-normal text-navy">
                  India &amp; Global B2B
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — BRAND INTRODUCTION */}
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-5 min-w-0">
                <div className="rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.22)]">
                  <EditorialImage
                    src={STUDIO_ASSETS.craftCloseupEmbroidery}
                    alt="Close-up macro photograph of silk and cotton thread embroidery on natural linen"
                    className="aspect-[4/3]"
                  />
                </div>
                <p className="mt-3 text-[12.5px] italic font-serif text-slate-ink">
                  A closer look at the artistry, texture and details of embroidery.
                </p>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <SectionHeading
                  chapter="01"
                  label="Welcome to Nahida Embroidery"
                  title="Where Creativity"
                  accentTitle="Meets Craftsmanship."
                />
                <p className="mt-5 sm:mt-6 text-[15.5px] sm:text-[16px] lg:text-[17px] leading-[1.78] text-charcoal/80 max-w-xl">
                  We collaborate with brands and businesses to create distinctive embroidered products
                  shaped around their designs, specifications and identity. Whether you bring your
                  own artwork or seek an original design concept, our approach is centred on
                  thoughtful customization, refined detailing and products that reflect your
                  brand&apos;s vision.
                </p>
                <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-between gap-4 max-w-xl">
                  <span className="text-[13px] text-slate-ink">
                    Thoughtfully created for brands, boutiques &amp; wholesale partners.
                  </span>
                  <Button
                    component={Link}
                    to="/about"
                    variant="text"
                    color="primary"
                    endIcon={<ArrowRight className="w-4 h-4" />}
                    sx={{ px: 0, '&:hover': { backgroundColor: 'transparent', color: '#855A14' } }}
                  >
                    Discover Our Story
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — THE NAHIDA COLLECTION */}
      <section className="bg-[#E6DDD1] section-padding text-[#252321]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 lg:gap-8 mb-10 sm:mb-14 lg:mb-16">
              <div className="max-w-2xl min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#18263E] mb-3.5 tabular-nums">
                  <span className="font-serif italic font-normal text-[14px] tracking-[2px] text-[#B08A60] tabular-nums leading-none">
                    02
                  </span>
                  <span aria-hidden="true" className="text-[#B08A60]">
                    {' '}
                    ·{' '}
                  </span>
                  THE NAHIDA COLLECTION
                </p>
                <h2 className="font-serif font-normal text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.12] tracking-[-0.018em] text-[#18263E]">
                  A Curated Range of
                  <br />
                  <span className="italic font-normal text-[#986A28]">Custom Creations.</span>
                </h2>
                <p className="mt-4 sm:mt-5 font-sans text-[15px] sm:text-[16px] leading-[1.7] text-[#252321]/85 max-w-2xl">
                  Discover a considered range of embroidered accessories, apparel and textile
                  creations, thoughtfully developed for brands and businesses. Each product offers
                  a canvas for your own designs, distinctive branding and tailored customization.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto self-start lg:self-end shrink-0">
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#18263E] hover:bg-[#4A2638] text-[#F4F0E8] px-5 sm:px-6 py-3.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap shrink-0 transition-all duration-300 shadow-[0_6px_18px_-8px_rgba(24,38,62,0.35)]"
                >
                  <span>REQUEST A BULK QUOTE</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center rounded-md border border-[#18263E]/30 hover:border-[#4A2638] bg-[#F8F5EE]/50 hover:bg-[#F8F5EE] text-[#18263E] hover:text-[#4A2638] px-5 sm:px-6 py-3.5 text-[11.5px] font-semibold tracking-[0.15em] uppercase whitespace-nowrap shrink-0 transition-all duration-300"
                >
                  VIEW ALL PRODUCTS
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-10">
              {NAHIDA_COLLECTION_ITEMS.map((item) => (
                <article
                  key={item.number}
                  className="group bg-[#F8F5EE] border border-[#B08A60]/25 hover:border-[#B08A60]/65 rounded-xl flex flex-col overflow-hidden shadow-[0_10px_28px_-14px_rgba(24,38,62,0.12)] hover:shadow-[0_22px_46px_-18px_rgba(24,38,62,0.22)] hover:-translate-y-1 transition-all duration-300 ease-out"
                >
                  <Link
                    to={item.to}
                    aria-label={item.title}
                    className="relative block w-full aspect-[4/3] overflow-hidden bg-[#E6DDD1]"
                  >
                    <EditorialImage
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full"
                      hoverZoom
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18263E]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  </Link>

                  <div className="p-5 sm:p-7 lg:p-8 flex flex-col flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <p className="text-[10.5px] uppercase tracking-[0.22em] font-medium text-[#4A2638]">
                        {item.category}
                      </p>
                      <span className="font-serif italic font-normal text-[14px] tracking-[2px] text-[#B08A60] tabular-nums shrink-0 leading-none">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-[23px] sm:text-[25px] lg:text-[26px] font-normal text-[#18263E] leading-[1.2] mb-3">
                      <Link
                        to={item.to}
                        className="group-hover:text-[#986A28] transition-colors duration-300"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.68] text-[#252321]/82 mb-6 flex-1">
                      {item.description}
                    </p>

                    <div
                      className="h-px w-full bg-gradient-to-r from-[#B08A60]/35 via-[#E6DDD1] to-transparent mb-4"
                      aria-hidden="true"
                    />

                    <Link
                      to={item.to}
                      className="inline-flex items-center justify-between min-h-[40px] text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#18263E] group-hover:text-[#4A2638] transition-colors duration-300 whitespace-nowrap"
                    >
                      <span>EXPLORE DETAILS</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1.5 text-[#986A28]"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 04 — CUSTOM EMBROIDERY SERVICES (Floating Seamless Cards) */}
      <section className="bg-stone section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-16 items-start">
              <div className="lg:col-span-5 lg:sticky lg:top-28 min-w-0">
                <SectionHeading
                  chapter="03"
                  label="Our Expertise"
                  title="Your Design."
                  accentTitle="Our Craftsmanship."
                  description="We offer tailored embroidery solutions for fashion brands, boutiques and businesses — bringing together original design development, client-provided artwork and customized embroidery to create distinctive products that reflect each brand's identity."
                />
                <div className="mt-7 sm:mt-8 rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.22)]">
                  <EditorialImage
                    src={STUDIO_ASSETS.atelierManufacturingProcess}
                    alt="Serene custom embroidery studio with linen hoops and curated thread spools"
                    className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 sm:space-y-5 min-w-0">
                {SERVICES.map((service) => (
                  <Paper
                    key={service.number}
                    className="bg-stone-light rounded-2xl p-5 sm:p-7 lg:p-9 shadow-[0_12px_34px_-16px_rgba(9,26,52,0.12)] hover:shadow-[0_22px_48px_-16px_rgba(9,26,52,0.2)] transition-all duration-200 flex flex-col sm:flex-row gap-2.5 sm:gap-7 items-start"
                  >
                    <span className="font-serif italic text-[32px] sm:text-[36px] lg:text-[42px] font-normal text-gold-deep tabular-nums leading-none shrink-0 pt-0.5 sm:pt-1">
                      {service.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[24px] sm:text-[26px] lg:text-[31px] font-normal tracking-[-0.01em] text-navy">
                        {service.title}
                      </h3>
                      <p className="mt-2 sm:mt-2.5 text-[15px] lg:text-[16px] leading-[1.7] text-charcoal/78 max-w-xl">
                        {service.description}
                      </p>
                      <Button
                        component={Link}
                        to="/manufacturing"
                        variant="text"
                        color="primary"
                        endIcon={<ArrowRight className="w-3.5 h-3.5" />}
                        sx={{
                          mt: 1.5,
                          px: 0,
                          '&:hover': { backgroundColor: 'transparent', color: '#855A14' },
                        }}
                      >
                        Learn About Capability
                      </Button>
                    </div>
                  </Paper>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 05 — PRIVATE LABEL & WHITE LABEL */}
      <section className="bg-navy text-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-14 lg:gap-y-10 items-center">
              <div className="lg:col-span-7 min-w-0">
                <SectionHeading
                  chapter="04"
                  label="Built for Brands"
                  title="Your Brand. Your Design."
                  accentTitle="Our Craftsmanship."
                  description="We partner with brands and businesses to develop custom embroidered collections that reflect their unique identity. Through tailored design collaboration and flexible manufacturing solutions, we help bring distinctive product concepts to life under your brand."
                  light
                />
              </div>

              <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 min-w-0">
                <div className="rounded-2xl overflow-hidden shadow-[0_28px_64px_-18px_rgba(0,0,0,0.55)]">
                  <EditorialImage
                    src={STUDIO_ASSETS.privateLabelTextile}
                    alt="Embroidered private label textile swatches and thread spools on a studio table"
                    className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[3/4]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 lg:row-start-2 min-w-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <Paper
                    className="p-6 sm:p-7 rounded-2xl"
                    sx={{
                      backgroundColor: '#051022',
                      color: '#F2EFE9',
                      boxShadow: '0 20px 44px -18px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-medium mb-2">
                      01 · Brand-Specific
                    </p>
                    <h3 className="font-serif text-[23px] sm:text-[25px] font-normal text-stone-light">
                      Private Label Manufacturing
                    </h3>
                    <p className="mt-3 text-[14px] lg:text-[15px] leading-[1.68] text-stone-light/78">
                      Develop distinctive embroidered products around your brand&apos;s own
                      designs, creative direction and specific product requirements.
                    </p>
                  </Paper>

                  <Paper
                    className="p-6 sm:p-7 rounded-2xl"
                    sx={{
                      backgroundColor: '#051022',
                      color: '#F2EFE9',
                      boxShadow: '0 20px 44px -18px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-medium mb-2">
                      02 · Brand-Ready
                    </p>
                    <h3 className="font-serif text-[23px] sm:text-[25px] font-normal text-stone-light">
                      White Label Manufacturing
                    </h3>
                    <p className="mt-3 text-[14px] lg:text-[15px] leading-[1.68] text-stone-light/78">
                      Explore embroidered product solutions that businesses can offer under their
                      own brand identity, with customization options discussed according to project
                      requirements.
                    </p>
                  </Paper>
                </div>

                <div className="mt-7 sm:mt-9">
                  <Button
                    component={Link}
                    to="/manufacturing"
                    variant="contained"
                    color="secondary"
                    size="large"
                    className="w-full sm:w-auto"
                  >
                    Discuss Your Manufacturing Requirements
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 06 — WHY CHOOSE NAHIDA (Seamless Floating Cards) */}
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="05"
              label="The Nahida Standard"
              title="Crafted Around"
              accentTitle="Your Requirements."
              className="mb-9 sm:mb-12 lg:mb-14"
            />

            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <Paper
                  key={item.number}
                  className="bg-stone rounded-2xl p-6 sm:p-7 lg:p-8 flex flex-col shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)] hover:-translate-y-1 hover:shadow-[0_22px_48px_-16px_rgba(9,26,52,0.18)] transition-all duration-200"
                >
                  <span className="font-serif italic text-[30px] sm:text-[32px] font-normal text-gold-deep tabular-nums leading-none">
                    {item.number}
                  </span>
                  <h3 className="mt-4 sm:mt-5 font-serif text-[22px] sm:text-[23px] font-normal text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-charcoal/78">
                    {item.description}
                  </p>
                </Paper>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 07 — CURATED ATELIER ARCHIVE PREVIEW */}
      <section className="bg-stone section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9 sm:mb-12 lg:mb-14">
              <SectionHeading
                chapter="06"
                label="Selected Creations"
                title="A Closer Look"
                accentTitle="at Our Craft."
                description="Explore a selection of our embroidered creations, showcasing distinctive designs, thoughtful detailing and the versatility of custom embroidery across different products."
              />
              <Button
                component={Link}
                to="/our-work"
                variant="outlined"
                color="primary"
                endIcon={<ArrowRight className="w-4 h-4" />}
                className="self-start md:self-auto shrink-0 w-full sm:w-auto"
              >
                View All Our Work
              </Button>
            </div>

            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-9 items-start">
              {curatedShowcase.map((item, idx) => (
                <Card
                  key={item.id}
                  component="figure"
                  className="group overflow-hidden"
                  sx={{
                    '&:hover': {
                      boxShadow: '0 24px 50px -18px rgba(9, 26, 52, 0.24)',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative block w-full overflow-hidden bg-stone-deep"
                  >
                    <EditorialImage
                      src={item.src}
                      alt={item.alt}
                      className="aspect-[4/3] lg:aspect-[4/5]"
                      hoverZoom
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-85 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4 sm:p-5"
                    >
                      <span className="text-[11px] tracking-[0.16em] uppercase text-gold-light font-semibold">
                        Inspect Reference
                      </span>
                      <span className="w-8 h-8 bg-stone-light text-navy rounded-md inline-flex items-center justify-center">
                        <Expand className="w-4 h-4" />
                      </span>
                    </div>
                  </CardActionArea>

                  <CardContent component="figcaption" className="p-5 sm:p-6 !pb-6">
                    <div className="flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-ink">
                      <span>Fig. 0{idx + 1} · {item.category}</span>
                      <span>Visual Reference</span>
                    </div>
                    <p className="mt-1.5 font-serif text-[21px] sm:text-[22px] font-normal text-navy">
                      {item.title}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 08 — HOW IT WORKS (Seamless Floating Process Cards) */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="07"
              label="Collaboration Process"
              title="From Your Idea"
              accentTitle="to Custom Creation."
              className="mb-9 sm:mb-12 lg:mb-14"
            />

            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
              {WORKFLOW_STEPS.map((item) => (
                <Paper
                  key={item.step}
                  className="bg-stone-light rounded-2xl p-6 sm:p-7 flex flex-col shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)]"
                >
                  <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-gold-deep tabular-nums">
                    Step {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-[22px] sm:text-[24px] font-normal text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] lg:text-[15px] leading-[1.68] text-charcoal/78">
                    {item.description}
                  </p>
                </Paper>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 09 — GLOBAL BUSINESS REACH */}
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 min-w-0">
                <SectionHeading
                  chapter="08"
                  label="Global B2B Reach"
                  title="Working With Brands,"
                  accentTitle="Wherever They Are."
                  description="Supporting business inquiries from across India and international markets."
                />
                <p className="mt-5 text-[15px] lg:text-[16px] leading-[1.75] text-charcoal/78 max-w-xl">
                  We welcome collaborations with businesses across India and international markets,
                  offering tailored embroidery solutions for brands with distinct creative and
                  product requirements.
                </p>
                <p className="mt-4 text-[15px] lg:text-[16px] leading-[1.75] text-charcoal/78 max-w-xl">
                  From independent fashion labels to established retail businesses and wholesale
                  buyers, we provide a dedicated inquiry process for discussing custom designs and
                  bulk manufacturing projects.
                </p>
                <div className="mt-8">
                  <Button
                    component={Link}
                    to="/contact"
                    variant="contained"
                    color="primary"
                    size="large"
                    endIcon={<ArrowRight className="w-4 h-4" />}
                    className="w-full sm:w-auto"
                  >
                    Start a Global Inquiry
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 min-w-0">
                <Paper
                  className="p-6 sm:p-8 lg:p-10 rounded-2xl"
                  sx={{
                    backgroundColor: '#091A34',
                    color: '#F2EFE9',
                    boxShadow: '0 24px 56px -18px rgba(5, 16, 34, 0.38)',
                  }}
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold font-semibold mb-5 sm:mb-6">
                    Who We Collaborate With
                  </p>
                  <div className="space-y-3">
                    {[
                      'International Fashion Brands',
                      'Independent Clothing Labels & Boutiques',
                      'Retail & Lifestyle Businesses',
                      'Corporate & Hospitality Gifting Programs',
                      'Wholesale Buyers Across India & Worldwide',
                    ].map((partner, idx) => (
                      <div
                        key={partner}
                        className="rounded-xl bg-navy-deep/70 px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-[15px] text-stone-light"
                      >
                        <span className="font-serif text-[17.5px] sm:text-[20px] font-normal">
                          {partner}
                        </span>
                        <span className="font-serif italic text-[14px] text-gold tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </Paper>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 10 — BRAND COMMITMENT STATEMENT */}
      <section className="relative overflow-hidden section-padding mb-12 sm:mb-20 lg:mb-24 bg-[linear-gradient(135deg,#C48B2D_0%,#D29A3A_28%,#ECC574_50%,#D29A3A_72%,#BF8629_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,248,224,0.45)_0%,rgba(255,248,224,0.08)_48%,rgba(9,26,52,0.08)_100%)]"
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <NahidaMark
              variant="light"
              size={64}
              className="mx-auto mb-6 shadow-[0_14px_34px_-12px_rgba(9,26,52,0.32)]"
            />
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#051022] font-semibold mb-5 sm:mb-6">
              Our Commitment to Partners
            </p>
            <blockquote className="font-serif italic text-[24px] sm:text-[34px] lg:text-[42px] leading-[1.28] text-[#091A34] font-normal">
              “Every stitch is approached as an extension of your brand identity—crafted with
              intention, clarity, and respect for your creative vision.”
            </blockquote>
            <p className="mt-6 sm:mt-7 text-[11.5px] sm:text-[12px] tracking-[0.18em] uppercase text-[#091A34]/85 font-medium">
              Nahida Embroidery · Custom B2B Manufacturing
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection />

      <LightboxModal
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
