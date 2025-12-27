import React from 'react';
import Image from 'next/image';

interface AboutProps {
  t: any;
}

const About: React.FC<AboutProps> = ({ t }) => {
  return (
    <section id="about" className="min-h-screen pb-20 flex items-center bg-neutral-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-stretch">
        
        {/* Left Column: Narrative Content */}
        <div className="flex flex-col justify-between">
          <h2 className="font-banditos text-4xl md:text-6xl font-bold leading-tight uppercase tracking-tighter mb-4">
            {t.about.title.split(/(the union|loco fighters|pepe's fighting team)/i).map((part: string, i: number) => {
              const lower = part.toLowerCase();
              if (lower === 'the union') {
                return <span key={i} className="font-banditos text-muay-red">{part}</span>;
              }
              if (lower === 'loco fighters') {
                return <span key={i} className="text-muay-red">{part}</span>;
              }
              if (lower === "pepe's fighting team") {
                // Handle apostrophe separately for Pepe's - render with Teko font
                const parts = part.split(/'/);
                return (
                  <span key={i} className="text-muay-red">
                    {parts[0]}
                    <span className="font-teko">'</span>
                    {parts[1]}
                  </span>
                );
              }
              return part;
            })}
          </h2>
          
          <div className="space-y-4 text-base md:text-lg text-neutral-300 leading-relaxed">
            <p className="border-l-4 border-accent pl-6 py-2">
              <strong className="text-white font-bold">
                {t.about.p1}
              </strong>
            </p>
            <p>
              {t.about.p2.split('Playa del Carmen').map((part: string, i: number, arr: string[]) => (
                <span key={i}>{part}{i < arr.length - 1 && <span className="text-accent font-bold">Playa del Carmen</span>}</span>
              ))}
            </p>
            <p>
              {t.about.p3.split(/(golden era)/i).map((part: string, i: number) => (
                <span key={i} className={part.toLowerCase() === 'golden era' ? 'text-white font-bold underline decoration-accent' : ''}>{part}</span>
              ))}
            </p>
            <p>
              {t.about.p4.split(/(miguel 'big mike' valdez)/i).map((part: string, i: number) => (
                <span key={i} className={part.toLowerCase().includes("miguel 'big mike' valdez") ? 'text-white font-bold underline decoration-accent' : ''}>{part}</span>
              ))}
            </p>
          </div>
        </div>

        {/* Right Column: Key Team Image */}
        <div className="relative group lg:h-full">
          <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
          <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full bg-neutral-900 overflow-hidden border border-neutral-800 shadow-2xl rounded">
            <Image 
              src="/images/the-union-smoker-bunkerd-fairtex-faphimai-coach-big-mike.jpg" 
              alt="Coach Miguel 'Big Mike' Valdez with legendary Lumpinee Champion Bunkerd Faphimai at The Union Muay Thai & Boxing Gym, showcasing authentic Fairtex Muay Thai lineage and Golden Era training expertise" 
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-all duration-1000 scale-100 group-hover:scale-105"
              loading="lazy"
            />
            
            {/* Legend Tag - Skewed Box Style at Bottom Left */}
            <div className="absolute bottom-8 left-6 bg-accent px-6 py-2 font-teko text-2xl font-bold uppercase skew-x-[-12deg] shadow-2xl text-white z-10">
              {t.about.caption}
            </div>
            
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-8 h-32 pointer-events-none"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;