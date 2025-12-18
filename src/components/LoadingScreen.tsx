import { Heart } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-gradient-romantic flex flex-col items-center justify-center z-50">
      <div className="relative">
        <Heart 
          className="w-20 h-20 text-primary fill-primary animate-heartbeat" 
        />
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
      </div>
      
      <p className="mt-8 text-2xl font-romantic text-foreground">
        Loading our love story…
      </p>
      
      <div className="flex gap-2 mt-4">
        <span className="w-3 h-3 bg-primary rounded-full typing-dot" />
        <span className="w-3 h-3 bg-primary rounded-full typing-dot" />
        <span className="w-3 h-3 bg-primary rounded-full typing-dot" />
      </div>
    </div>
  );
};

export default LoadingScreen;
