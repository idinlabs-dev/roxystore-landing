import { products, rp } from '../data/products';
import { productDetails } from '../data/productDetails';
import ProductCard from '../components/ProductCard';

export default function ProductDetail({ id }) {
  const p = products.find((item) => item.id === id);
  const d = productDetails[id];

  if (!p || !d) {
    return (
      <section className="page-section">
        <a className="back-link" href="#/produk">← Semua Produk</a>
        <div className="empty-state">
          <h2>Produknya tidak ditemukan</h2>
          <p>Link produk ini mungkin sudah berubah. Lihat katalog lengkap RoxyStore di halaman produk.</p>
          <a className="btn-view" href="#/produk">Lihat Semua Produk</a>
        </div>
      </section>
    );
  }

  const related = products.filter((item) => item.cat === p.cat && item.id !== p.id);

  return (
    <article className="detail">
      <nav className="detail-nav" aria-label="Navigasi produk">
        <a className="back-link" href="#beranda">← Beranda</a>
        <a className="back-link" href="#/produk">Semua Produk →</a>
      </nav>

      <header className="detail-hero">
        <span className="eyebrow">{p.cat} · {p.tag}</span>
        <h1>{d.headline}</h1>
        <p className="detail-sub">{d.sub}</p>
        <img className="detail-cover" src={p.img} alt={p.title} />
        <h2 className="detail-title">{p.title}</h2>
        <ul className="check-list">
          {d.benefits.map((b) => <li key={b}>{b}</li>)}
        </ul>
      </header>

      <section className="detail-block">
        <h2>Apakah ini kamu?</h2>
        <ul className="pain-list">
          {d.pains.map((pain) => <li key={pain}>{pain}</li>)}
        </ul>
        <p>Kalau sebagian besar terasa familiar, produk ini memang dibuat untuk masalah itu.</p>
      </section>

      <section className="detail-block tint">
        <h2>Solusinya</h2>
        <p>{d.solution}</p>
      </section>

      <section className="detail-block">
        <h2>Apa yang kamu dapatkan</h2>
        <ol className="contents-list">
          {d.contents.map((item) => <li key={item}>{item}</li>)}
        </ol>
      </section>

      <section className="detail-block tint">
        <h2>Cocok untuk siapa</h2>
        <ul className="check-list">
          {d.audience.map((a) => <li key={a}>{a}</li>)}
        </ul>
        <p className="honest-note">
          Jujur saja: RoxyStore masih baru dan belum menampilkan testimoni pembeli.
          Yang kami jual adalah isi dan alat kerjanya — hasilnya tetap bergantung pada eksekusi kamu.
        </p>
      </section>

      <section className="buy-box" aria-label="Harga dan pembelian">
        <p className="buy-label">Harga promo hari ini</p>
        <div className="buy-price"><s>{rp(p.was)}</s><strong>{rp(p.price)}</strong></div>
        <a className="btn-cta-big" href={p.link} target="_blank" rel="noreferrer">
          Saya Mau Akses Sekarang
        </a>
        <p className="buy-note">
          Pembayaran diproses aman lewat Lynk.id. Setelah pembayaran berhasil,
          akses/file produk dikirim melalui Lynk.id sesuai ketentuan di halaman checkout.
        </p>
      </section>

      {related.length > 0 && (
        <section className="section store-cat">
          <div className="cat-head">
            <div>
              <h2>Produk lain di {p.cat}</h2>
              <p>Masih satu kategori masalah, mungkin ini yang lebih kamu butuhkan.</p>
            </div>
          </div>
          <div className="grid">
            {related.map((item) => <ProductCard key={item.id} p={item} />)}
          </div>
        </section>
      )}
    </article>
  );
}
