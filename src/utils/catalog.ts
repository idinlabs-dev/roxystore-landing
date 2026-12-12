import type { Product, ProductCategory } from '../data/products';

export function calculateDiscountPercent(originalPrice: number, promoPrice: number): number {
  if (originalPrice <= 0 || promoPrice < 0 || promoPrice >= originalPrice) {
    return 0;
  }
  return Math.round(((originalPrice - promoPrice) / originalPrice) * 100);
}

export function filterProducts(
  products: readonly Product[],
  category: 'Semua' | ProductCategory,
  searchQuery: string
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === 'Semua' || product.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      product.title,
      product.detail,
      product.formatLabel,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getCategoryCounts(
  products: readonly Product[]
): Record<'Semua' | ProductCategory, number> {
  const counts: Record<'Semua' | ProductCategory, number> = {
    Semua: products.length,
    'Konten & Affiliate': 0,
    'Keuangan & HPP': 0,
    'Strategi Seller': 0,
    'Operasional & SOP': 0,
  };

  for (const product of products) {
    counts[product.category] += 1;
  }

  return counts;
}
