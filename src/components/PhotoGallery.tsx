import { Camera, Heart } from 'lucide-react';

const photos = [
  { id: 1, caption: 'Us together 💕', rotation: -3 },
  { id: 2, caption: 'Special moment ✨', rotation: 2 },
  { id: 3, caption: 'Forever us 💑', rotation: -2 },
  { id: 4, caption: 'Our adventure 🌟', rotation: 3 },
  { id: 5, caption: 'Making memories 📸', rotation: -1 },
  { id: 6, caption: 'Perfect day 🌸', rotation: 2 },
];

const PhotoGallery = () => {
  return (
    <section className="min-h-screen px-4 py-12">
      <div className="text-center mb-12 animate-fade-in-up">
        <h2 className="text-4xl md:text-5xl font-romantic text-foreground mb-2 flex items-center justify-center gap-3">
          Our Precious Moments <Camera className="w-8 h-8 text-primary" />
        </h2>
        <p className="text-lg text-muted-foreground font-body">
          A collection of our beautiful memories
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="polaroid relative animate-scale-in"
            style={{ 
              '--rotation': `${photo.rotation}deg`,
              animationDelay: `${index * 0.1}s`,
            } as React.CSSProperties}
          >
            {/* Tape effect */}
            <div 
              className="tape"
              style={{ '--tape-rotation': `${photo.rotation * -1}deg` } as React.CSSProperties}
            />
            
            {/* Photo placeholder */}
            <div className="aspect-square bg-gradient-romantic rounded-sm flex items-center justify-center relative overflow-hidden group">
              <Heart className="w-12 h-12 text-primary/40 group-hover:scale-110 transition-transform" />
              
              {/* Overlay for upload hint */}
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="text-sm text-foreground/70 font-body">Add your photo</span>
              </div>
            </div>
            
            {/* Caption */}
            <p className="absolute bottom-2 left-0 right-0 text-center text-sm font-romantic text-foreground/80">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PhotoGallery;
