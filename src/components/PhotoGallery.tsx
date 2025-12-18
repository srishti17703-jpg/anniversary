// import { useState, useEffect } from 'react';
// import { Camera, Heart, X, MapPin } from 'lucide-react';

// interface MediaItem {
//   id: number;
//   type: 'photo' | 'video';
//   src: string;
//   caption: string;
//   memory: string;
//   rotation: number;
// }

// interface Trip {
//   name: string;
//   location: string;
//   emoji: string;
//   media: MediaItem[];
// }

// const trips: Trip[] = [
//   // ================= DELHI =================
//   {
//     name: 'Delhi Trip',
//     location: 'Delhi',
//     emoji: '🏛️',
//     media: [
//       {
//         id: 1,
//         type: 'photo',
//         src: '/13.jpeg',
//         caption: 'You & Me Forever 💕',
//         memory: `Mera first movie date with a boy.
// Raat ke andhere mein Delhi ki sadkon par tumhare saath chalna,
// mall ke andar bhaag-bhaag ke photos kheechna,
// sab kuch thoda sa sapne jaisa lag raha tha.

// Ek bucket list bhi complete hui thi —
// movie theatre mein kiss karna aur saath movie dekhna.
// Aur haan, Kuku movie thi na?

// Nahi bhi yaad ho toh koi na,
// kyunki mujhe bhi yaad nahi.
// Mujhe bas tumhara haath yaad hai jo mere upar tha,
// aur tumhari woh sundar aankhein jo bas mere upar thi.`,
//         rotation: -2,
//       },
//       {
//         id: 2,
//         type: 'video',
//         src: '/12.mp4',
//         caption: 'Tum the real dramaebaaz 😆',
//         memory: `Aur Kuku, iss din mujhe pareshan karke kaisa laga tha tumhe?
// Woh moonlight, tum mere godi mein,
// aur tumhare taane, rabba rabba.

// Sach mein, tumhe sharam nahi aati thi?
// Uss din tumne apne bache ko kaafi zyada pareshan kiya tha.

// Par phir bhi yeh meri zindagi ke best days mein se ek tha.
// Jab tum mere saath the,
// aur hum aadhi raat mein bahar ghoom rahe the,
// bas ek dusre ki taang kheechte hue.

// Aur Kuku,
// zara bataana,
// tumhari life ka best moment kaunsa tha?`,
//         rotation: 1,
//       },
//       {
//         id: 3,
//         type: 'photo',
//         src: '/10.jpeg',
//         caption: 'The Perfect Us 💞',
//         memory: `Aache lagte hain na hum dono saath mein, Kuku?
// Mujhe bhi lagta hai.
// I hope hum hamesha aise hi saath rahein,
// aise hi twinning karein,
// jaise idhar kar rahe hain.

// Bas hum dono, ek moment,
// aur woh feeling jo naturally aa gayi thi
// (inn aankhon ki masti mein Mallika ke mastane hazaar the uss din) lol`,
//         rotation: -1,
//       },
//       {
//         id: 4,
//         type: 'photo',
//         src: '/15.jpeg',
//         caption: 'Our First Selfie Together 🤍',
//         memory: `Aur yeh rahi humari sabse pehli selfie.
// Yaad hai na yeh din?
// Uss din tumne mujhe machli banaya tha
// aur main elaichi khareed ke aa gayi thi,
// aur tum bhookh ke maare elaichi kha rahe the.

// Uss din mujhe yeh bhi pata chala
// ki tum kitne sundar ho.
// Tumhare hothon ke paas neeche jo woh chhota sa til hai,
// woh mujhe bahut sundar lagta hai.
// Kuku, tum duniya ke sabse sundar ladke ho.`,
//         rotation: 2,
//       },
//     ],
//   },

