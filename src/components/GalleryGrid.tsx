import { useState } from 'react';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import { Expand } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { EditorialImage } from './EditorialImage';
import { LightboxModal, type LightboxSlide } from './LightboxModal';

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const slides: LightboxSlide[] = items.map((item) => ({
    id: item.id,
    src: item.src,
    alt: item.alt,
    title: item.title,
    caption: item.caption,
    category: item.category,
  }));

  return (
    <>
      <div className="columns-1 min-[600px]:columns-2 lg:columns-3 gap-6 lg:gap-8">
        {items.map((item, idx) => (
          <Card
            key={item.id}
            component="figure"
            className="break-inside-avoid mb-6 lg:mb-8 group overflow-hidden"
            sx={{
              '&:hover': {
                boxShadow: '0 24px 50px -18px rgba(9, 26, 52, 0.22)',
                transform: 'translateY(-3px)',
              },
            }}
          >
            <CardActionArea
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className="relative block w-full text-left"
            >
              <EditorialImage
                src={item.src}
                alt={item.alt}
                className={
                  item.aspect === 'portrait' ? 'aspect-[4/3] sm:aspect-[3/4]' : 'aspect-[4/3]'
                }
                hoverZoom
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-85 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4 sm:p-5"
              >
                <span className="text-[11px] tracking-[0.16em] uppercase text-gold-light font-semibold">
                  Inspect Detail
                </span>
                <span className="w-8 h-8 rounded-md bg-stone-light/95 text-navy inline-flex items-center justify-center">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
            </CardActionArea>

            <CardContent component="figcaption" className="p-5 sm:p-6 !pb-6">
              <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-slate-ink mb-1.5">
                <span>{item.category}</span>
                {item.isVisualReference && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Visual Reference</span>
                  </>
                )}
              </div>
              <h3 className="font-serif text-[22px] font-normal text-navy leading-snug">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] text-charcoal/76 leading-relaxed">
                {item.caption}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <LightboxModal
        slides={slides}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </>
  );
}
