import { useEffect, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import Confetti from './Confetti';

const AnniversarySection = () => {
  const [daysTogether, setDaysTogether] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const totalDays = 365;
    let current = 0;

    const timer = setInterval(() => {
      current += 5;
      if (current >= totalDays) {
        setDaysTogether(totalDays);
        clearInterval(timer);
        setShowConfetti(true);
      } else {
        setDaysTogether(current);
      }
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      {showConfetti && <Confetti />}

      {/* Heading */}
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-primary" />
          <h2 className="text-5xl md:text-6xl font-romantic text-foreground">
            Happy Anniversary!
          </h2>
          <Heart className="w-8 h-8 text-primary fill-primary animate-heartbeat" />
        </div>

        <p className="text-xl text-muted-foreground font-body">
          Every moment with you feels like home 🤍
        </p>
      </div>

      {/* Card */}
      <div className="bg-card rounded-3xl p-8 md:p-12 shadow-card max-w-lg w-full text-center animate-scale-in">
        <h3 className="text-2xl font-romantic text-foreground mb-6">
          Our Beautiful Journey Together
        </h3>

        {/* Days Counter */}
        <div className="relative inline-block mb-4">
          <span className="text-7xl md:text-8xl font-bold text-gradient-love font-body">
            {daysTogether}
          </span>
          <Heart className="absolute -top-2 -right-4 w-8 h-8 text-primary fill-primary animate-pulse-heart" />
        </div>

        <p className="text-xl text-foreground font-body mb-6">
          Beautiful Days Together 💕
        </p>

        {/* Personalized Message */}
        <p className="text-muted-foreground font-body leading-relaxed">
          It didn’t start with anything dramatic, bas ek normal sa hello on Instagram.
          Kabhi socha nahi tha ki ek bilkul ajnabi insaan, jiske baare mein kuch bhi
          nahi pata ho, usse itna pyaar ho jaayega aur woh itna kuch badal dega.
          19th December 2024 ko tumne “haa” bola tha mujhe, meine kabhi nahi socha tha ki wohh haa meri life ka sabse khoobsurat shuruwat hoga, aur us pal ke baad sab kuch
          dheere-dheere humesha ke liye badal gaya. Aaj, 19th December 2025, 365 din ho gaye
          tumhare saath. Har din perfect nahi tha, par har din haseen tha, kyunki
          door rehkar bhi tum saath the. Tumhare saath yeh samjha ki pyaar sirf
          paas hone ka naam nahi hota , kabhi intezaar hota hai, kabhi ek message
          ka sukoon, kabhi rote hue sone na dena, khud se jyda fikr karna aur humesha humesha pyaar karna . Aur agar zindagi mein kabhi koi pooche ki tumhare saath
          relationship mein aana, woh hello likhna, woh propose karna agar galti
          thi, toh main woh galti har universe, har galaxy, har jahan mein dobara
          karungi.
          <b>Always you. ❤️</b>
        </p>
      </div>
    </section>
  );
};

export default AnniversarySection;
