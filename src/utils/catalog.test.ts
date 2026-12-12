import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  calculateDiscountPercent,
  filterProducts,
  getCategoryCounts,
} from './catalog';

test('catalog contains exactly 10 products with valid Lynk.id URLs', () => {
  assert.equal(PRODUCTS.length, 10);
  for (const product of PRODUCTS) {
    assert.ok(product.lynkUrl.startsWith('https://lynk.id/idincode/'));
    assert.ok(product.promoPrice < product.originalPrice);
  }
});

test('calculateDiscountPercent computes accurate rounded savings percentage', () => {
  assert.equal(calculateDiscountPercent(99000, 29000), 71);
  assert.equal(calculateDiscountPercent(119000, 39000), 67);
  assert.equal(calculateDiscountPercent(79000, 30000), 62);
  assert.equal(calculateDiscountPercent(0, 10000), 0);
  assert.equal(calculateDiscountPercent(50000, 50000), 0);
});

test('filterProducts filters by category and search query accurately', () => {
  const all = filterProducts(PRODUCTS, 'Semua', '');
  assert.equal(all.length, 10);

  const keuangan = filterProducts(PRODUCTS, 'Keuangan & HPP', '');
  assert.equal(keuangan.length, 3);

  const notion = filterProducts(PRODUCTS, 'Semua', 'Notion');
  assert.equal(notion.length, 1);
  assert.equal(notion[0].id, 'sistem-manajemen-bisnis-notion');

  const hppInKeuangan = filterProducts(PRODUCTS, 'Keuangan & HPP', 'HPP');
  assert.equal(hppInKeuangan.length, 2);

  const empty = filterProducts(PRODUCTS, 'Semua', 'tidak-ada-produk-ini');
  assert.equal(empty.length, 0);
});

test('getCategoryCounts totals equal 10 across categories', () => {
  const counts = getCategoryCounts(PRODUCTS);
  assert.equal(counts['Semua'], 10);
  const sum =
    counts['Konten & Affiliate'] +
    counts['Keuangan & HPP'] +
    counts['Strategi Seller'] +
    counts['Operasional & SOP'];
  assert.equal(sum, 10);
});
