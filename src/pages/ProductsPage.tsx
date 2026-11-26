import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { Download, Eye, ExternalLink, FileText, X } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { DEFAULT_SITE_CONFIG } from '../config/siteConfig';
import { STUDIO_ASSETS } from '../data/assets';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductGrid } from '../components/ProductGrid';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { NahidaMark } from '../components/NahidaLogo';
import { CatalogPdfViewer } from '../components/CatalogPdfViewer';

export function ProductsPage() {
  const [pdfDialogOpen, setPdfDialogOpen] = useState(false);

  return (
    <>
      <PageSEO
        title="Custom Embroidered Products Catalogue | Nahida Embroidery"
        description="Explore customizable bulk embroidered tote bags, shoulder bags, pouches, cushion covers, t-shirts, hoodies, dresses, garment panels, and dupattas for B2B brands and wholesale buyers."
      />

      {/* Hero */}
      <section className="bg-stone pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-slate-ink mb-4 sm:mb-5">
                Our Products · Complete B2B Catalog
              </p>
              <h1 className="text-page-heading text-navy">
                Custom Creations for{' '}
                <span className="italic font-normal text-gold-deep">Every Vision.</span>
              </h1>
              <p className="mt-4 sm:mt-5 text-[15.5px] sm:text-[16px] lg:text-[17px] leading-[1.72] text-charcoal/78 max-w-2xl">
                Explore our customizable embroidered products designed for brands, businesses and
                creative projects. Every category is produced exclusively for bulk custom orders—no
                ready-made stock, with quotations prepared based on your design, material, and
                order quantity.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
              <Button
                component="a"
                href={DEFAULT_SITE_CONFIG.catalogPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                download
                variant="contained"
                color="primary"
                startIcon={<Download className="w-4 h-4 text-gold" />}
                className="w-full sm:w-auto lg:w-auto"
              >
                Download Catalog PDF
              </Button>
              <Button
                type="button"
                variant="outlined"
                color="primary"
                onClick={() => setPdfDialogOpen(true)}
                startIcon={<Eye className="w-4 h-4" />}
                className="w-full sm:w-auto lg:w-auto"
              >
                Preview Catalog PDF
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Nine-Category Catalog Grid */}
      <section className="bg-stone-deep section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <ProductGrid ctaLabel="View Full Specifications" />
        </div>
      </section>

      {/* Customization Introduction */}
      <section className="bg-stone section-padding">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              <div className="order-2 lg:order-1 lg:col-span-6">
                <SectionHeading
                  chapter="01"
                  label="Tailored For B2B"
                  title="Built Around Your Designs,"
                  accentTitle="Not Off-the-Shelf Stock."
                />
                <div className="mt-5 space-y-4 text-[15px] lg:text-[16px] leading-[1.75] text-charcoal/80">
                  <p>
                    Every category in our catalogue serves as a starting point for bespoke brand
                    collaboration. Whether you supply finished logos and motif files or ask us to
                    develop original embroidery artwork, our process adapts to your creative brief.
                  </p>
                  <p>
                    Both Private Label and White Label pathways are available across our product
                    categories, enabling fashion houses, boutiques, corporate buyers, and
                    wholesalers to present cohesive embroidered collections under their own brand.
                  </p>
                </div>
                <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
                  <Button component={Link} to="/get-a-quote" variant="contained" color="primary">
                    Request a Bulk Quote
                  </Button>
                  <Button component={Link} to="/manufacturing" variant="outlined" color="primary">
                    Manufacturing Solutions
                  </Button>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-[0_24px_56px_-18px_rgba(9,26,52,0.22)]">
                  <EditorialImage
                    src={STUDIO_ASSETS.privateLabelTextile}
                    alt="Embroidered textile swatch sampling for B2B product customization"
                    className="aspect-[16/10] sm:aspect-[4/3]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Material UI Catalog PDF Viewer Dialog */}
      <Dialog
        open={pdfDialogOpen}
        onClose={() => setPdfDialogOpen(false)}
        maxWidth="lg"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: '#F2EFE9',
            },
          },
        }}
      >
        <DialogTitle className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 !px-4 sm:!px-6 !py-3.5 sm:!py-4">
          <div className="flex items-start sm:items-center justify-between gap-3 min-w-0">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <NahidaMark size={28} className="shrink-0" />
              <FileText className="w-4 h-4 text-navy shrink-0 hidden sm:block" />
              <span className="font-serif text-[18px] sm:text-[22px] text-navy leading-snug">
                Nahida Embroidery — Official B2B Product Catalog
              </span>
            </div>
            <IconButton
              aria-label="Close catalog preview"
              onClick={() => setPdfDialogOpen(false)}
              sx={{ color: '#091A34' }}
              className="sm:!hidden shrink-0 -mr-1.5 -mt-1"
            >
              <X className="w-5 h-5" />
            </IconButton>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <Button
              component="a"
              href={DEFAULT_SITE_CONFIG.catalogPdfPath}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              color="primary"
              size="small"
              endIcon={<ExternalLink className="w-3.5 h-3.5" />}
            >
              Open in New Tab
            </Button>
            <IconButton
              aria-label="Close catalog preview"
              onClick={() => setPdfDialogOpen(false)}
              sx={{ color: '#091A34' }}
              className="!hidden sm:!inline-flex"
            >
              <X className="w-5 h-5" />
            </IconButton>
          </div>
        </DialogTitle>
        <DialogContent className="!p-3 sm:!p-6 bg-stone">
          <CatalogPdfViewer
            url={DEFAULT_SITE_CONFIG.catalogPdfPath}
            title="Nahida Embroidery B2B Product Catalog PDF"
          />
        </DialogContent>
      </Dialog>

      <CTASection
        heading="Looking for a"
        accentHeading="Custom Product?"
        description="Have a custom embroidered item or multi-category collection in mind? Share your requirements for a tailored bulk quote."
        primaryLabel="Request a Bulk Quote"
        primaryTo="/get-a-quote"
      />
    </>
  );
}
