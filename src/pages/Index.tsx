import { useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import PainPointsSection from '@/components/PainPointsSection';
import OutcomesSection from '@/components/OutcomesSection';
import ProductSection from '@/components/ProductSection';
import FinalCTASection from '@/components/FinalCTASection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const Index = () => {
  useScrollAnimation();

  return (
    <div className="min-h-screen">
      <HeroSection />
      <PainPointsSection />
      <OutcomesSection />
      <ProductSection />
      <FinalCTASection />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
