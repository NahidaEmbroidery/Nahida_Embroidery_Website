import { PRODUCT_CATEGORIES, type ProductCategory } from '../data/products';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products?: ProductCategory[];
  ctaLabel?: string;
}

export function ProductGrid({
  products = PRODUCT_CATEGORIES,
  ctaLabel = 'Explore Product',
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-9">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          ctaLabel={ctaLabel}
          index={index}
        />
      ))}
    </div>
  );
}
