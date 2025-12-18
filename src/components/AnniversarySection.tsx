import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import Confetti from './Confetti';

const AnniversarySection = () => {
  const [daysTogether, setDaysTogether] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [counted, setCounted] = useState(false);

  useEffect(() => {
    // Set the start date of your relationship
    const startDate = new Date('2024-02-05');
    const today = new Date();
    const days = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    
    // Animate counter
    if (!counted) {
      let current = 0;
      const increment = Math.ceil(days / 60);
      const timer = setInterval(() => {
        current += increment;
        if (current >= days) {
          setDaysTogether(days);
          clearInterval(timer);
          setShowConfetti(true);
        } else {
          setDaysTogether(current);
        }
      }, 30);
      setCounted(true);
      return () => clearInterval(timer);
    }
  }, [counted]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      {showConfetti && <Confetti />}
      
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-primary" />
          <h2 className="text-5xl md:text-6xl font-romantic text-foreground">
            Happy Anniversary!
          </h2>
          <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
        </div>
        <p className="text-xl text-muted-foreground font-body">
          Every moment with you is a blessing
        </p>
      </div>

      <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card max-w-lg w-full text-center animate-scale-in">
        <h3 className="text-2xl font-romantic text-foreground mb-6">
          Our Beautiful Journey Together
        </h3>
        
        <div className="relative inline-block mb-4">
          <span className="text-7xl md:text-8xl font-bold text-gradient-love font-body">
            {daysTogether}
          </span>
          <Heart className="absolute -top-2 -right-4 w-8 h-8 text-primary fill-primary animate-pulse-heart" />
        </div>
        
        <p className="text-xl text-foreground font-body mb-6">
          Beautiful Days Together
        </p>
        
        <p className="text-muted-foreground font-body leading-relaxed">
          Every single day has been a blessing. From our first hello to today, 
          each moment with you has been magical. Here's to countless more days 
          filled with love, laughter, and beautiful memories!
        </p>
      </div>
    </section>
  );
};

export default AnniversarySection;
