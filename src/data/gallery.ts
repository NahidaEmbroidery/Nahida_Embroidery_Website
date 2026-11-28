import { STUDIO_ASSETS } from './assets';

export type GalleryCategory =
  | 'All Work'
  | 'Tote Bags'
  | 'Cushion Covers'
  | 'Dresses'
  | 'T-Shirts & Hoodies'
  | 'Pouches & Accessories';

export const GALLERY_FILTERS: GalleryCategory[] = [
  'All Work',
  'Tote Bags',
  'Cushion Covers',
  'Dresses',
  'T-Shirts & Hoodies',
  'Pouches & Accessories',
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All Work'>;
  aspect?: 'portrait' | 'landscape';
  isVisualReference?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-tote-botanical',
    src: STUDIO_ASSETS.heroEmbroideredTote,
    alt: 'Custom embroidered heavy canvas tote bag featuring fine botanical needlework',
    title: 'Botanical Canvas Tote Study',
    caption:
      'Layered satin and chain-stitch motif developed on raw natural woven canvas for boutique accessory lines.',
    category: 'Tote Bags',
    aspect: 'portrait',
    isVisualReference: true,
  },
  {
    id: 'gal-craft-macro',
    src: STUDIO_ASSETS.craftCloseupEmbroidery,
    alt: 'Close-up macro photograph of artisanal gold and navy embroidery stitches on natural fabric',
    title: 'Precision Thread Density',
    caption:
      'Macro stitch alignment study highlighting clean edge finish, metallic accent thread, and fabric tension control.',
    category: 'Pouches & Accessories',
    aspect: 'landscape',
    isVisualReference: true,
  },
  {
    id: 'gal-cushion-editorial',
    src: STUDIO_ASSETS.catCushionCover,
    alt: 'Custom embroidered luxury cushion cover on textured stone surface',
    title: 'Bespoke Cushion Needlework',
    caption:
      'Architectural border and tonal geometric embroidery tailored for home textile collections and hospitality interiors.',
    category: 'Cushion Covers',
    aspect: 'landscape',
    isVisualReference: true,
  },
  {
    id: 'gal-dress-bodice',
    src: STUDIO_ASSETS.catEmbroideredDress,
    alt: 'Embroidered womenswear dress detailing refined collar and sleeve motifs',
    title: 'Boutique Dress Embroidery',
    caption:
      'Delicate bodice and sleeve placement mapped cleanly to garment patterns prior to private-label assembly.',
    category: 'Dresses',
    aspect: 'portrait',
    isVisualReference: true,
  },
  {
    id: 'gal-hoodie-streetwear',
    src: STUDIO_ASSETS.catEmbroideredHoodie,
    alt: 'Heavyweight hoodie customized with structured brand crest embroidery',
    title: 'Structured Hoodie Crest',
    caption:
      'High-definition emblem embroidery stabilized for heavyweight brushed fleece and contemporary apparel labels.',
    category: 'T-Shirts & Hoodies',
    aspect: 'landscape',
    isVisualReference: true,
  },
  {
    id: 'gal-tshirt-monogram',
    src: STUDIO_ASSETS.catEmbroideredTshirt,
    alt: 'Custom embroidered cotton jersey t-shirt featuring tonal chest logo',
    title: 'Minimalist Jersey Monogram',
    caption:
      'Low-pucker fine jersey embroidery suited for minimalist fashion labels and curated brand merchandise.',
    category: 'T-Shirts & Hoodies',
    aspect: 'landscape',
    isVisualReference: true,
  },
  {
    id: 'gal-pouches-purses',
    src: STUDIO_ASSETS.catPouchesPurses,
    alt: 'Custom embroidered cosmetic pouches and small fabric purses arranged cleanly',
    title: 'Embroidered Pouches & Small Goods',
    caption:
      'Coordinated zipper pouch and clutch embroidery designed for retail gift lines and capsule collections.',
    category: 'Pouches & Accessories',
    aspect: 'landscape',
    isVisualReference: true,
  },
  {
    id: 'gal-private-label-swatch',
    src: STUDIO_ASSETS.privateLabelTextile,
    alt: 'Embroidery thread spools paired with woven textile swatches for B2B sampling',
    title: 'Thread & Swatch Calibration',
    caption:
      'Colorfast thread pairing and private-label strike-off preparation reviewed before bulk manufacturing.',
    category: 'Cushion Covers',
    aspect: 'landscape',
    isVisualReference: true,
  },
  {
    id: 'gal-atelier-production',
    src: STUDIO_ASSETS.atelierManufacturingProcess,
    alt: 'Embroidery studio workbench inspecting finished embroidered fabric panels',
    title: 'Multi-Head Production Inspection',
    caption:
      'In-process placement verification ensuring repeatable stitch consistency across bulk B2B orders.',
    category: 'Tote Bags',
    aspect: 'landscape',
    isVisualReference: true,
  },
];
