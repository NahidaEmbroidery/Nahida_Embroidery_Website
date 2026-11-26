import { Link } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import { ArrowUpRight } from 'lucide-react';
import type { ProductCategory } from '../data/products';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: ProductCategory;
  ctaLabel?: string;
  index?: number;
}

export function ProductCard({
  product,
  ctaLabel = 'Explore Product',
  index,
}: ProductCardProps) {
  const previewSpecs = product.specifications.slice(0, 3);
  const formattedIndex =
    typeof index === 'number' ? String(index + 1).padStart(2, '0') : undefined;

  return (
    <Card
      className="group flex flex-col h-full overflow-hidden"
      sx={{
        '&:hover': {
          boxShadow: '0 24px 52px -18px rgba(9, 26, 52, 0.22)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/products/${product.slug}`}
        className="w-full shrink-0"
      >
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-deep">
          <EditorialImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full"
            hoverZoom
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      </CardActionArea>

      <CardContent className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1 !pb-6 min-w-0">
        <div className="flex items-center justify-between gap-3 mb-2 min-w-0">
          <p className="text-[10.5px] uppercase tracking-[0.18em] font-medium text-slate-ink truncate">
            {product.categoryLabel}
          </p>
          {formattedIndex && (
            <span className="font-serif italic text-[15px] text-gold-deep tabular-nums shrink-0">
              {formattedIndex}
            </span>
          )}
        </div>

        <h3 className="font-serif text-[22px] sm:text-[24px] font-normal text-navy leading-snug mb-3">
          <Link
            to={`/products/${product.slug}`}
            className="hover:text-gold-deep transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="text-[14px] lg:text-[15px] leading-[1.68] text-charcoal/78 mb-5">
          {product.shortDescription}
        </p>

        {/* Seamless Tonal Specifications Block (Zero Divider Lines) */}
        <dl className="mt-auto rounded-lg bg-stone/70 px-3.5 sm:px-4 py-3 sm:py-3.5 space-y-2 text-[12px] mb-5 min-w-0">
          {previewSpecs.map((spec) => (
            <div key={spec.label} className="flex items-baseline justify-between gap-3 min-w-0">
              <dt className="uppercase tracking-[0.08em] text-gold-deep font-semibold shrink-0">
                {spec.label}
              </dt>
              <dd className="text-charcoal/82 text-right truncate min-w-0">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-[12px] font-semibold tracking-[0.12em] uppercase text-navy group-hover:text-gold-deep transition-colors whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
