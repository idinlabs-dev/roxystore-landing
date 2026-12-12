import { BenefitsSection } from './components/BenefitsSection';
import { CatalogSection } from './components/CatalogSection';
import { CategoryMarquee } from './components/CategoryMarquee';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToBuySection } from './components/HowToBuySection';
import { Navbar } from './components/Navbar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#11132A]">
      <Navbar />
      <main>
        <HeroSection />
        <CategoryMarquee />
        <BenefitsSection />
        <CatalogSection />
        <HowToBuySection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