//   // ================= HYDERABAD =================
//   {
//     name: 'Hyderabad Trip',
//     location: 'Hyderabad',
//     emoji: '🏰',
//     media: [
//       { id: 5, type: 'photo', src: '/1.jpeg', caption: 'First Click 📸', memory: 'Didn’t know this picture would mean so much later.', rotation: -2 },
//       { id: 6, type: 'photo', src: '/2.jpeg', caption: 'Soft Smiles ☁️', memory: 'The kind of smile that quietly stays with me.', rotation: 1 },
//       { id: 7, type: 'photo', src: '/3.jpeg', caption: 'Golden Hour ✨', memory: 'Everything felt lighter with you there.', rotation: -1 },
//       { id: 8, type: 'photo', src: '/4.jpeg', caption: 'Laughing Without Reason 🤍', memory: 'My favourite kind of happiness.', rotation: 2 },
//       { id: 9, type: 'photo', src: '/5.jpeg', caption: 'Quiet Happiness 🌸', memory: 'Peace isn’t a place, it’s a person.', rotation: -2 },
//       { id: 10, type: 'photo', src: '/6.jpeg', caption: 'Little Things 🍃', memory: 'The smallest moments felt the biggest.', rotation: 1 },
//       { id: 11, type: 'photo', src: '/7.jpeg', caption: 'Just You & Me 💗', memory: 'Nothing fancy, just us being us.', rotation: -1 },
//       { id: 12, type: 'photo', src: '/8.jpeg', caption: 'Warm Evenings 🌙', memory: 'Time slowed down a little here.', rotation: 2 },
//       { id: 13, type: 'photo', src: '/9.jpeg', caption: 'Forever Feeling 💕', memory: 'Some moments quietly promise forever.', rotation: -2 },
//       { id: 14, type: 'video', src: '/11.mp4', caption: 'Moving Memories 🎥', memory: 'Not just a video, a feeling I want to keep.', rotation: 1 },
//     ],
//   },
// ];

// const PhotoGallery = () => {
//   const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

//   // 🔒 lock background scroll only when modal open
//   useEffect(() => {
//     document.body.style.overflow = selectedMedia ? 'hidden' : 'auto';
//     return () => {
//       document.body.style.overflow = 'auto';
//     };
//   }, [selectedMedia]);

//   return (
//     <section className="min-h-screen px-4 py-12 overflow-x-hidden">
//       <div className="text-center mb-12">
//         <h2 className="text-4xl md:text-5xl font-romantic flex justify-center gap-3">
//           Our Precious Moments <Camera />
//         </h2>
//         <p className="text-lg text-muted-foreground">
//           Pieces of us, frozen in time
//         </p>
//       </div>

//       {trips.map((trip) => (
//         <div key={trip.name} className="max-w-6xl mx-auto mb-20">
//           <div className="flex justify-center gap-3 mb-10">
//             <MapPin />
//             <h3 className="text-3xl">{trip.emoji} {trip.name}</h3>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
//             {trip.media.map((item) => (
//               <div
//                 key={item.id}
//                 className="polaroid cursor-pointer"
//                 onClick={() => setSelectedMedia(item)}
//               >
//                 <div className="aspect-square rounded-xl overflow-hidden bg-black/5">
//                   {item.type === 'video'
//                     ? <video src={item.src} muted loop playsInline className="w-full h-full object-cover" />
//                     : <img src={item.src} alt={item.caption} className="w-full h-full object-cover" />
//                   }
//                 </div>
//                 <p className="mt-2 text-center text-sm font-romantic text-foreground/80">
//                   {item.caption}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       ))}

//       {/* ================= MODAL ================= */}
//       {selectedMedia && (
//         <div
//           className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//           onClick={() => setSelectedMedia(null)}
//         >
//           <div
//             className="bg-card rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-card relative max-h-[90vh] overflow-hidden flex flex-col"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <button
//               onClick={() => setSelectedMedia(null)}
//               className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
//             >
//               <X className="w-6 h-6" />
//             </button>

//             {/* SCROLLABLE CONTENT */}
//             <div className="flex-1 overflow-y-auto pr-2">
//               <div className="w-full flex justify-center bg-black/5 rounded-2xl mb-6 p-3">
//                 {selectedMedia.type === 'photo'
//                   ? <img src={selectedMedia.src} className="max-h-[55vh] object-contain rounded-xl" />
//                   : <video src={selectedMedia.src} controls className="max-h-[55vh] rounded-xl" />
//                 }
//               </div>

//               <div className="text-center px-2">
//                 <h4 className="text-2xl font-romantic mb-4">
//                   {selectedMedia.caption}
//                 </h4>
//                 <p className="text-muted-foreground font-body leading-relaxed whitespace-pre-line">
//                   {selectedMedia.memory}
//                 </p>
//               </div>

//               <div className="mt-6 flex justify-center">
//                 <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-heart" />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// };

// export default PhotoGallery;


import { useState, useEffect } from 'react';
import { Camera, Heart, X, MapPin } from 'lucide-react';

