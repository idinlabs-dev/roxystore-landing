import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BannerPromo from './components/BannerPromo';
import FeaturedCategories from './components/FeaturedCategories';
import NewReleases from './components/NewReleases';
import Bestsellers from './components/Bestsellers';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import AllProducts from './pages/AllProducts';
import About from './pages/About';

function routeFromHash() {
  const hash = window.location.hash;
  if (hash === '#/produk') return { page: 'produk', anchor: '' };
  if (hash === '#/tentang') return { page: 'tentang', anchor: '' };
  return { page: 'beranda', anchor: hash.replace('#', '') };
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
      document.title = route.page === 'produk' ? 'Semua Produk Terbaru — RoxyStore' : 'Tentang Kami — RoxyStore';
      return;
    }
    document.title = 'RoxyStore — Produk Digital untuk Pengusaha & UMKM';
    if (route.anchor === 'kontak' || route.anchor === 'kategori') {
      requestAnimationFrame(() => document.getElementById(route.anchor)?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);
  return (
    <>
      <Header page={route.page} />
      <main>
        {route.page === 'produk' && <AllProducts />}
        {route.page === 'tentang' && <About />}
        {route.page === 'beranda' && <><HeroSection /><BannerPromo /><FeaturedCategories /><NewReleases /><Bestsellers /><Testimonials /><CallToAction /></>}
      </main>
      <Footer />
    </>
  );
}
