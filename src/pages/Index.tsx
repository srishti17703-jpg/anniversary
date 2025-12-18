import { useState, useEffect, useRef } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import FloatingHearts from '@/components/FloatingHearts';
import CountdownSection from '@/components/CountdownSection';
import SurpriseCard from '@/components/SurpriseCard';
import AnniversarySection from '@/components/AnniversarySection';
import PhotoGallery from '@/components/PhotoGallery';
import PuzzleGame from '@/components/PuzzleGame';
import LoveLetter from '@/components/LoveLetter';
import Footer from '@/components/Footer';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const [letterUnlocked, setLetterUnlocked] = useState(false);
  const anniversaryRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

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

  const handlePuzzleSolved = () => {
    setLetterUnlocked(true);
    setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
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
            
            {/* Puzzle Game to unlock letter */}
            {!letterUnlocked && <PuzzleGame onSolved={handlePuzzleSolved} />}
            
            {/* Love Letter - shown after puzzle solved */}
            {letterUnlocked && (
              <div ref={letterRef}>
                <LoveLetter />
              </div>
            )}
          </div>
        )}
        
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default Index;
