import React, { useState } from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Review } from '@/app/data/types';

interface SocialProofProps {
  t: any;
  reviews: Review[];
}

const SocialProof: React.FC<SocialProofProps> = ({ t, reviews }) => {
  // Track failed image loads per review
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());
  
  const handleImageError = (reviewId: number, idx: number) => {
    const key = `${reviewId}-${idx}`;
    setFailedImages(prev => new Set(prev).add(key));
  };
  return (
    <section id="reviews" className="bg-neutral-900 border-t border-neutral-800 overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full min-h-[600px] max-h-[1600px]">
        
        {/* Left Column: Text & Ratings (1/3) */}
        <div className="lg:w-1/3 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-neutral-950 border-r border-neutral-800 z-20">
          <div className="space-y-6">
            <h2 className="font-banditos text-6xl font-bold uppercase leading-[0.85] tracking-tighter">
              <span className={t.socialProof.title.includes('5 Estrellas') || t.socialProof.title.includes('5-Stars') ? 'text-muay-red block' : 'text-white block'}>
                {t.socialProof.title}
              </span>
              {t.socialProof.titleLine2 && (
                <span className="text-white block">
                  {t.socialProof.titleLine2.split(/(\+)/).map((part: string, i: number) => {
                    if (part === '+') {
                      return <span key={i} className="font-teko text-white">{part}</span>;
                    }
                    return part;
                  })}
                </span>
              )}
              {t.socialProof.titleLine3 && (
                <span className="text-white block">
                  {t.socialProof.titleLine3.split(/(\+)/).map((part: string, i: number) => {
                    if (part === '+') {
                      return <span key={i} className="font-teko text-white">{part}</span>;
                    }
                    return part;
                  })}
                </span>
              )}
            </h2>
            <p className="font-teko text-3xl text-muay-red italic uppercase tracking-widest">
              {t.socialProof.subtitle}
            </p>
            
            <div className="pt-8 border-t border-neutral-800">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 font-teko text-xl md:text-2xl tracking-widest font-bold text-neutral-400">
                 <a href="https://share.google/j3kfylytwcjeZiCxV" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">GOOGLE</a>
                 <a href="https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">TRIPADVISOR</a>
                 <a href="https://web.facebook.com/theunionmuaythaiboxing/reviews" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">FACEBOOK</a>
                 <a href="https://www.yelp.com/biz/the-union-muay-thai-y-boxing-gym-playa-del-carmen" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors flex items-center gap-2">YELP</a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Infinite Scroll Reviews (2/3) with Background Image */}
        <div className="lg:w-2/3 relative flex items-center overflow-hidden py-16 lg:py-0">
          {/* Background Image Layer */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="/images/the-union-smoker-ringside-spectator-crowd.jpg" 
              alt="Spectators watching Muay Thai smoker fights at The Union Gym in Playa del Carmen, showcasing authentic fight culture and community engagement at the gym" 
              fill
              sizes="67vw"
              className="object-cover opacity-40"
              loading="lazy"
            />
            {/* Dark Overlay/Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-900/80 to-neutral-900/90"></div>
          </div>

          {/* Gradient Masks for edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-neutral-950 to-transparent z-10 pointer-events-none hidden lg:block"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-neutral-900 to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex animate-marquee whitespace-nowrap z-10 relative">
            {[...reviews, ...reviews, ...reviews, ...reviews].map((review, idx) => (
              <div key={`${review.id}-${idx}`} className="mx-4 w-72 md:w-80 bg-neutral-950/80 backdrop-blur-sm p-8 border-t-4 border-accent shadow-2xl shrink-0 text-left whitespace-normal flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-neutral-700 flex-shrink-0 bg-neutral-800 flex items-center justify-center">
                      {review.imageUrl && !failedImages.has(`${review.id}-${idx}`) ? (
                        // Try to load the profile image
                        <img
                          src={review.imageUrl}
                          alt={`${review.name} profile`}
                          className="w-full h-full object-cover"
                          onError={() => handleImageError(review.id, idx)}
                          onLoad={(e) => {
                            // Verify image actually loaded
                            const img = e.currentTarget;
                            if (img.naturalWidth === 0 || img.naturalHeight === 0) {
                              handleImageError(review.id, idx);
                            }
                          }}
                        />
                      ) : (
                        // Fallback: Show Union logo if image failed or no image URL
                        <Image
                          src="/images/the-union-muay-thai-boxing-gym-logo.jpg"
                          alt="The Union Logo"
                          width={48}
                          height={48}
                          className="w-full h-full object-contain p-1"
                        />
                      )}
                    </div>
                    <div>
                      <h3 className="font-teko text-xl font-bold uppercase text-white">{review.name}</h3>
                      <div className="flex gap-1 text-accent">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-neutral-300 italic mb-6 leading-relaxed text-lg">&quot;{review.text}&quot;</p>
                </div>
                <div className="text-sm uppercase tracking-[0.2em] font-bold font-teko mt-auto">
                  {review.reviewUrl ? (
                    <a
                      href={review.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-500 hover:text-accent transition-colors"
                    >
                      {review.platform.toUpperCase()}
                    </a>
                  ) : (
                    <span className="text-neutral-500">{review.platform.toUpperCase()}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee { 
          0% { transform: translateX(0); } 
          100% { transform: translateX(-50%); } 
        }
        .animate-marquee { 
          animation: marquee 40s linear infinite; 
          display: flex;
        }
        .animate-marquee:hover { 
          animation-play-state: paused; 
        }
      `}</style>
    </section>
  );
};

export default SocialProof;