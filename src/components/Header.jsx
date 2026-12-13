import { useState } from 'react';

export default function Header({ page = 'beranda' }) {
  const [open, setOpen] = useState(false);
  const active = (name) => (page === name ? 'active' : undefined);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <a className="logo" href="#beranda" onClick={close}><img src="/logo.png" alt="RoxyStore" onError={(e) => { e.currentTarget.style.display = 'none'; }} />Roxy<span>Store</span></a>
      <nav className={open ? 'open' : undefined} aria-label="Navigasi utama">
        <a className={active('beranda')} href="#beranda" onClick={close}>Beranda</a>
        <a className={active('produk')} href="#/produk" onClick={close}>Produk</a>
        <a href="#kat-konten-affiliate" onClick={close}>Kategori</a>
        <a className={active('tentang')} href="#/tentang" onClick={close}>Tentang</a>
      </nav>
      <a className="header-cta" href="#/produk">Lihat Produk</a>
      <button
        type="button"
        className={`hamburger${open ? ' open' : ''}`}
        aria-label={open ? 'Tutup menu' : 'Buka menu'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span /><span /><span />
      </button>
    </header>
  );
}
