import { useMemo, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  type ProductCategory,
} from '../data/products';
import { filterProducts, getCategoryCounts } from '../utils/catalog';
import { ProductCard } from './ProductCard';

export function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | ProductCategory
  >('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => getCategoryCounts(PRODUCTS), []);

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const handleResetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
  };

  return (
    <section
      id="katalog"
      className="border-t border-slate-200/80 bg-[#F6F7FB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A4E] uppercase">
              Katalog Produk Digital
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#11132A] sm:text-4xl [text-wrap:balance]">
              10 Alat Bantu Kerja untuk Tiap Tahap Bisnis Anda
            </h2>
          </div>

          <div className="w-full lg:max-w-xs">
            <label htmlFor="catalog-search" className="sr-only">
              Cari produk digital RoxyStore
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari template, HPP, SOP, Notion..."
                className="min-h-11 w-full rounded-lg border border-slate-300 bg-white pr-10 pl-10 text-sm text-[#11132A] placeholder:text-slate-400 focus:border-[#141842] focus:outline-none focus:ring-2 focus:ring-[#141842]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Filter kategori produk"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category];
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A4E] ${
                    isActive
                      ? 'border-[#141842] bg-[#141842] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-[#F7C95C]' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            data-testid="catalog-count"
            className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0"
          >
            Menampilkan {filteredProducts.length} dari {PRODUCTS.length} produk
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div
            data-testid="product-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

            {filteredProducts.length === PRODUCTS.length && (
              <aside className="flex flex-col justify-between rounded-xl border border-[#1D2359] bg-[#12163B] p-6 text-white sm:col-span-2 lg:p-7">
                <div>
                  <p className="font-mono text-xs font-semibold tracking-wider text-[#F7C95C] uppercase">
                    Panduan Memilih Cepat
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
                    Belum Yakin Harus Mulai dari Produk yang Mana?
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                    Sesuaikan pilihan dengan masalah yang paling mendesak di
                    operasional toko atau tim Anda minggu ini.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/12 pt-5 sm:grid-cols-2">
                    <div>
                      <div className="text-xs font-semibold text-[#FF8A80] uppercase">
                        Margin Tipis &amp; Kas Berantakan
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Mulai dengan{' '}
                        <span className="font-semibold text-white">
                          Kalkulator Anti-Boncos
                        </span>{' '}
                        atau{' '}
                        <span className="font-semibold text-white">
                          Pembukuan &amp; HPP Sheets
                        </span>
                        .
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#F7C95C] uppercase">
                        Konten Sepi &amp; Komisi Affiliate
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Gunakan{' '}
                        <span className="font-semibold text-white">
                          320+ Bank Hook 90 Hari
                        </span>{' '}
                        dan{' '}
                        <span className="font-semibold text-white">
                          E-Book Affiliate Naik Kelas
                        </span>
                        .
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#FF8A80] uppercase">
                        Omset Toko Marketplace Menurun
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Lakukan audit cepat lewat{' '}
                        <span className="font-semibold text-white">
                          Anti-Rugi Seller 7 Hari
                        </span>{' '}
                        dan{' '}
                        <span className="font-semibold text-white">
                          Seller Naik Omzet
                        </span>
                        .
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#F7C95C] uppercase">
                        Tim Bertambah &amp; Perlu Sistem
                      </div>
                      <p className="mt-1 text-sm text-slate-200">
                        Rapikan alur kerja memakai{' '}
                        <span className="font-semibold text-white">
                          Dokumen SOP &amp; Legal HR
                        </span>{' '}
                        serta{' '}
                        <span className="font-semibold text-white">
                          Sistem Notion
                        </span>
                        .
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs text-slate-300">
                  <span>Butuh rekomendasi sebelum checkout?</span>
                  <a
                    href="https://www.threads.net/@roxy.store.id"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#F7C95C] underline-offset-4 hover:underline"
                  >
                    Tanya lewat Threads @roxy.store.id
                  </a>
                </div>
              </aside>
            )}
          </div>
        ) : (
          <div
            data-testid="catalog-empty-state"
            className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center"
          >
            <p className="font-display text-lg font-bold text-[#11132A]">
              Produk tidak ditemukan
            </p>
            <p className="mt-1.5 max-w-md text-sm text-slate-600">
              Tidak ada produk yang cocok dengan kata kunci atau kategori yang
              dipilih. Coba tampilkan semua produk kembali.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#141842] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF5A4E]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