interface MediaItem {
  id: number;
  type: 'photo' | 'video';
  src: string;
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
  // ================= DELHI =================
  {
    name: 'Delhi Trip',
    location: 'Delhi',
    emoji: '🏛️',
    media: [
      {
        id: 1,
        type: 'photo',
        src: '/13.jpeg',
        caption: 'You & Me Forever 💕',
        memory: `Mera first movie date with a boy.
Raat ke andhere mein Delhi ki sadkon par tumhare saath chalna,
mall ke andar bhaag-bhaag ke photos kheechna,
sab kuch thoda sa sapne jaisa lag raha tha.

Ek bucket list bhi complete hui thi —
movie theatre mein kiss karna aur saath movie dekhna.
Aur haan, Kuku movie thi na?

Nahi bhi yaad ho toh koi na,
kyunki mujhe bhi yaad nahi.
Mujhe bas tumhara haath yaad hai jo mere upar tha,
aur tumhari woh sundar aankhein jo bas mere upar thi.`,
        rotation: -2,
      },
      {
        id: 2,
        type: 'video',
        src: '/12.mp4',
        caption: 'Tum the real dramaebaaz 😆',
        memory: `Aur Kuku, iss din mujhe pareshan karke kaisa laga tha tumhe?
Woh moonlight, tum mere godi mein,
aur tumhare taane, rabba rabba.

Sach mein, tumhe sharam nahi aati thi?
Uss din tumne apne bache ko kaafi zyada pareshan kiya tha.

Par phir bhi yeh meri zindagi ke best days mein se ek tha.
Jab tum mere saath the,
aur hum aadhi raat mein bahar ghoom rahe the,
bas ek dusre ki taang kheechte hue.

Aur Kuku,
zara bataana,
tumhari life ka best moment kaunsa tha?`,
        rotation: 1,
      },
      {
        id: 3,
        type: 'photo',
        src: '/10.jpeg',
        caption: 'The Perfect Us 💞',
        memory: `Aache lagte hain na hum dono saath mein, Kuku?
Mujhe bhi lagta hai.
I hope hum hamesha aise hi saath rahein,
aise hi twinning karein,
jaise idhar kar rahe hain.

Bas hum dono, ek moment,
aur woh feeling jo naturally aa gayi thi
(inn aankhon ki masti mein Mallika ke mastane hazaar the uss din) lol`,
        rotation: -1,
      },
      {
        id: 4,
        type: 'photo',
        src: '/15.jpeg',
        caption: 'Our First Selfie Together 🤍',
        memory: `Aur yeh rahi humari sabse pehli selfie.
Yaad hai na yeh din?
Uss din tumne mujhe machli banaya tha
aur main elaichi khareed ke aa gayi thi,
aur tum bhookh ke maare elaichi kha rahe the.

Uss din mujhe yeh bhi pata chala
ki tum kitne sundar ho.
Tumhare hothon ke paas neeche jo woh chhota sa til hai,
woh mujhe bahut sundar lagta hai.
Kuku, tum duniya ke sabse sundar ladke ho.`,
        rotation: 2,
      },
    ],
  },

