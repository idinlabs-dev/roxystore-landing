import { useMemo, useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function AllProducts() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      [p.title, p.cat, p.desc, p.tag].join(' ').toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="page-section">
      <a className="back-link" href="#beranda">← Kembali</a>
      <h1>Semua Produk Terbaru</h1>
      <p className="sub">Sepuluh toolkit RoxyStore untuk seller, UMKM, affiliate, dan pebisnis. Klik Lihat Produk untuk membaca isi lengkapnya, checkout lewat Lynk.id.</p>
      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari produk, kategori, atau kebutuhanmu..."
          aria-label="Cari produk RoxyStore"
        />
        {query && <button type="button" onClick={() => setQuery('')} aria-label="Hapus pencarian">×</button>}
      </label>
      <p className="result-count" aria-live="polite">
        {filtered.length} dari {products.length} produk{query ? ` untuk “${query}”` : ''}
      </p>
      {filtered.length ? (
        <div className="all-grid">
          {filtered.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>Produknya belum ketemu</h2>
          <p>Coba kata yang lebih umum, misalnya “seller”, “HPP”, “konten”, atau “SOP”.</p>
          <button type="button" onClick={() => setQuery('')}>Tampilkan Semua Produk</button>
        </div>
      )}
    </section>
  );
}
