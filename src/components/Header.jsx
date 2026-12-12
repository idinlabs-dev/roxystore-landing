export default function Header({ page = 'beranda' }) {
  const active = (name) => (page === name ? 'active' : undefined);
  return (
    <header className="header">
      <a className="logo" href="#beranda"><img src="/logo.png" alt="RoxyStore" onError={(e) => { e.currentTarget.style.display = 'none'; }} />Roxy<span>Store</span></a>
      <nav aria-label="Navigasi utama">
        <a className={active('beranda')} href="#beranda">Beranda</a>
        <a className={active('produk')} href="#/produk">Produk</a>
        <a href="#kategori">Kategori</a>
        <a className={active('tentang')} href="#/tentang">Tentang</a>
        <a href="#kontak">Kontak</a>
      </nav>
      <a className="header-cta" href="#/produk">Lihat Produk</a>
    </header>
  );
}
