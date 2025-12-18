import { useState, useEffect, useRef } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import FloatingHearts from '@/components/FloatingHearts';
import CountdownSection from '@/components/CountdownSection';
import SurpriseCard from '@/components/SurpriseCard';
import AnniversarySection from '@/components/AnniversarySection';
import PhotoGallery from '@/components/PhotoGallery';
import LoveLetter from '@/components/LoveLetter';
import Footer from '@/components/Footer';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const anniversaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Show loading screen for 3 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleReveal = () => {
    setShowSurprise(true);
    // Smooth scroll to anniversary section
    setTimeout(() => {
      anniversaryRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-romantic relative overflow-x-hidden">
      <FloatingHearts />
      
      <main className="relative z-10">
        {/* Countdown Section */}
        <CountdownSection />
        
        {/* Surprise Reveal Card */}
        {!showSurprise && <SurpriseCard onReveal={handleReveal} />}
        
        {/* Anniversary Section - shown after reveal */}
        {showSurprise && (
          <div ref={anniversaryRef}>
            <AnniversarySection />
            
            {/* Photo Gallery */}
            <PhotoGallery />
            
            {/* Love Letter */}
            <LoveLetter />
          </div>
        )}
        
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default Index;
