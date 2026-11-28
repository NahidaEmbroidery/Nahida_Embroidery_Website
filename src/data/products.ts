import { STUDIO_ASSETS } from './assets';

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProductCustomizationOption {
  title: string;
  description: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  categoryLabel: string;
  shortDescription: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  overviewParagraphs: string[];
  specifications: ProductSpecification[];
  galleryImages: ProductGalleryImage[];
  customizationOptions: ProductCustomizationOption[];
  designApproach: {
    clientArtworkNote: string;
    customConceptNote: string;
    privateLabelNote: string;
  };
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'tote-bags',
    slug: 'tote-bags',
    name: 'Custom Embroidered Tote Bags',
    shortName: 'Tote Bags',
    categoryLabel: 'Accessories',
    shortDescription:
      'Heavy-gauge canvas and cotton carryalls customized with bespoke brand logos, botanical artwork, or monogram embroidery.',
    heroDescription:
      'Develop signature embroidered tote bags tailored to your brand identity, retail packaging, or seasonal accessory line—produced strictly for bulk B2B custom orders.',
    image: STUDIO_ASSETS.heroEmbroideredTote,
    imageAlt: 'Custom embroidered natural canvas tote bag featuring refined needlework',
    overviewParagraphs: [
      'Our custom embroidered tote bags combine structured carryall silhouettes with expressive multi-thread needlework suited for boutiques, lifestyle labels, cultural institutions, and corporate gifting programs.',
      'Each order is developed around your preferred fabric weight, gusset construction, strap proportions, and embroidery placement—whether translating clean brand crests or rich editorial motifs.',
    ],
    specifications: [
      { label: 'Fabrics', value: 'Cotton Canvas, Duck Canvas, Linen Blends (Custom GSM)' },
      { label: 'Placement', value: 'Front Center, Pocket Detail, Gusset or All-Over Panel' },
      { label: 'Branding', value: 'Custom Woven Labels, Hangtags & Branded Inner Pockets' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.heroEmbroideredTote,
        alt: 'Embroidered natural canvas tote bag studio view',
        caption: 'Front-panel floral and monogram needlework on unbleached canvas.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Close-up stitch texture on woven fabric',
        caption: 'Detailed satin and chain-stitch alignment over heavy cotton weave.',
      },
      {
        src: STUDIO_ASSETS.atelierManufacturingProcess,
        alt: 'Quality inspection of embroidered panels in workshop',
        caption: 'Batch placement check during bulk carryall production.',
      },
    ],
    customizationOptions: [
      {
        title: 'Custom Dimensions & Silhouette',
        description:
          'Configure tote height, width, bottom or full side gussets, inner zip pockets, and reinforced handle lengths.',
      },
      {
        title: 'Thread Palette & Texture',
        description:
          'Combine matte cotton, lustrous rayon, or metallic accent threads matched closely to your brand palette.',
      },
      {
        title: 'Private Label Finishing',
        description:
          'Incorporate woven neck/side seam brand labels, care tags, and custom interior branding.',
      },
      {
        title: 'Artwork Adaptation',
        description:
          'Digitize vector logos and complex illustrations with clean underlay stabilization for crisp canvas detail.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Share your AI, EPS, SVG, PDF, or high-resolution artwork files and target bag dimensions; our team maps stitch density and scale directly around your design.',
      customConceptNote:
        'Explore original botanical, geometric, or typographic embroidery concepts developed by our atelier around your seasonal collection moodboard.',
      privateLabelNote:
        'Available for both Private Label collections built from your proprietary blueprints and White Label solutions branded with your identity.',
    },
  },
  {
    id: 'shoulder-bags',
    slug: 'shoulder-bags',
    name: 'Custom Embroidered Shoulder Bags',
    shortName: 'Shoulder Bags',
    categoryLabel: 'Accessories',
    shortDescription:
      'Refined everyday shoulder bags crafted in natural woven textiles with custom embroidered fronts, straps, and hardware finishes.',
    heroDescription:
      'Structured and relaxed embroidered shoulder bags built for fashion boutiques and lifestyle collections seeking distinctive textured silhouettes.',
    image: STUDIO_ASSETS.privateLabelTextile,
    imageAlt: 'Embroidered textile panel and thread palette for custom shoulder bags',
    overviewParagraphs: [
      'Designed for effortless daily wear, our custom embroidered shoulder bags pair tactile cotton, canvas, or linen exteriors with reinforced interiors and tailored strap drops.',
      'We collaborate closely on pocket layouts, closure styles, and balanced embroidery compositions across panels and flaps.',
    ],
    specifications: [
      { label: 'Fabrics', value: 'Heavy Canvas, Slub Cotton, Structured Twill & Linen' },
      { label: 'Closures', value: 'Magnetic Snap, Concealed Zip or Flap Closure' },
      { label: 'Embroidery', value: 'Flap Motifs, Front Panels & Custom Embroidered Straps' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Textile swatching for shoulder bag exteriors',
        caption: 'Curated woven base textiles and embroidery thread pairings.',
      },
      {
        src: STUDIO_ASSETS.heroEmbroideredTote,
        alt: 'Structured bag embroidery detail',
        caption: 'Clean stitch framing scaled for structured accessory panels.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Macro embroidery finish detail',
        caption: 'High-density border stitching designed for abrasion resistance.',
      },
    ],
    customizationOptions: [
      {
        title: 'Flap & Panel Embroidery',
        description:
          'Position statement motifs across front flaps, piped borders, or coordinated webbing shoulder straps.',
      },
      {
        title: 'Lining & Compartments',
        description:
          'Specify cotton poplin linings, interior slip pockets, zip compartments, and metal key clasps.',
      },
      {
        title: 'Hardware & Closures',
        description:
          'Select antique brass, matte black, or brushed nickel D-rings, sliders, and magnetic snaps.',
      },
      {
        title: 'Brand Identity Integration',
        description:
          'Finish each piece with interior woven brand labels and custom embroidered hang tags.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Provide tech packs, pattern sketches, or motif placement diagrams so every panel embroideries cleanly prior to assembly.',
      customConceptNote:
        'Collaborate with us to adapt signature house motifs or create understated tonal embroidery across straps and flaps.',
      privateLabelNote:
        'Full private-label and white-label support tailored for accessory retailers and emerging fashion brands.',
    },
  },
  {
    id: 'pouches-purses',
    slug: 'pouches-purses',
    name: 'Custom Embroidered Pouches & Purses',
    shortName: 'Pouches & Purses',
    categoryLabel: 'Small Goods',
    shortDescription:
      'Compact zippered pouches, cosmetic cases, and fabric purses tailored with delicate embroidery motifs and coordinated linings.',
    heroDescription:
      'Artisanal embroidered pouches and fabric purses crafted for giftware assortments, cosmetic brands, travel kits, and boutique retail shelves.',
    image: STUDIO_ASSETS.catPouchesPurses,
    imageAlt: 'Custom embroidered pouches and purses styled in soft editorial light',
    overviewParagraphs: [
      'Compact accessories reward close-range stitch clarity. Our pouches and purses are embroidered before precision cutting and stitching, ensuring seamless edge coverage and balanced proportions.',
      'Ideal for holiday capsules, resort collections, beauty packaging sets, and bespoke retail merchandising.',
    ],
    specifications: [
      { label: 'Fabrics', value: 'Natural Canvas, Quilted Cotton, Velvet & Linen' },
      { label: 'Formats', value: 'Flat Zip Pouches, Boxed Cosmetic Bags, Envelope Clutches' },
      { label: 'Details', value: 'Metal/Brass Zippers, Tassels, Wristlets & Padded Interlining' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.catPouchesPurses,
        alt: 'Embroidered cosmetic pouches and purses collection',
        caption: 'Curated zipper pouch formats with tailored botanical embroidery.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Fine embroidery texture closeup',
        caption: 'Micro-detail stitch definition suited for compact accessories.',
      },
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Color-matched threads and cotton swatches',
        caption: 'Custom colorway calibration for multi-SKU capsule sets.',
      },
    ],
    customizationOptions: [
      {
        title: 'Quilted & Padded Construction',
        description:
          'Add soft cotton batting or structured interlining for protective cosmetic and travel organizers.',
      },
      {
        title: 'Zipper Pulls & Tassels',
        description:
          'Pair antique gold brass zippers with woven fabric tabs, corded piping, or thread tassels.',
      },
      {
        title: 'Monogram & Gift Sets',
        description:
          'Develop coordinated 2-piece or 3-piece nesting pouch sets sharing unified embroidery motifs.',
      },
      {
        title: 'Branded Tags & Packaging',
        description:
          'Include exterior woven tabs, inner brand labels, and retail-ready folding specifications.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Send logo marks, pattern repeats, or illustration placements scaled for compact pouch dimensions.',
      customConceptNote:
        'Request bespoke floral borders, celestial emblems, or heritage textures scaled specifically for small goods.',
      privateLabelNote:
        'Built around your brand aesthetic for both private-label releases and white-label gift collections.',
    },
  },
  {
    id: 'cushion-covers',
    slug: 'cushion-covers',
    name: 'Custom Embroidered Cushion Covers',
    shortName: 'Cushion Covers',
    categoryLabel: 'Home Textiles',
    shortDescription:
      'Tactile embroidered cushion covers in linen, slub cotton, and heavy weave textiles for homeware brands and hospitality projects.',
    heroDescription:
      'Architectural and botanical embroidered cushion covers crafted for interior studios, boutique home brands, and luxury hospitality suites.',
    image: STUDIO_ASSETS.catCushionCover,
    imageAlt: 'Tactile embroidered cushion cover designed for customized brand interiors',
    overviewParagraphs: [
      'Home textiles demand rich surface texture and durable seam construction. We develop custom embroidered cushion covers across square, lumbar, and bolster formats using breathable natural weaves.',
      'From minimalist raised chain-stitch geometry to intricate multi-hue crewel-inspired motifs, each cover is finished with concealed closures and crisp corners.',
    ],
    specifications: [
      { label: 'Fabrics', value: '100% Linen, Cotton Slub, Heavy Canvas & Textured Weaves' },
      { label: 'Sizes', value: '16x16", 18x18", 20x20", 12x20" Lumbar & Custom Sizes' },
      { label: 'Finishes', value: 'Concealed Zip, Knife Edge, Flange Border or Piped Trim' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.catCushionCover,
        alt: 'Embroidered linen cushion cover editorial photograph',
        caption: 'Balanced centerpiece embroidery on natural woven base cloth.',
      },
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Home textile embroidery swatches',
        caption: 'Earthy and navy thread selections matched to interior palettes.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Macro view of raised embroidery stitches',
        caption: 'Dimensional stitch texture designed to catch natural daylight.',
      },
    ],
    customizationOptions: [
      {
        title: 'Raised & Textural Stitches',
        description:
          'Combine heavy yarn, chain stitch, French knots, and satin fills for tactile depth.',
      },
      {
        title: 'Edge & Corner Detailing',
        description:
          'Choose tailored knife edges, contrasting piped trims, mitered flanges, or corner tassels.',
      },
      {
        title: 'Matching Back Fabric',
        description:
          'Select tone-on-tone dyed cotton backs with hidden brass or nylon zipper closures.',
      },
      {
        title: 'Coordinated Cushion Capsules',
        description:
          'Produce curated 3- to 6-SKU room stories sharing cohesive colorway and motif language.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Supply interior moodboards, CAD motif files, or repeat artwork calibrated to your target cushion dimensions.',
      customConceptNote:
        'Collaborate with our studio to develop cohesive multi-cushion storyboards blending focal pieces with quiet borders.',
      privateLabelNote:
        'Full custom care label, brand woven tag, and boutique packaging coordination for home retail and hospitality.',
    },
  },
  {
    id: 't-shirts',
    slug: 't-shirts',
    name: 'Custom Embroidered T-Shirts',
    shortName: 'T-Shirts',
    categoryLabel: 'Apparel',
    shortDescription:
      'Combed organic and heavyweight jersey t-shirts finished with sharp chest crests, back artwork, or sleeve embroidery.',
    heroDescription:
      'Elevated cotton jersey t-shirts customized with precision chest emblems, typographic lockups, and back panel embroidery for apparel labels.',
    image: STUDIO_ASSETS.catEmbroideredTshirt,
    imageAlt: 'Custom embroidered t-shirt prepared for bespoke brand apparel collections',
    overviewParagraphs: [
      'Clean embroidery transforms a core jersey t-shirt into a signature brand garment. We engineer backing stability and stitch density specifically for knit fabrics so motifs sit flat without puckering.',
      'Available across classic, boxy, relaxed, and oversized fits tailored to your seasonal apparel tech pack.',
    ],
    specifications: [
      { label: 'Fabrics', value: '180–260 GSM Combed Cotton, Organic Jersey & Slub Knit' },
      { label: 'Placement', value: 'Left Chest, Center Chest, Full Back, Sleeve & Neck Nape' },
      { label: 'Sizing & Fit', value: 'Tailored Boxy, Classic Retail & Oversized Grading' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.catEmbroideredTshirt,
        alt: 'Minimalist embroidered jersey t-shirt',
        caption: 'Crisp chest crest placement calibrated on heavyweight cotton jersey.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Precision jersey embroidery stitch study',
        caption: 'Soft-touch stabilizer backing keeping delicate knitwear smooth inside.',
      },
      {
        src: STUDIO_ASSETS.atelierManufacturingProcess,
        alt: 'Apparel embroidery quality check',
        caption: 'Size-graded chest alignment verified across small-to-XL runs.',
      },
    ],
    customizationOptions: [
      {
        title: 'Knit-Safe Stabilization',
        description:
          'Ultra-soft cutaway or no-show mesh backing ensures comfort against skin with zero distortion after washing.',
      },
      {
        title: 'Fine Typography & Monograms',
        description:
          'Achieve legible micro-lettering and clean monogram badges with calibrated thread tension.',
      },
      {
        title: 'Custom Neck Labels & Sizing',
        description:
          'Add private-label woven neck labels, size tabs, and custom collar rib dyeing.',
      },
      {
        title: 'Mixed Print + Embroidery',
        description:
          'Pair base screen graphics or puff elements with raised embroidery accents where specified.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Provide vector logos, Pantone thread codes, and garment measurement charts for exact placement across size runs.',
      customConceptNote:
        'Explore tonal heritage crests, script emblems, or subtle botanical chest motifs created around your label.',
      privateLabelNote:
        'Produced exclusively for bulk B2B programs—supporting private-label streetwear, resort wear, and lifestyle capsules.',
    },
  },
  {
    id: 'hoodies',
    slug: 'hoodies',
    name: 'Custom Embroidered Hoodies',
    shortName: 'Hoodies',
    categoryLabel: 'Outerwear',
    shortDescription:
      'Heavyweight French terry and brushed fleece hoodies crafted for high-impact satin, chain-stitch, and appliqué embroidery.',
    heroDescription:
      'Structured heavyweight hoodies engineered for bold chest script, chenille-inspired textures, and clean private-label streetwear lines.',
    image: STUDIO_ASSETS.catEmbroideredHoodie,
    imageAlt: 'Custom embroidered hoodie created for tailored streetwear and apparel lines',
    overviewParagraphs: [
      'Heavy fleece and dense French terry provide an ideal foundation for dimensional embroidery. Our production handles multi-layer satin stitches, felt or twill appliqués, and tonal oversized back emblems cleanly.',
      'Every hoodie batch can be specified by fabric GSM, drop-shoulder silhouette, hood double-lining, and custom rib weight.',
    ],
    specifications: [
      { label: 'Fabrics', value: '350–500 GSM French Terry & Brushed Cotton Fleece' },
      { label: 'Techniques', value: 'Direct Satin, Chain Stitch, Twill Appliqué & Raised Detail' },
      { label: 'Placement', value: 'Chest, Oversized Back, Hood Side, Cuff & Pocket Edge' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.catEmbroideredHoodie,
        alt: 'Heavyweight embroidered fleece hoodie',
        caption: 'Dimensional front crest on heavyweight brushed fleece.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Embroidery stitch relief closeup',
        caption: 'High-loft satin embroidery holding clean edges on thick fleece.',
      },
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Dyed fabric and thread palette calibration',
        caption: 'Custom thread matching for tonal and contrast fleece colorways.',
      },
    ],
    customizationOptions: [
      {
        title: 'Heavyweight Fleece Selection',
        description:
          'Choose structured French terry for year-round capsules or lofted brushed fleece for autumn/winter drops.',
      },
      {
        title: 'Twill & Felt Appliqué',
        description:
          'Combine laser-cut woven twill patches with clean zigzag or satin border stitching for collegiate aesthetics.',
      },
      {
        title: 'Custom Hood & Trim Specs',
        description:
          'Specify metal-tipped drawcords, drawstring-free boxy hoods, kangaroo pockets, and wide waistbands.',
      },
      {
        title: 'Bespoke Neck & Hem Labels',
        description:
          'Finish outerwear pieces with woven neck labels, care compositions, and custom hem flags.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Share garment tech packs, embroidery size specs, and colorways for direct sample strike-offs before bulk runs.',
      customConceptNote:
        'Develop signature varsity emblems, tonal script lockups, or fine cuff monograms with our design desk.',
      privateLabelNote:
        'Full private-label and white-label manufacturing options built for streetwear brands and winter collections.',
    },
  },
  {
    id: 'dresses',
    slug: 'dresses',
    name: 'Custom Embroidered Dresses',
    shortName: 'Dresses',
    categoryLabel: 'Womenswear',
    shortDescription:
      'Flowing resort, day, and occasion silhouettes featuring intricate floral, eyelet, and border embroidery developed to brand patterns.',
    heroDescription:
      'Tailored embroidered dresses combining breathable natural textiles with delicate bodice, sleeve, and hem needlework for fashion labels and boutiques.',
    image: STUDIO_ASSETS.catEmbroideredDress,
    imageAlt: 'Custom embroidered dress showcasing delicate bodice and sleeve needlework',
    overviewParagraphs: [
      'Womenswear embroidery demands sensitivity to fabric drape, seam continuity, and pattern grading. We embroider cut panels prior to garment assembly so motifs cross plackets, yokes, cuffs, and tiers cleanly.',
      'From airy resort silhouettes in cotton voile and linen to structured midi dresses, every stitch layout is developed around your collection brief.',
    ],
    specifications: [
      { label: 'Fabrics', value: 'Linen, Cotton Voile, Cambric, Poplin & Silk-Cotton Blends' },
      { label: 'Placement', value: 'Bodice Yoke, Bishop Sleeves, Placket & Scalloped Hem' },
      { label: 'Techniques', value: 'Botanical Satin, Schiffli/Eyelet, Cutwork & Tonal Borders' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.catEmbroideredDress,
        alt: 'Embroidered womenswear dress bodice and sleeves',
        caption: 'Harmonized floral yoke and sleeve embroidery engineered across pattern curves.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Delicate botanical embroidery threadwork',
        caption: 'Soft-drape thread density engineered to move naturally with lightweight cloth.',
      },
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Woven linen swatches and embroidery threads',
        caption: 'Resort colorway pairing across natural ivory, antique gold, and navy threads.',
      },
    ],
    customizationOptions: [
      {
        title: 'Pattern-Mapped Panel Embroidery',
        description:
          'Motifs are digitized precisely inside bodice, collar, cuff, and tiered skirt patterns before cutting and stitching.',
      },
      {
        title: 'Scalloped & Cutwork Borders',
        description:
          'Create delicate embroidered hems, sleeve cuffs, and eyelet details with clean finishing.',
      },
      {
        title: 'Custom Dress Grading & Linings',
        description:
          'Specify cotton voile linings, covered buttons, smocked backs, and international size grading.',
      },
      {
        title: 'Boutique Brand Labelling',
        description:
          'Attach satin or woven main brand labels, wash-care tags, and custom garment packaging.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Provide dress patterns, graded placement sketches, or reference garments for seamless private-label translation.',
      customConceptNote:
        'Co-develop original floral, botanical, or architectural border layouts matched to your seasonal theme.',
      privateLabelNote:
        'Built exclusively for B2B fashion houses, resort boutiques, and wholesale womenswear collections.',
    },
  },
  {
    id: 'garment-panels',
    slug: 'garment-panels',
    name: 'Custom Embroidered Garment Panels',
    shortName: 'Garment Panels',
    categoryLabel: 'B2B Yardage & Cut Parts',
    shortDescription:
      'Cut-part embroidery and running embroidered textile panels engineered for apparel workshops and fashion manufacturing houses.',
    heroDescription:
      'Precision cut-panel and running yardage embroidery supplied directly to fashion houses, tailors, and garment assembly facilities worldwide.',
    image: STUDIO_ASSETS.atelierManufacturingProcess,
    imageAlt: 'Embroidered garment panels inspected on atelier production table',
    overviewParagraphs: [
      'For designers and cut-and-sew factories managing their own final garment stitching locally, we produce calibrated embroidered panels—ready for assembly into jackets, kurtas, shirts, skirts, and accessories.',
      'Working strictly from your graded CAD markers or block templates keeps seam allowances clear and motif centering exact.',
    ],
    specifications: [
      { label: 'Scope', value: 'Cut Bodices, Sleeves, Collars, Pockets & Running Panels' },
      { label: 'Registration', value: 'CAD Marker Alignment & Seam-Allowance Clearance' },
      { label: 'Base Fabrics', value: 'Client-Supplied Cloth or Atelier-Sourced Natural Weaves' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.atelierManufacturingProcess,
        alt: 'Inspection of bulk embroidered panels',
        caption: 'Precision check on multi-piece cut garment panels before dispatch.',
      },
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Detailed needlework on woven panel',
        caption: 'Clean continuous repeat registration across tailored panels.',
      },
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Thread spools and textile swatches',
        caption: 'Batch-locked dye lot verification prior to yardage production.',
      },
    ],
    customizationOptions: [
      {
        title: 'CAD & Marker Integration',
        description:
          'Import DXF, PDF, or physical block templates to lock embroidery zones within exact seam allowances.',
      },
      {
        title: 'Size-Graded Scaling',
        description:
          'Proportionally scale collar, yoke, and border embroidery across XS through XXL cut parts.',
      },
      {
        title: 'Multi-Fabric Compatibility',
        description:
          'Engineered hooping and backing tailored for crisp shirting poplin, heavyweight denim, linen, or silk blends.',
      },
      {
        title: 'Quality-Sorted Bundling',
        description:
          'Trimmed, cleaned, pressed, and bundled cleanly by size and style for effortless sewing-line feed.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Send garment pattern blocks alongside embroidery DXF/AI artwork for rapid alignment and sample verification.',
      customConceptNote:
        'Collaborate on custom panel motifs, placket runners, or yoke designs engineered around your fabric width.',
      privateLabelNote:
        'Designed for fashion houses and regional manufacturing partners seeking specialized embroidery execution.',
    },
  },
  {
    id: 'dupattas-scarves',
    slug: 'dupattas-scarves',
    name: 'Custom Embroidered Dupattas & Scarves',
    shortName: 'Dupattas & Scarves',
    categoryLabel: 'Drapes & Accessories',
    shortDescription:
      'Lightweight organza, chanderi, cotton silk, and fine wool-blend drapes finished with four-sided borders and scattered butis.',
    heroDescription:
      'Graceful embroidered dupattas, stoles, and lightweight scarves finished with intricate border needlework and balanced field motifs.',
    image: STUDIO_ASSETS.craftCloseupEmbroidery,
    imageAlt: 'Macro custom embroidery border on delicate woven textile for dupattas and scarves',
    overviewParagraphs: [
      'Fine drapes showcase embroidery from both sides and catch every fold. We balance stitch density and thread weight so lightweight fabrics retain fluid movement while borders frame the silhouette cleanly.',
      'Available across heritage border compositions, delicate scattered florals, geometric pallus, and contemporary minimalist edges.',
    ],
    specifications: [
      { label: 'Fabrics', value: 'Chanderi Silk, Organza, Modal Satin, Linen & Mulmul' },
      { label: 'Dimensions', value: 'Standard 2.5m Dupatta, 70x200cm Stole or Custom Sizes' },
      { label: 'Finishes', value: 'Scalloped Embroidered Edge, Pico, Rolled Hem or Tassels' },
      { label: 'Order Model', value: 'Bulk Custom B2B Orders Only (Quoted to Spec)' },
    ],
    galleryImages: [
      {
        src: STUDIO_ASSETS.craftCloseupEmbroidery,
        alt: 'Intricate metallic and silk thread embroidery border',
        caption: 'Precision gold and indigo border stitches scaled for lightweight drapes.',
      },
      {
        src: STUDIO_ASSETS.catEmbroideredDress,
        alt: 'Refined floral needlework motif detail',
        caption: 'Balanced motif spacing suitable for pallus and scattered fields.',
      },
      {
        src: STUDIO_ASSETS.privateLabelTextile,
        alt: 'Natural woven swatches and embroidery threads',
        caption: 'Soft-drape thread calibration preserving delicate textile handfeel.',
      },
    ],
    customizationOptions: [
      {
        title: 'Four-Sided & Pallu Layouts',
        description:
          'Combine narrow longitudinal side borders with richer decorative pallu ends and scattered field motifs.',
      },
      {
        title: 'Scallop & Delicate Edging',
        description:
          'Execute neat scalloped cutwork borders, hand-tied fringes, or fine rolled hems cleanly.',
      },
      {
        title: 'Zari, Silk & Cotton Threads',
        description:
          'Balance subtle matte cotton thread with understated antique gold zari accents.',
      },
      {
        title: 'Private Label Presentation',
        description:
          'Add discreet corner brand woven tags and boutique gift-ready folding specifications.',
      },
    ],
    designApproach: {
      clientArtworkNote:
        'Share repeat border files, corner motif sketches, and fabric weight specs for strike-off sampling.',
      customConceptNote:
        'Work with our atelier to interpret heritage floral borders or contemporary geometric trims around your palette.',
      privateLabelNote:
        'Ideal for occasionwear designers, ethnic boutiques, and luxury resort accessory brands.',
    },
  },
];

export function getProductBySlug(slug?: string): ProductCategory | undefined {
  if (!slug) return undefined;
  return PRODUCT_CATEGORIES.find((item) => item.slug === slug);
}
