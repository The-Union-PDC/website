import React from 'react';
import Image from 'next/image';

interface FightersGalleryProps {
  t: any;
}

const galleryImages = [
  "/images/the-union-smoker-fighters-muay-thai-clinch.jpg",
  "/images/the-union-smoker-fighters-fighting-front-sweep.jpg",
  "/images/the-union-gym-wide-angle-mixed-class.jpg",
  "/images/the-union-muay-thai-boxing-gym-mats.jpg",
  "/images/the-union-prefight-kru-blessing-muay-thai-mongkol.jpg",
  "/images/the-union-fight-for-peace-bowing.jpg",
  "/images/the-union-gym-smoker-wai-kru.jpg",
  "/images/the-union-muay-thai-boxing-booster-headgear.jpg",
  "/images/the-union-gym-mat-ringside-ropes.jpg",
  "/images/the-union-gym-boxing-stool-fighting-ring-corner.jpg",
  "/images/the-union-smoker-bunkerd-fairtex-faphimai-coach-big-mike.jpg",
  "/images/the-union-smoker-ringside-spectator-crowd.jpg"
];

// SEO-optimized alt text for gallery images
const galleryAltTexts = [
  "Muay Thai clinch technique training at The Union Gym, showing fighters practicing close-range combat and traditional clinch work in Playa del Carmen",
  "Front sweep technique demonstration at The Union Muay Thai & Boxing Gym, showcasing authentic Golden Era Muay Thai fighting techniques",
  "Mixed-level Muay Thai and Boxing class at The Union Gym, featuring authentic old-school training environment with fighters of all skill levels",
  "Training mats and floor at The Union Muay Thai & Boxing Gym in Playa del Carmen, showing the authentic training space where technique and conditioning are developed",
  "Traditional pre-fight Kru blessing ceremony at The Union Gym, featuring Muay Thai Mongkol headgear and authentic Thai boxing rituals",
  "Fighters bowing before training at The Union Gym, demonstrating respect and honor in traditional Muay Thai and Boxing culture",
  "Wai Kru ceremony at The Union Gym smoker event, showcasing traditional Thai boxing rituals and respect for Muay Thai heritage",
  "Professional Muay Thai and Boxing protective gear at The Union Gym, including Booster headgear and training equipment for safe sparring",
  "Boxing ring view from training mats at The Union Gym, showing the professional fight arena where authentic Muay Thai and Boxing training occurs",
  "Fighter's corner with boxing stool at The Union Gym ring, displaying the authentic old-school training environment for combat sports",
  "Coach Big Mike with legendary Lumpinee Champion Bunkerd Faphimai at The Union Gym, representing authentic Fairtex Muay Thai lineage and expertise",
  "Spectators watching Muay Thai smoker fights at The Union Gym, showcasing the authentic fight culture and community engagement in Playa del Carmen"
];

const FightersGallery: React.FC<FightersGalleryProps> = ({ t }) => {
  return (
    <section id="gallery" className="min-h-screen pb-20 flex items-center bg-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 w-full space-y-12">
        <div className="text-center">
          <h2 className="font-banditos text-6xl md:text-8xl font-bold uppercase tracking-tighter leading-[0.85] mb-4">
            {t.gallery.title}
          </h2>
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="font-teko text-3xl text-accent italic uppercase tracking-widest">
              {t.gallery.subtitle}
            </p>
            <p className="text-xl text-neutral-400 leading-relaxed">
              {t.gallery.description}
            </p>
          </div>
        </div>

        {/* Marquee Gallery Container */}
        <div className="relative flex items-center group">
        <div className="flex animate-marquee-slow whitespace-nowrap">
          {[...Array(2)].flatMap(() => galleryImages).map((img, idx) => {
            const captionIndex = idx % galleryImages.length;
            return (
              <div 
                key={`${img}-${idx}`} 
                className="mx-2 w-[300px] md:w-[450px] aspect-[4/3] bg-neutral-800 overflow-hidden border border-neutral-700 shadow-xl shrink-0 cursor-crosshair relative group/item"
              >
                <Image 
                  src={img} 
                  alt={galleryAltTexts[captionIndex] || "The Union Muay Thai & Boxing Gym training in Playa del Carmen"} 
                  fill
                  sizes="(max-width: 768px) 300px, 450px"
                  className="object-cover transition-all duration-700 scale-100 group-hover/item:scale-110"
                  loading="lazy"
                />
                {/* Caption Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300">
                  <span className="font-teko text-2xl md:text-3xl font-bold uppercase text-white tracking-widest leading-none drop-shadow-md">
                    {t.gallery.captions[captionIndex]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>

      <style>{`
        @keyframes marquee-slow { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        }
        .animate-marquee-slow { 
          animation: marquee-slow 80s linear infinite; 
          display: flex;
        }
        .animate-marquee-slow:hover { 
          animation-play-state: paused; 
        }
      `}</style>
    </section>
  );
};

export default FightersGallery;