  // ================= HYDERABAD =================
  {
    name: 'Hyderabad Trip',
    location: 'Hyderabad',
    emoji: '🏰',
    media: [
      {
        id: 5,
        type: 'photo',
        src: '/1.jpeg',
        caption: 'Chowmahalla Palace Visit 🏰',
        memory: `Sangmarmar se tum,
aur Taj Mahal se mera amar pyaar — tumhara pyaar, Kuku.

Aur Kuku, tumne jo aesthetic car udhar bech di thi,
kya hua baby uska?
Kahin car ke bajaaye tumhara dil toh nahi tha
jo tumne mujhe muft mein de diya?

Waise muft nahi mila hai bachu,
bahut expensive ho tum.
Bahut saara pyaar lagta hai tumhare liye.`,
        rotation: -2,
      },
      {
        id: 6,
        type: 'photo',
        src: '/2.jpeg',
        caption: 'My Wallpaper 🤍',
        memory: `Yaad hai ek bhaiya-didi ne humari yeh photo kheechi thi?
10 angles se.
Mujhe toh lag raha tha hum centre of attraction hain.

Sach bolun,
tumhare saath reh ke mujhe lagta hai
jaise main kisi movie ki main character hoon,
aur tum mere hero.`,
        rotation: 1,
      },
      {
        id: 7,
        type: 'photo',
        src: '/3.jpeg',
        caption: 'Charminar Mein Hum Do Bandar 🐒',
        memory: `Pata hai,
main apne doston ke saath Charminar dekh bhi nahi paayi thi,
par tumhare saath upar chadhi.

Ek uncle ne humko uncle-aunty bhi bol diya tha.
Thodi si shaadi-shuda wali feeling aayi thi,
aur dil se chaaha
kaash yeh feeling meri sach ho jaaye.

Tumhe yeh biharan kidnap karke
shaadi kar legi bachu.`,
        rotation: -1,
      },
      {
        id: 8,
        type: 'photo',
        src: '/4.jpeg',
        caption: 'Duniya Ki Best Smile 💖',
        memory: `Yeh duniya ki sabse best smile hai.
Meri dhadkan ruk jaati hai
jab bhi main isse dekhti hoon.

I love you so much.`,
        rotation: 2,
      },
      {
        id: 9,
        type: 'photo',
        src: '/5.jpeg',
        caption: 'Red Duo ❤️',
        memory: `Sundar lagte hain na hum?
Mujhe bhi aisa hi lagta hai,
aur mere doston ko bhi.

Thanks to woh chhota ladka,
jisko humne milke fasa diya tha.`,
        rotation: -2,
      },
      {
        id: 10,
        type: 'photo',
        src: '/6.jpeg',
        caption: 'The Most Aesthetic Picture of My Life ✨',
        memory: `Aur yeh rahi
meri zindagi ki sabse aesthetic picture,
jo mere Kuku ne click ki.

Sach batao,
achhe cameraman ho na tum?
Ya phir yeh kahun
tumhe pata hai tumhari Mallika kaise sundar dikhegi.

Sirf wahi log itni sundar tasveer kheech paate hain
jo saamne wale ko sach mein sundar samajhte hain.
I think you find me beautiful, Kuku.

Aww Kuku, cutiepie.
Thank you for this one.`,
        rotation: 1,
      },
      {
        id: 11,
        type: 'photo',
        src: '/7.jpeg',
        caption: 'The Most Handsome Man 😌',
        memory: `Aur yeh rahi humari ek aur movie date.
Yayyy!

Thank you mera diya hua birthday gift pehne ke liye.
Black really suits you, my boy.
The sunshine of my life.`,
        rotation: -1,
      },
      {
        id: 12,
        type: 'photo',
        src: '/8.jpeg',
        caption: 'Sukoon Aur Tum 🤍',
        memory: `Tumhari baahon mein
duniya tham jaati hai, Kuku.`,
        rotation: 2,
      },
      {
        id: 13,
        type: 'photo',
        src: '/9.jpeg',
        caption: 'Forever Feeling 💕',
        memory: `I hope jaise yeh photo hai,
waise hi hum bhi hamesha saath rahein,
aur humara pyaar
waqt ke saath aur badhta jaaye,
kabhi kam na ho.`,
        rotation: -2,
      },
      {
        id: 14,
        type: 'video',
        src: '/11.mp4',
        caption: 'The Gaming Duo 🎮',
        memory: `Aur yeh rahi
meri ek aur bucket list tick hote hue.

Kaisa lag raha hai, Kuku,
state-level table tennis ko buri tarah harate hue?
Lol.

Koi baat nahi,
tumhare saamne toh
main har universe mein haar jaaun.
Tumhare saamne na meri haar hai,
na jeet —
kyunki tum mere apne ho.

Thank you for giving me
such beautiful memories.
Thank you for every effort,
for everything.

Harsh Porwal 🤍`,
        rotation: 1,
      },
    ],
  },
];

const PhotoGallery = () => {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedMedia ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedMedia]);

  return (
    <section className="min-h-screen px-4 py-12 overflow-x-hidden">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-romantic flex justify-center gap-3">
          Our Precious Moments <Camera />
        </h2>
        <p className="text-lg text-muted-foreground">
          Pieces of us, frozen in time
        </p>
      </div>

      {trips.map((trip) => (
        <div key={trip.name} className="max-w-6xl mx-auto mb-20">
          <div className="flex justify-center gap-3 mb-10">
            <MapPin />
            <h3 className="text-3xl">{trip.emoji} {trip.name}</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {trip.media.map((item) => (
              <div
                key={item.id}
                className="polaroid cursor-pointer"
                onClick={() => setSelectedMedia(item)}
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-black/5">
                  {item.type === 'video'
                    ? <video src={item.src} muted loop playsInline className="w-full h-full object-cover" />
                    : <img src={item.src} alt={item.caption} className="w-full h-full object-cover" />
                  }
                </div>
                <p className="mt-2 text-center text-sm font-romantic text-foreground/80">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}

      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <div
            className="bg-card rounded-3xl p-6 md:p-8 max-w-3xl w-full shadow-card relative max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex-1 overflow-y-auto pr-2">
              <div className="w-full flex justify-center bg-black/5 rounded-2xl mb-6 p-3">
                {selectedMedia.type === 'photo'
                  ? <img src={selectedMedia.src} className="max-h-[55vh] object-contain rounded-xl" />
                  : <video src={selectedMedia.src} controls className="max-h-[55vh] rounded-xl" />
                }
              </div>

              <div className="text-center px-2">
                <h4 className="text-2xl font-romantic mb-4">
                  {selectedMedia.caption}
                </h4>
                <p className="text-muted-foreground font-body leading-relaxed whitespace-pre-line">
                  {selectedMedia.memory}
                </p>
              </div>

              <div className="mt-6 flex justify-center">
                <Heart className="w-6 h-6 text-primary fill-primary animate-pulse-heart" />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;

