import { Heart, Mail } from 'lucide-react';
import FloatingHearts from './FloatingHearts';

const LoveLetter = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      <FloatingHearts />
      
      <div className="text-center mb-8 animate-fade-in-up relative z-10">
        <h2 className="text-4xl md:text-5xl font-romantic text-foreground mb-2 flex items-center justify-center gap-3">
          A Letter From My Heart <Mail className="w-8 h-8 text-primary" />
        </h2>
      </div>

      <div className="bg-card rounded-3xl p-6 md:p-10 shadow-card max-w-2xl w-full animate-scale-in relative z-10">
        {/* Decorative hearts */}
        <Heart className="absolute top-4 right-4 w-6 h-6 text-rose-light fill-rose-light animate-pulse-heart" />
        <Heart className="absolute bottom-4 left-4 w-5 h-5 text-lavender fill-lavender animate-float" />
        
        <div className="font-romantic text-foreground text-lg md:text-xl leading-relaxed space-y-4">
          <p className="text-2xl md:text-3xl text-primary mb-6">Dear Love,</p>
          
          <p>
            This journey with you has been the most beautiful adventure of my life. 
            Every moment spent with you feels like a blessing, and I cherish each day we've been together.
          </p>
          
          <p>
            From our first meeting to today, you've filled my life with joy, laughter, and unconditional love. 
            Your smile brightens my darkest days, and your love gives me strength when I need it most.
          </p>
          
          <p>
            As we celebrate another year together, I want you to know that my love for you grows stronger with each passing day.
            You are my best friend, my confidant, and my soulmate.
          </p>
          
          <p>
            Happy Anniversary, my love!
            Here's to many more years of creating beautiful memories together.
          </p>
          
          <div className="pt-6 text-right">
            <p className="text-xl">With all my heart,</p>
            <p className="text-2xl text-primary flex items-center justify-end gap-2 mt-2">
              Me <Heart className="w-5 h-5 fill-primary" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;
