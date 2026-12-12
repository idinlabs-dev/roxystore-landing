import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../data/products';
import { calculateDiscountPercent } from '../utils/catalog';
import { ProductCoverVisual } from './ProductCoverVisual';

export function ProductCard({ product }: { product: Product }) {
  const discountPercent = calculateDiscountPercent(
    product.originalPrice,
    product.promoPrice
  );

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-[#11132A]/6"
    >
      <ProductCoverVisual product={product} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold tracking-wider uppercase">
          <span className="text-[#FF5A4E]">{product.category}</span>
          {discountPercent > 0 && (
            <span className="font-mono text-amber-700 tabular-nums">
              Hemat {discountPercent}%
            </span>
          )}
        </div>

        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-[#11132A]">
          {product.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {product.detail}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
            <div>
              <div className="font-mono text-xs text-slate-400 line-through tabular-nums">
                {product.originalPriceText}
              </div>
              <div className="font-mono text-xl font-bold tracking-tight text-[#11132A] tabular-nums">
                {product.promoPriceText}
              </div>
            </div>

            <a
              href={product.lynkUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Beli ${product.title} di Lynk (${product.promoPriceText})`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#141842] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#FF5A4E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A4E]"
            >
              <span>Beli di Lynk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
