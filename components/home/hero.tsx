import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { MessageCircle, MapPin } from 'lucide-react';

interface HeroProps {
  t: any;
  scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ t, scrollToSection }) => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-neutral-950">
      {/* Background Container */}
      <div className="absolute inset-0 z-0 bg-neutral-950">
        <Image 
          src="/images/the-union-muay-thai-boxing-gym-hero.jpg" 
          alt="Old-school Muay Thai and Boxing training floor at The Union Gym in Playa del Carmen, featuring authentic Golden Era training environment with professional boxing cage" 
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
          fetchPriority="high"
          style={{
            objectPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 z-10"></div>
      </div>
      
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ delay: 0.1 }} 
          className="font-banditos text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 uppercase drop-shadow-2xl max-w-5xl mx-auto"
        >
          {(() => {
            const title = t.hero.title;
            // Handle Spanish: Split at "GIMNASIO DE" to create line break after it
            const gimnasioIndex = title.toUpperCase().indexOf('GIMNASIO DE');
            if (gimnasioIndex !== -1) {
              const firstPart = title.substring(0, gimnasioIndex + 'GIMNASIO DE'.length);
              const secondPart = title.substring(gimnasioIndex + 'GIMNASIO DE'.length);
              
              return (
                <>
                  {firstPart.split(/(the union)/i).map((part: string, i: number) => {
                    const lower = part.toLowerCase().trim();
                    if (!part) return null;
                    if (lower === 'the union') {
                      return <span key={i} className="font-banditos text-muay-red">{part}</span>;
                    }
                    return <span key={i} className="text-white">{part}</span>;
                  })}
                  <br />
                  {secondPart.split(/(&)/i).map((part: string, i: number) => {
                    if (part.trim() === '&') {
                      return <span key={i} className="font-teko text-white">{part}</span>;
                    }
                    return <span key={i} className="text-white">{part}</span>;
                  })}
                </>
              );
            }
            // Handle English: Split at "MUAY THAI" to create line break after it
            const muayThaiIndex = title.toUpperCase().indexOf('MUAY THAI');
            if (muayThaiIndex !== -1) {
              const firstPart = title.substring(0, muayThaiIndex + 'MUAY THAI'.length);
              const secondPart = title.substring(muayThaiIndex + 'MUAY THAI'.length);
              
              return (
                <>
                  {firstPart.split(/(the union|muay thai)/i).map((part: string, i: number) => {
                    const lower = part.toLowerCase().trim();
                    if (!part) return null;
                    if (lower === 'the union') {
                      return <span key={i} className="font-banditos text-muay-red">{part}</span>;
                    }
                    if (lower === 'muay thai') {
                      return <span key={i} className="text-white">{part}</span>;
                    }
                    return <span key={i} className="text-white">{part}</span>;
                  })}
                  <br />
                  {secondPart.split(/(&)/i).map((part: string, i: number) => {
                    if (part.trim() === '&') {
                      return <span key={i} className="font-teko text-white">{part}</span>;
                    }
                    return <span key={i} className="text-white">{part}</span>;
                  })}
                </>
              );
            }
            // Fallback to original logic
            return title.split(/(the union|&)/i).map((part: string, i: number) => {
              const lower = part.toLowerCase().trim();
              if (!part) return null;
              if (lower === 'the union') {
                return <span key={i} className="font-banditos text-muay-red">{part}</span>;
              }
              if (part.trim() === '&') {
                return <span key={i} className="font-teko text-white">{part}</span>;
              }
              return <span key={i} className="text-white">{part}</span>;
            });
          })()}
        </motion.h1>
        
        <motion.p 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ delay: 0.15 }} 
          className="font-teko text-2xl md:text-4xl text-white uppercase tracking-wider mb-12 drop-shadow-lg font-bold"
        >
          {t.hero.subtitle}
        </motion.p>
        
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ delay: 0.2 }} 
          className="flex flex-col sm:flex-row gap-5 justify-center"
        >
          <a 
            href="https://wa.me/529841474454" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group bg-muay-red hover:bg-muay-red/90 text-white min-w-[280px] h-[72px] rounded-sm font-teko text-3xl uppercase tracking-wide transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95"
          >
            <MessageCircle className="w-7 h-7" />
            {t.hero.bookCta}
          </a>
          <button 
            onClick={() => scrollToSection('location')} 
            className="bg-white/10 backdrop-blur-md border-2 border-white/40 hover:bg-white hover:text-black text-white min-w-[280px] h-[72px] rounded-sm font-teko text-3xl uppercase transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <MapPin className="w-7 h-7" />
            {t.hero.dropInCta}
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;