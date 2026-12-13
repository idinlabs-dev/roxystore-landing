import { categories, products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Storefront() {
  return (
    <>
      <section id="beranda" className="store-head">
        <img className="store-avatar" src="/logo.png" alt="Logo RoxyStore" />
        <h1>Roxy<span>Store</span></h1>
        <p className="store-bio">Toolkit Pengusaha &amp; UMKM — template &amp; panduan siap pakai</p>
        <p className="store-note">
          E-book, template, dan kalkulator praktis untuk seller, UMKM, affiliate, dan pebisnis.
          Klik <b>Lihat Produk</b> untuk membaca isi lengkapnya, checkout aman lewat Lynk.id.
        </p>
        <div className="store-stats" aria-label="Statistik RoxyStore">
          <div><strong>167</strong><span>Pengikut Threads</span></div>
          <div><strong>619</strong><span>Tayangan / 30 Hari</span></div>
          <div><strong>10</strong><span>Produk Siap Pakai</span></div>
        </div>
        <div className="store-chips" aria-label="Kategori produk">
          {categories.map((c) => (
            <a key={c.name} href={`#kat-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>{c.icon} {c.name}</a>
          ))}
        </div>
      </section>

      <section className="banner-promo" aria-label="Promo RoxyStore">
        <a href="#/produk" aria-label="Lihat semua produk RoxyStore">
          <img src="/banner-roxystore.png" alt="RoxyStore Digital Products" loading="lazy" />
        </a>
      </section>

      {categories.map((c) => {
        const items = products.filter((p) => p.cat === c.name);
        if (!items.length) return null;
        return (
          <section key={c.name} id={`kat-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="section store-cat">
            <div className="cat-head">
              <span className="cat-icon">{c.icon}</span>
              <div>
                <h2>{c.name}</h2>
                <p>{c.desc}</p>
              </div>
            </div>
            <div className="grid">
              {items.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          </section>
        );
      })}

      <section className="cta">
        <h2>Siap bikin jualanmu lebih rapi?</h2>
        <p>Mulai dari satu produk yang paling dekat dengan masalahmu hari ini. Baca detailnya, lalu checkout lewat Lynk.id tanpa ribet.</p>
        <a href="#/produk">Pilih Produk Sekarang</a>
      </section>
    </>
  );
}
