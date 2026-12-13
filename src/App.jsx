import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Storefront from './pages/Storefront';
import AllProducts from './pages/AllProducts';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import { products } from './data/products';

function routeFromHash() {
  const hash = window.location.hash;
  if (hash === '#/produk') return { page: 'produk', anchor: '' };
  if (hash.startsWith('#/produk/')) return { page: 'detail', id: hash.replace('#/produk/', ''), anchor: '' };
  if (hash === '#/tentang') return { page: 'tentang', anchor: '' };
  return { page: 'beranda', anchor: decodeURIComponent(hash.replace('#', '')) };
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash);
  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  useEffect(() => {
    if (route.page !== 'beranda') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (route.page === 'detail') {
        const p = products.find((item) => item.id === route.id);
        document.title = p ? `${p.title} — RoxyStore` : 'Produk — RoxyStore';
      } else {
        document.title = route.page === 'produk' ? 'Semua Produk Terbaru — RoxyStore' : 'Tentang Kami — RoxyStore';
      }
      return;
    }
    document.title = 'RoxyStore — Toolkit Pengusaha & UMKM';
    if (route.anchor && route.anchor !== 'beranda') {
      requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);
  return (
    <>
      <Header page={route.page === 'detail' ? 'produk' : route.page} />
      <main>
        {route.page === 'produk' && <AllProducts />}
        {route.page === 'detail' && <ProductDetail id={route.id} />}
        {route.page === 'tentang' && <About />}
        {route.page === 'beranda' && <Storefront />}
      </main>
      <Footer />
    </>
  );
}
