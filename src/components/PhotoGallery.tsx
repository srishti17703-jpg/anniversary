import { useState } from 'react';
import { Camera, Heart, Play, X, MapPin } from 'lucide-react';

interface MediaItem {
  id: number;
  type: 'photo' | 'video';
  caption: string;
  memory: string;
  rotation: number;
}

interface Trip {
  name: string;
  location: string;
  emoji: string;
  media: MediaItem[];
}

const trips: Trip[] = [
  {
    name: 'Delhi Trip',
    location: 'Delhi',
    emoji: '🏛️',
    media: [
      { id: 1, type: 'photo', caption: 'India Gate 💕', memory: 'Our first trip together! The lights at India Gate were magical, but nothing compared to your smile that night.', rotation: -3 },
      { id: 2, type: 'photo', caption: 'Qutub Minar ✨', memory: 'You were so excited to see this! I remember how you held my hand tight while climbing those stairs.', rotation: 2 },
      { id: 3, type: 'photo', caption: 'Lotus Temple 🌸', memory: 'The peace and serenity of this place... just like how I feel when I\'m with you.', rotation: -2 },
      { id: 4, type: 'photo', caption: 'Street Food Date 🍜', memory: 'We tried so many things! Your face when you ate that spicy golgappa was priceless!', rotation: 3 },
    ],
  },
  {
    name: 'Hyderabad Trip',
    location: 'Hyderabad',
    emoji: '🏰',
    media: [
      { id: 5, type: 'photo', caption: 'Charminar 💑', memory: 'Standing under Charminar with you felt like a dream. The bangles I bought for you still sparkle!', rotation: -1 },
      { id: 6, type: 'photo', caption: 'Biryani Date 🍛', memory: 'Best biryani ever! But honestly, any meal with you becomes special.', rotation: 2 },
      { id: 7, type: 'video', caption: 'Hussain Sagar 🌅', memory: 'That sunset boat ride... you looked so beautiful with the golden light on your face.', rotation: -3 },
      { id: 8, type: 'photo', caption: 'Golconda Fort 🏰', memory: 'We got lost together but found so many beautiful moments. Just like our journey in life!', rotation: 1 },
      { id: 9, type: 'video', caption: 'Night Walk 🌙', memory: 'Walking through the old city at night, hand in hand. These moments are forever in my heart.', rotation: -2 },
      { id: 10, type: 'photo', caption: 'Together Forever 💞', memory: 'Every trip with you becomes an adventure. Can\'t wait for more!', rotation: 2 },
    ],
  },
];

const PhotoGallery = () => {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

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

      {/* Trip Sections */}
      {trips.map((trip, tripIndex) => (
        <div key={trip.name} className="max-w-5xl mx-auto mb-16">
          {/* Trip Header */}
          <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in-up">
            <MapPin className="w-6 h-6 text-primary" />
            <h3 className="text-2xl md:text-3xl font-romantic text-foreground">
              {trip.emoji} {trip.name}
            </h3>
            <span className="text-muted-foreground font-body">({trip.location})</span>
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trip.media.map((item, index) => (
              <div
                key={item.id}
                className="polaroid relative animate-scale-in cursor-pointer group"
                style={{
                  '--rotation': `${item.rotation}deg`,
                  animationDelay: `${(tripIndex * 0.5) + (index * 0.1)}s`,
                } as React.CSSProperties}
                onClick={() => setSelectedMedia(item)}
              >
                {/* Tape effect */}
                <div
                  className="tape"
                  style={{ '--tape-rotation': `${item.rotation * -1}deg` } as React.CSSProperties}
                />

                {/* Photo/Video placeholder */}
                <div className="aspect-square bg-gradient-romantic rounded-sm flex items-center justify-center relative overflow-hidden">
                  {item.type === 'video' ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="absolute inset-0 bg-foreground/10" />
                      <Play className="w-12 h-12 text-primary fill-primary/30 group-hover:scale-110 transition-transform z-10" />
                    </div>
                  ) : (
                    <Heart className="w-12 h-12 text-primary/40 group-hover:scale-110 transition-transform" />
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-sm text-foreground/70 font-body">
                      {item.type === 'video' ? 'Add video' : 'Add photo'}
                    </span>
                  </div>

                  {/* Video badge */}
                  {item.type === 'video' && (
                    <div className="absolute top-2 right-2 bg-primary/80 text-primary-foreground text-xs px-2 py-1 rounded-full font-body">
                      Video
                    </div>
                  )}
                </div>

                {/* Caption */}
                <p className="absolute bottom-2 left-0 right-0 text-center text-sm font-romantic text-foreground/80">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Memory Modal */}
      {selectedMedia && (
        <div
          className="fixed inset-0 bg-foreground/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="bg-card rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-card animate-scale-in relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Media placeholder */}
            <div className="aspect-video bg-gradient-romantic rounded-xl flex items-center justify-center mb-6">
              {selectedMedia.type === 'video' ? (
                <Play className="w-16 h-16 text-primary fill-primary/30" />
              ) : (
                <Heart className="w-16 h-16 text-primary/40" />
              )}
            </div>

            {/* Caption */}
            <h4 className="text-2xl font-romantic text-foreground mb-4 flex items-center gap-2">
              {selectedMedia.caption}
            </h4>

            {/* Memory text */}
            <div className="bg-rose-light/20 rounded-xl p-4">
              <p className="text-sm font-body text-muted-foreground mb-2">💭 Memory:</p>
              <p className="font-body text-foreground leading-relaxed">
                {selectedMedia.memory}
              </p>
            </div>

            <div className="mt-6 flex justify-center">
              <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-heart" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;