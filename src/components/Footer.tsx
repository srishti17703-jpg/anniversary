import { useState, useRef, useEffect } from 'react';
import { Heart, Music, Music2 } from 'lucide-react';

const Footer = () => {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element with a romantic royalty-free music URL
    // audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
      audioRef.current = new Audio('/tose-naina.weba');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.log);
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  return (
    <footer className="py-12 px-4 text-center relative">
      <div className="max-w-md mx-auto">
        {/* Music toggle */}
        <button
          onClick={toggleMusic}
          className="mb-6 p-4 rounded-full bg-card shadow-card hover:shadow-glow transition-all duration-300 group"
          aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
        >
          {isMusicPlaying ? (
            <Music2 className="w-8 h-8 text-primary animate-pulse" />
          ) : (
            <Music className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
          )}
        </button>
        
        <p className="text-sm text-muted-foreground mb-2 font-body">
          {isMusicPlaying ? '🎵 Music playing...' : 'Tap to play background music'}
        </p>

        {/* Made with love */}
        <p className="text-lg font-romantic text-foreground flex items-center justify-center gap-2 mt-8">
          Made with <Heart className="w-5 h-5 text-primary fill-primary animate-heartbeat" /> for you
        </p>
      </div>
    </footer>
  );
};

export default Footer;
