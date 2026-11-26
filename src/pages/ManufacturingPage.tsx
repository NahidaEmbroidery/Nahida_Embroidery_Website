import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import { PageSEO } from '../components/PageSEO';
import { STUDIO_ASSETS } from '../data/assets';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EditorialImage } from '../components/EditorialImage';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';

const AUDIENCE_SEGMENTS = [
  {
    title: 'Fashion Brands',
    description:
      'Seasonal embroidered capsule pieces and signature hero items developed around your brand direction.',
  },
  {
    title: 'Clothing Businesses',
    description:
      'Consistent bulk embroidery execution across t-shirts, hoodies, and dresses for growing apparel labels.',
  },
  {
    title: 'Boutiques',
    description:
      'Distinctive embroidered accessories, cushion covers, and womenswear lines curated for boutique retail.',
  },
  {
    title: 'Retail Businesses',
    description:
      'Private-label and white-label embroidered product assortments built for physical and online retail shelves.',
  },
  {
    title: 'Wholesale Buyers',
    description:
      'Structured B2B inquiry coordination supporting regional and international wholesale distribution.',
  },
];

const MANUFACTURING_PROCESS = [
  {
    step: '01',
    title: 'Share Business Requirements',
    description:
      'Submit your target product category, estimated bulk order volume, destination market, and brand context.',
  },
  {
    step: '02',
    title: 'Discuss Design and Product Details',
    description:
      'Review client-supplied artwork or explore custom embroidery concepts tailored to your brand aesthetic.',
  },
  {
    step: '03',
    title: 'Review Specifications',
    description:
      'Confirm visual placement, embroidery proportions, colorways, and private-label or white-label details.',
  },
  {
    step: '04',
    title: 'Discuss Bulk Order Requirements',
    description:
      'Align on bulk production coordination and clear communication milestones with our inquiry team.',
  },
];

