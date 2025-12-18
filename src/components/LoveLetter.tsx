// import { Heart, Mail } from 'lucide-react';
// import FloatingHearts from './FloatingHearts';

// const LoveLetter = () => {
//   return (
//     <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
//       <FloatingHearts />
      
//       <div className="text-center mb-8 animate-fade-in-up relative z-10">
//         <h2 className="text-4xl md:text-5xl font-romantic text-foreground mb-2 flex items-center justify-center gap-3">
//           A Letter From My Heart <Mail className="w-8 h-8 text-primary" />
//         </h2>
//       </div>

//       <div className="bg-card rounded-3xl p-6 md:p-10 shadow-card max-w-2xl w-full animate-scale-in relative z-10">
//         {/* Decorative hearts */}
//         <Heart className="absolute top-4 right-4 w-6 h-6 text-rose-light fill-rose-light animate-pulse-heart" />
//         <Heart className="absolute bottom-4 left-4 w-5 h-5 text-lavender fill-lavender animate-float" />
        
//         <div className="font-romantic text-foreground text-lg md:text-xl leading-relaxed space-y-4">
//           <p className="text-2xl md:text-3xl text-primary mb-6">Dear Love,</p>
          
//           <p>
//             This journey with you has been the most beautiful adventure of my life. 
//             Every moment spent with you feels like a blessing, and I cherish each day we've been together.
//           </p>
          
//           <p>
//             From our first meeting to today, you've filled my life with joy, laughter, and unconditional love. 
//             Your smile brightens my darkest days, and your love gives me strength when I need it most.
//           </p>
          
//           <p>
//             As we celebrate another year together, I want you to know that my love for you grows stronger with each passing day.
//             You are my best friend, my confidant, and my soulmate.
//           </p>
          
//           <p>
//             Happy Anniversary, my love!
//             Here's to many more years of creating beautiful memories together.
//           </p>
          
//           <div className="pt-6 text-right">
//             <p className="text-xl">With all my heart,</p>
//             <p className="text-2xl text-primary flex items-center justify-end gap-2 mt-2">
//               Me <Heart className="w-5 h-5 fill-primary" />
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default LoveLetter;


import { Heart, Mail } from 'lucide-react';
import FloatingHearts from './FloatingHearts';

const LoveLetter = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      <FloatingHearts />

      {/* Heading */}
      <div className="text-center mb-8 animate-fade-in-up relative z-10">
        <h2 className="text-4xl md:text-5xl font-romantic text-foreground mb-2 flex items-center justify-center gap-3">
          To My Kuku <Mail className="w-8 h-8 text-primary" />
        </h2>
      </div>

      {/* Letter Card */}
      <div className="relative max-w-3xl w-full animate-scale-in z-10 rounded-3xl overflow-hidden shadow-card">
        
        {/* Background image */}
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: "url('/8.jpeg')",
            opacity: 0.7, // 🔽 image opacity
          }}
        />

        {/* White overlay for readability */}
        <div className="absolute inset-0 bg-white/70" />

        {/* Decorative hearts */}
        <Heart className="absolute top-4 right-4 w-6 h-6 text-rose-light fill-rose-light animate-pulse-heart z-10" />
        <Heart className="absolute bottom-4 left-4 w-5 h-5 text-lavender fill-lavender animate-float z-10" />

        {/* Letter content */}
        <div className="relative p-6 md:p-10 font-romantic text-foreground text-lg md:text-xl leading-relaxed space-y-4 z-10">
          
          <p className="text-2xl md:text-3xl text-primary mb-6">
            Dear Harsh,
          </p>

          <p>
            Tum meri life ki sabse precious cheez ho. Main kehti hoon na,
            main apne Nanu se sabse zyada pyaar karti hoon, phir Mumma aur Nani,
            aur ab… tum.
          </p>

          <p>
            Tumne mujhe bahut kuch sikhaya hai — unconditionally pyaar karna,
            strong banna aur khud par bharosa karna, aur apni family ko
            importance dena. Jab se tum meri life mein aaye ho, mujhe
            chhoti-chhoti cheezon ki value samajh aayi hai.
          </p>

          <p>
            Mujhe yeh pata chala ki jo pyaar karte hain, woh hamesha tumhara
            bhala chahte hain, khud se zyada tumhe upar rakhte hain, har
            mushkil mein saath dete hain aur hamesha motivate karte hain.
            Chahe khud ke paas paise ho ya na ho, meri ek smile ke liye sab
            kuch luta dete hain.
          </p>

          <p>
            Tum bilkul perfect bhi nahi ho, kuku… aur na hi main ek perfect
            girlfriend hoon. Par tum ek bahut achhe insaan ho. Tum jis bhi
            insaan ki life mein jaoge, woh hamesha grateful rahega. It is an
            honor to be your girlfriend, Harsh Porwal.
          </p>

          <p>
            Mujhe kabhi-kabhi yakeen nahi hota ki meri kismat itni achhi hai ki
            mujhe tum jaisa ladka mila. Shayad meri kismat mein jo sabse achhi
            cheez likhi thi, uska naam Harsh Porwal tha.
          </p>

          <p>
            Mujhe pata hai tum future ke baare mein zyada nahi sochte, par main
            hamesha sochti hoon. Main hamesha koshish karti hoon ki main tumhare
            aur paas aati rahoon, tumhari strength banoon, tumhari uljhi hui
            life ka suljhaav banoon, woh sukoon banoon jo tum dhoondhte ho, aur
            woh roshni banoon jo tum chahte ho.
          </p>

          <p>
            Bas mera kuku hamesha hasta rahe, kyunki jab tum haste ho, toh
            maano koi sunflower khil jata hai.
          </p>

          <div className="pt-6 text-right">
            <p className="text-xl">With all my heart,</p>
            <p className="text-2xl text-primary flex items-center justify-end gap-2 mt-2">
              Mallika <Heart className="w-5 h-5 fill-primary" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveLetter;

