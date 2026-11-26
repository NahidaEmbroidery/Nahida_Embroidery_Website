import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Paper from '@mui/material/Paper';
import { ArrowRight, ChevronDown, Download, Expand } from 'lucide-react';
import { getProductBySlug, PRODUCT_CATEGORIES } from '../data/products';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';
import { PageSEO } from '../components/PageSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionHeading } from '../components/SectionHeading';
import { ProductGrid } from '../components/ProductGrid';
import { CTASection } from '../components/CTASection';
import { LightboxModal, type LightboxSlide } from '../components/LightboxModal';
import { Reveal } from '../components/Reveal';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!product) {
    return (
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <PageSEO
            title="Product Category Not Found | Nahida Embroidery"
            description="Browse our customizable bulk embroidered product categories."
          />
          <h1 className="text-page-heading text-navy">Product Category Not Found</h1>
          <p className="mt-4 text-[16px] text-charcoal/78 max-w-md mx-auto">
            The requested product category could not be located. Explore our full custom embroidery
            catalogue below.
          </p>
          <div className="mt-8">
            <Button component={Link} to="/products" variant="contained" color="primary">
              Browse All Products
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const relatedProducts = PRODUCT_CATEGORIES.filter((item) => item.slug !== product.slug).slice(0, 3);
  const quotePath = `/get-a-quote?category=${encodeURIComponent(product.shortName)}`;

  const slides: LightboxSlide[] = product.galleryImages.map((img, i) => ({
    id: `${product.slug}-${i}`,
    src: img.src,
    alt: img.alt,
    title: product.name,
    caption: img.caption,
    category: product.shortName,
  }));

  return (
    <>
      <PageSEO
        title={`${product.name} | Nahida Embroidery`}
        description={product.heroDescription}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: product.name,
          provider: {
            '@type': 'Organization',
            name: 'Nahida Embroidery',
          },
          serviceType: 'B2B Bulk Custom Embroidery Manufacturing',
          description: product.heroDescription,
        }}
      />

      {/* SECTION 01 — PRODUCT HERO */}
      <section className="bg-stone pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: product.shortName },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-y-0 lg:gap-x-12 items-center">
            {/* Title Block */}
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-slate-ink mb-4 sm:mb-5">
                {product.categoryLabel} · Bulk Custom Orders Only
              </p>
              <h1 className="text-page-heading text-navy">{product.name}</h1>
            </div>

            {/* Product Hero Image: placed immediately after heading on mobile, right side on desktop */}
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.24)]">
                <EditorialImage
                  src={product.image}
                  alt={product.imageAlt}
                  objectPosition={product.slug === 'dresses' ? 'top' : 'center'}
                  className="aspect-[4/3]"
                  loading="eager"
                />
              </div>
            </div>

            {/* Description & CTAs */}
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
              <p className="lg:mt-5 text-[15.5px] sm:text-[16px] lg:text-[17px] leading-[1.72] text-charcoal/78 max-w-xl">
                {product.heroDescription}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                <Button component={Link} to={quotePath} variant="contained" color="primary" size="large">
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
                  View Portfolio
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — PRODUCT OVERVIEW & CATALOG SPECIFICATIONS */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <SectionHeading
                  chapter="01"
                  label="Product Overview & Specifications"
                  title={`Tailored ${product.shortName}`}
                  accentTitle="for Brand Collections."
                />
                <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-charcoal/80">
                  {product.overviewParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p className="pt-2 text-[14px] text-slate-ink">
                    Note: We accept bulk custom B2B orders only and do not sell ready-made retail
                    inventory. Final material, dimensions, and quotation are confirmed upon design
                    and quantity review.
                  </p>
                </div>
                <div className="mt-7">
                  <Button
                    component="a"
                    href={DEFAULT_SITE_CONFIG.catalogPdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    variant="outlined"
                    color="primary"
                    startIcon={<Download className="w-4 h-4" />}
                    className="w-full sm:w-auto"
                  >
                    Download B2B Catalog (PDF)
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <Paper className="bg-stone-light rounded-2xl p-5 sm:p-8 shadow-[0_16px_42px_-18px_rgba(9,26,52,0.14)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-5">
                    <h2 className="font-serif text-[23px] sm:text-[26px] font-normal text-navy">
                      Product Details &amp; <span className="italic text-gold-deep">Specifications</span>
                    </h2>
                    <span className="text-[10.5px] uppercase tracking-[0.18em] text-slate-ink font-semibold shrink-0">
                      B2B Custom Order
                    </span>
                  </div>
                  <dl className="space-y-2.5">
                    {product.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-lg bg-stone/70 px-3.5 sm:px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                      >
                        <dt className="sm:col-span-4 text-[11px] uppercase tracking-[0.14em] font-semibold text-gold-deep">
                          {spec.label}
                        </dt>
                        <dd className="sm:col-span-8 text-[14.5px] sm:text-[15px] leading-[1.6] text-charcoal/85 min-w-0 break-words">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Paper>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — PRODUCT GALLERY */}
      <section className="bg-stone section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="02"
              label="Visual Gallery"
              title="Embroidery Perspectives &"
              accentTitle="Reference Studies."
              className="mb-10 lg:mb-12"
            />
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {product.galleryImages.map((img, idx) => (
                <Card
                  key={idx}
                  component="figure"
                  className="group overflow-hidden flex flex-col"
                  sx={{
                    '&:hover': {
                      boxShadow: '0 22px 48px -18px rgba(9, 26, 52, 0.22)',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  <CardActionArea
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${img.caption}`}
                    className="relative block w-full text-left"
                  >
                    <EditorialImage
                      src={img.src}
                      alt={img.alt}
                      objectPosition={product.slug === 'dresses' ? 'top' : 'center'}
                      className="aspect-[4/3]"
                      hoverZoom
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 w-8 h-8 rounded-md bg-stone-light/95 text-navy inline-flex items-center justify-center opacity-85 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </CardActionArea>
                  <CardContent
                    component="figcaption"
                    className="!p-4 sm:!p-5 text-[13.5px] text-charcoal/78"
                  >
                    {img.caption}
                  </CardContent>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 04 — CUSTOMIZATION OPTIONS */}
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="03"
              label="Customization Possibilities"
              title="How We Customize"
              accentTitle="Around Your Brand."
              className="mb-8 sm:mb-10 lg:mb-12"
            />
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
              {product.customizationOptions.map((option, idx) => (
                <Paper
                  key={option.title}
                  className="bg-stone rounded-2xl p-5 sm:p-7 shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)]"
                >
                  <span className="font-serif italic text-[26px] sm:text-[28px] font-normal text-gold-deep tabular-nums leading-none">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2.5 font-serif text-[22px] sm:text-[24px] font-normal text-navy">
                    {option.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-[1.68] text-charcoal/78">
                    {option.description}
                  </p>
                </Paper>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 05 — DESIGN COLLABORATION ACCORDIONS */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="04"
              label="Design Collaboration"
              title="Bring Your Artwork or"
              accentTitle="Build From Concept."
              className="mb-10"
            />
            <div className="max-w-4xl">
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ChevronDown className="w-4 h-4 text-navy" />}>
                  <div className="flex items-center gap-3 sm:gap-4 py-1 min-w-0">
                    <span className="font-serif italic text-[18px] sm:text-[20px] text-gold-deep tabular-nums shrink-0">
                      01
                    </span>
                    <span className="font-serif text-[19px] sm:text-[22px] text-navy">
                      Client-Provided Designs
                    </span>
                  </div>
                </AccordionSummary>
                <AccordionDetails className="text-[14.5px] sm:text-[15px] leading-[1.7] text-charcoal/80 pt-0 pb-6">
                  {product.designApproach.clientArtworkNote}
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ChevronDown className="w-4 h-4 text-navy" />}>
                  <div className="flex items-center gap-3 sm:gap-4 py-1 min-w-0">
                    <span className="font-serif italic text-[18px] sm:text-[20px] text-gold-deep tabular-nums shrink-0">
                      02
                    </span>
                    <span className="font-serif text-[19px] sm:text-[22px] text-navy">
                      Custom Design Discussion
                    </span>
                  </div>
                </AccordionSummary>
                <AccordionDetails className="text-[14.5px] sm:text-[15px] leading-[1.7] text-charcoal/80 pt-0 pb-6">
                  {product.designApproach.customConceptNote}
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ChevronDown className="w-4 h-4 text-navy" />}>
                  <div className="flex items-center gap-3 sm:gap-4 py-1 min-w-0">
                    <span className="font-serif italic text-[18px] sm:text-[20px] text-gold-deep tabular-nums shrink-0">
                      03
                    </span>
                    <span className="font-serif text-[19px] sm:text-[22px] text-navy">
                      Private &amp; White Label
                    </span>
                  </div>
                </AccordionSummary>
                <AccordionDetails className="text-[14.5px] sm:text-[15px] leading-[1.7] text-charcoal/80 pt-0 pb-6">
                  {product.designApproach.privateLabelNote}
                </AccordionDetails>
              </Accordion>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 06 — RELATED PRODUCTS */}
      <section className="bg-stone section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="05"
              label="Explore Further"
              title="Other Customizable"
              accentTitle="Categories."
              className="mb-10 lg:mb-12"
            />
            <ProductGrid products={relatedProducts} />
          </Reveal>
        </div>
      </section>

      <CTASection
        heading="Create Your"
        accentHeading="Custom Order."
        description={`Ready to discuss a bulk ${product.shortName.toLowerCase()} inquiry for your brand? Share your specifications with our team.`}
        primaryLabel="Request a Bulk Quote"
        primaryTo={quotePath}
      />

      <LightboxModal
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
