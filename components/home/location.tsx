import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { MapPin, ExternalLink, Phone } from 'lucide-react';

interface LocationProps { t: any; }

const Location: React.FC<LocationProps> = ({ t }) => {
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only load map when user scrolls near it (Intersection Observer)
    if (!mapContainerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Load map when it's 200px away from viewport (preload for smooth UX)
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 200) {
            setShouldLoadMap(true);
            observer.disconnect(); // Stop observing once loaded
          }
        });
      },
      {
        rootMargin: '200px', // Start loading 200px before it's visible
        threshold: 0.01,
      }
    );

    observer.observe(mapContainerRef.current);

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.7866854148606!2d-87.06568800000001!3d20.637549900000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e432a457eb31f%3A0x902c9ed8033637bf!2sTHE%20UNION!5e0!3m2!1sen!2smx!4v1766532322522!5m2!1sen!2smx";

  return (
    <section id="location" className="min-h-screen pb-20 flex items-center bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Left Column: Title, Address Info, and Mural Image */}
        <div className="space-y-8">
          <div>
            <h2 className="font-banditos text-6xl md:text-7xl font-bold mb-4 uppercase tracking-tighter leading-[0.9]">
              {t.location.title}
            </h2>
            <div className="space-y-4 mb-6">
              <div className="flex gap-4 items-start">
                <MapPin className="w-6 h-6 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold uppercase text-white font-banditos">
                    {t.location.addressTitle.split(/(&)/i).map((part: string, i: number) => {
                      if (part.trim() === '&') {
                        return <span key={i} className="font-teko">{part}</span>;
                      }
                      return part;
                    })}
                  </h3>
                  <p className="text-xl text-neutral-300 leading-tight font-bold">{t.location.addressBody}</p>
                </div>
              </div>
              <p className="text-lg text-neutral-400 border-l-2 border-neutral-700 pl-6 italic">
                {t.location.description}
              </p>
            </div>
          </div>
          
          <div className="relative group overflow-hidden rounded shadow-2xl border border-neutral-700">
            <div className="relative aspect-[16/10] w-full bg-neutral-800">
              <Image 
                src="/images/the-union-exterior-parking-entrance-tiger-mural.jpg" 
                alt="The Union Muay Thai & Boxing Gym exterior entrance on 10th Avenue in Playa del Carmen, featuring iconic tiger mural street art and authentic old-school gym facade in Zazil-ha neighborhood" 
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-all duration-1000 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            
            {/* Image Overlay Caption - Skewed Box Style at Bottom Left */}
            <div className="absolute bottom-8 left-6 bg-accent px-6 py-2 font-teko text-2xl font-bold uppercase skew-x-[-12deg] shadow-2xl text-white z-10">
              {t.location.imageCaption}
            </div>

            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black via-black/40 to-transparent h-24 pointer-events-none"></div>
          </div>
        </div>

        {/* Right Column: Google Map and Buttons */}
        <div className="space-y-6 flex flex-col justify-end">
          <div 
            ref={mapContainerRef}
            className="relative aspect-video lg:aspect-square w-full bg-neutral-950 overflow-hidden rounded shadow-2xl border border-neutral-700 group"
          >
            {shouldLoadMap ? (
              <iframe 
                src={mapEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade" 
                title="The Union Location"
              />
            ) : (
              // Placeholder until map loads
              <div className="w-full h-full flex items-center justify-center bg-neutral-900">
                <div className="text-center space-y-4 p-8">
                  <MapPin className="w-12 h-12 text-accent mx-auto" />
                  <p className="text-neutral-400 font-teko text-lg uppercase">
                    {t.location.title}
                  </p>
                  <p className="text-neutral-500 text-sm">
                    Map loading...
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://maps.google.com/maps?ll=20.63755,-87.065688&z=16&t=m&hl=en&gl=MX&mapclient=embed&cid=10388853091040901055" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-1 bg-white text-black min-h-[64px] px-8 py-4 rounded font-teko text-2xl font-bold uppercase hover:bg-neutral-200 transition-colors flex items-center gap-3 justify-center"
            >
              <ExternalLink className="w-6 h-6" />
              {t.location.ctaMaps}
            </a>
            <a 
              href="https://wa.me/529841474454" 
              className="flex-1 bg-neutral-800 text-white min-h-[64px] px-8 py-4 rounded font-teko text-2xl font-bold uppercase hover:bg-neutral-700 transition-colors flex items-center gap-3 justify-center border border-neutral-700"
            >
              <Phone className="w-6 h-6" />
              {t.location.ctaWhatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;