import { useMemo, useState } from 'react';
import Paper from '@mui/material/Paper';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { GALLERY_FILTERS, GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';
import { PageSEO } from '../components/PageSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { GalleryGrid } from '../components/GalleryGrid';
import { CTASection } from '../components/CTASection';

export function OurWorkPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('All Work');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All Work') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <>
      <PageSEO
        title="Our Work & Portfolio | Nahida Embroidery"
        description="Explore visual references and embroidery craft studies across tote bags, cushion covers, dresses, apparel, and accessories."
      />

      {/* Hero */}
      <section className="bg-stone pt-8 pb-4 sm:pt-10 sm:pb-6 lg:pt-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Our Work' }]} />

          <div className="max-w-3xl pb-6 sm:pb-8">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-slate-ink mb-4 sm:mb-5">
              Our Portfolio
            </p>
            <h1 className="text-page-heading text-navy">
              Every Stitch <span className="italic font-normal text-gold-deep">Tells a Story.</span>
            </h1>
            <p className="mt-4 text-[15.5px] sm:text-[16px] lg:text-[17px] leading-[1.72] text-charcoal/78">
              Explore selected embroidery creations and customized product studies. Click any image
              to inspect embroidery placement and stitch texture in detail.
            </p>
            <p className="mt-3 text-[13px] text-slate-ink">
              Editorial Note: The frames below serve as studio visual references prepared for
              category exploration until original archived client photography is supplied.
            </p>
          </div>

          {/* Material UI Category Tabs */}
          <div className="max-w-full overflow-hidden">
            <Tabs
              value={activeFilter}
              onChange={(_, value: GalleryCategory) => setActiveFilter(value)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              aria-label="Filter portfolio by category"
              sx={{
                minHeight: 48,
                '& .MuiTabs-scrollButtons': { color: '#091A34' },
              }}
            >
              {GALLERY_FILTERS.map((category) => (
                <Tab key={category} value={category} label={category} />
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          {filteredItems.length > 0 ? (
            <GalleryGrid items={filteredItems} />
          ) : (
            <Paper className="bg-stone-light rounded-2xl p-10 text-center shadow-[0_12px_32px_-16px_rgba(9,26,52,0.12)]">
              <p className="text-[16px] text-charcoal/75">
                No portfolio items match this category filter yet.
              </p>
            </Paper>
          )}
        </div>
      </section>

      <CTASection
        heading="Inspired by a Direction"
        accentHeading="for Your Brand?"
        description="Share your custom artwork or ask our team to develop an original embroidered concept for your next bulk collection."
        primaryLabel="Request a Bulk Quote"
        primaryTo="/get-a-quote"
      />
    </>
  );
}
