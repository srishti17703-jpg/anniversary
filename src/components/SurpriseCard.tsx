import { Gift, Heart, ChevronDown } from 'lucide-react';

interface SurpriseCardProps {
  onReveal: () => void;
}

const SurpriseCard = ({ onReveal }: SurpriseCardProps) => {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4 py-12">
      <button
        onClick={onReveal}
        className="group bg-card rounded-3xl p-8 md:p-12 shadow-card hover:shadow-glow transition-all duration-500 transform hover:scale-105 cursor-pointer text-center max-w-md w-full animate-bounce-soft"
      >
        <div className="relative inline-block mb-6">
          <Gift className="w-16 h-16 text-primary group-hover:animate-wiggle" />
          <Heart className="w-6 h-6 text-rose fill-rose absolute -top-2 -right-2 animate-pulse-heart" />
        </div>
        
        <h3 className="text-3xl md:text-4xl font-romantic text-foreground mb-4">
          Your Anniversary Surprise Awaits!
        </h3>
        
        <p className="text-lg text-muted-foreground font-body mb-6">
          Tap here to reveal
        </p>
        
        <ChevronDown className="w-8 h-8 mx-auto text-primary animate-bounce" />
      </button>
    </section>
  );
};

export default SurpriseCard;