export function ManufacturingPage() {
  return (
    <>
      <PageSEO
        title="B2B Manufacturing Solutions | Nahida Embroidery"
        description="Explore custom embroidery, private label, and white label bulk manufacturing solutions for international fashion brands, boutiques, and wholesale buyers."
      />

      {/* Hero */}
      <section className="bg-stone pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Manufacturing' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-y-0 lg:gap-x-12 items-center">
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-slate-ink mb-4 sm:mb-5">
                Manufacturing Solutions
              </p>
              <h1 className="text-page-heading text-navy">
                Manufacturing Solutions{' '}
                <span className="italic font-normal text-gold-deep">Designed Around Your Brand.</span>
              </h1>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2">
              <div className="rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.24)]">
                <EditorialImage
                  src={STUDIO_ASSETS.privateLabelTextile}
                  alt="Private label embroidery swatches and thread spools prepared for B2B review"
                  className="aspect-[16/10] sm:aspect-[4/3]"
                  loading="eager"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
              <p className="lg:mt-5 text-[15.5px] sm:text-[16px] lg:text-[17px] leading-[1.72] text-charcoal/78 max-w-xl">
                Explore custom embroidery, private label and white label manufacturing opportunities
                for your business.
              </p>
              <div className="mt-6 sm:mt-8">
                <Button
                  component={Link}
                  to="/get-a-quote"
                  variant="contained"
                  color="primary"
                  size="large"
                  className="w-full sm:w-auto"
                >
                  Get a Manufacturing Quote
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 01 — CUSTOM EMBROIDERY */}
      <section className="bg-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <SectionHeading
                  chapter="01"
                  label="Service Pillar"
                  title="Custom Embroidery"
                  accentTitle="Manufacturing."
                />
                <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.75] text-charcoal/80">
                  We partner with B2B clients exclusively on bulk custom embroidery orders. Rather
                  than offering standardized off-the-shelf goods, every project is initiated around
                  your specific design requirements—whether translating client-provided brand marks
                  or developing original embroidery concepts across bags, apparel, dresses, cushion
                  covers, and pouches.
                </p>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.22)]">
                  <EditorialImage
                    src={STUDIO_ASSETS.craftCloseupEmbroidery}
                    alt="Macro custom embroidery detail on raw woven textile"
                    className="aspect-[16/10] sm:aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 02 & 03 — PRIVATE LABEL & WHITE LABEL */}
      <section className="bg-navy text-stone-light section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
              <Paper
                className="rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
                sx={{
                  backgroundColor: '#051022',
                  color: '#F2EFE9',
                  boxShadow: '0 22px 50px -18px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-3">
                    <span className="font-serif italic text-[14px] font-normal mr-1.5">02</span>
                    · Brand-Specific Inquiries
                  </p>
                  <h2 className="font-serif text-[28px] sm:text-[34px] font-normal text-stone-light leading-tight">
                    Private Label <span className="italic text-gold">Manufacturing</span>
                  </h2>
                  <p className="mt-4 text-[15px] lg:text-[16px] leading-[1.75] text-stone-light/82">
                    Designed for brands seeking custom embroidered products shaped directly around
                    their proprietary artwork, motif placements, and aesthetic identity. Share your
                    design references and product specifications to initiate a tailored bulk
                    discussion.
                  </p>
                </div>
                <div className="mt-7 sm:mt-8">
                  <Button
                    component={Link}
                    to="/get-a-quote"
                    variant="contained"
                    color="secondary"
                    size="small"
                    className="w-full sm:w-auto"
                  >
                    Inquire About Private Label
                  </Button>
                </div>
              </Paper>

              <Paper
                className="rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
                sx={{
                  backgroundColor: '#051022',
                  color: '#F2EFE9',
                  boxShadow: '0 22px 50px -18px rgba(0, 0, 0, 0.5)',
                }}
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold mb-3">
                    <span className="font-serif italic text-[14px] font-normal mr-1.5">03</span>
                    · Brand-Identity Ready
                  </p>
                  <h2 className="font-serif text-[28px] sm:text-[34px] font-normal text-stone-light leading-tight">
                    White Label <span className="italic text-gold">Manufacturing</span>
                  </h2>
                  <p className="mt-4 text-[15px] lg:text-[16px] leading-[1.75] text-stone-light/82">
                    Built for businesses looking to introduce finely embroidered products under
                    their own brand identity. Collaborate with our team to select product categories
                    and customize embroidery details aligned with your retail or wholesale positioning.
                  </p>
                </div>
                <div className="mt-7 sm:mt-8">
                  <Button
                    component={Link}
                    to="/get-a-quote"
                    variant="contained"
                    color="secondary"
                    size="small"
                    className="w-full sm:w-auto"
                  >
                    Inquire About White Label
                  </Button>
                </div>
              </Paper>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 04 — WHO WE WORK WITH */}
      <section className="bg-stone section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="04"
              label="B2B Partnerships"
              title="Who We"
              accentTitle="Work With."
              description="Supporting business inquiries across India and international markets."
              className="mb-8 sm:mb-10 lg:mb-12"
            />
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
              {AUDIENCE_SEGMENTS.map((segment) => (
                <Paper
                  key={segment.title}
                  className="bg-stone-light rounded-2xl p-5 sm:p-6 shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)]"
                >
                  <h3 className="font-serif text-[22px] sm:text-[23px] font-normal text-navy leading-snug">
                    {segment.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-charcoal/78">
                    {segment.description}
                  </p>
                </Paper>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 05 — OUR PROCESS */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <SectionHeading
              chapter="05"
              label="Workflow"
              title="Our"
              accentTitle="Process."
              className="mb-8 sm:mb-10 lg:mb-12"
            />
            <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {MANUFACTURING_PROCESS.map((item) => (
                <Paper
                  key={item.step}
                  className="bg-stone-light rounded-2xl p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)]"
                >
                  <span className="font-serif italic text-[28px] font-normal text-gold-deep tabular-nums leading-none">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-[22px] sm:text-[23px] font-normal text-navy leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-charcoal/78">
                    {item.description}
                  </p>
                </Paper>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        heading="Let's Discuss Your"
        accentHeading="Manufacturing Project."
        description="Share your custom embroidery requirements, target quantities, and design direction with our team."
        primaryLabel="Get a Manufacturing Quote"
        primaryTo="/get-a-quote"
      />
    </>
  );
}
