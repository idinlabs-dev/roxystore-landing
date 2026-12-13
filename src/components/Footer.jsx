export default function Footer() {
  return (
    <footer id="kontak" className="footer">
      <div><a className="logo light" href="#beranda">Roxy<span>Store</span></a><p>Toolkit Pengusaha & UMKM Indonesia. E-book, template, dan kalkulator praktis siap pakai.</p></div>
      <div><h4>Navigasi</h4><a href="#beranda">Beranda</a><a href="#/produk">Produk</a><a href="#kat-konten-affiliate">Kategori</a><a href="#/tentang">Tentang</a></div>
      <div><h4>Belanja</h4><a href="https://lynk.id/idincode" target="_blank" rel="noreferrer">Toko Lynk.id</a><a href="https://www.threads.com/@kania_prst" target="_blank" rel="noreferrer">Threads @kania_prst</a><p>Pembayaran & pengiriman file diproses Lynk.id.</p></div>
      <small>© {new Date().getFullYear()} RoxyStore. Dibuat untuk pengusaha Indonesia.</small>
    </footer>
  );
}
