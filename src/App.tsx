import {useState} from 'react';
import {HeroSection} from './components/HeroSection';
import {LiveStockSection} from './components/LiveStockSection';
import {Navbar} from './components/Navbar';
import {ReviewsFaqContactSection} from './components/ReviewsFaqContactSection';
import {ServicesTrustSection} from './components/ServicesTrustSection';
import {VideoAdSection} from './components/VideoAdSection';
import type {ProductCategory} from './data/showroomData';
import {useDirectionalReveal} from './hooks/useDirectionalReveal';

export default function App() {
  const [stockFilterKey, setStockFilterKey] = useState<ProductCategory>('all');

  useDirectionalReveal(stockFilterKey);

  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC]">
      <Navbar />
      <main>
        <HeroSection />
        <LiveStockSection onFilterChange={setStockFilterKey} />
        <VideoAdSection />
        <ServicesTrustSection />
        <ReviewsFaqContactSection />
      </main>
    </div>
  );
}
