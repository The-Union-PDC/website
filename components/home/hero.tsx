import React, { useState } from 'react';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';

interface HeroProps {
  t: any;
  scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ t, scrollToSection }) => {
  const [showEmailToast, setShowEmailToast] = useState(false);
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
        <h1 
          className="font-banditos text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-6 uppercase drop-shadow-2xl max-w-5xl mx-auto animate-fade-in-up-delay-1"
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
        </h1>
        
        <p 
          className="font-teko text-2xl md:text-4xl text-white uppercase tracking-wider mb-12 drop-shadow-lg font-bold animate-fade-in-up-delay-2"
        >
          {t.hero.subtitle}
        </p>
        
        <div 
          className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in-up-delay-3"
        >
          <a 
            href="mailto:theunionpdc@gmail.com?subject=Book%20A%20Session&body=Hello,%20I%20would%20like%20to%20book%20a%20session%20at%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
            onClick={(e) => {
              const email = 'theunionpdc@gmail.com';
              const subject = encodeURIComponent('Book A Session');
              const body = encodeURIComponent('Hello, I would like to book a session at The Union Muay Thai & Boxing Gym.');
              const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
              
              // Try to open mailto: link
              try {
                window.location.href = mailtoLink;
                
                // Show email address in toast after a delay (in case mailto: doesn't work)
                setTimeout(() => {
                  setShowEmailToast(true);
                  // Copy to clipboard as backup
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(email).catch(() => {});
                  }
                  // Hide toast after 4 seconds
                  setTimeout(() => setShowEmailToast(false), 4000);
                }, 500);
              } catch (error) {
                // Show email if mailto: fails
                setShowEmailToast(true);
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(email).catch(() => {});
                }
                setTimeout(() => setShowEmailToast(false), 4000);
              }
            }}
            className="group bg-muay-red hover:bg-muay-red/90 text-white min-w-[280px] h-[72px] rounded-sm font-teko text-3xl uppercase tracking-wide transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95"
          >
            <Mail className="w-7 h-7" />
            {t.hero.bookCta}
          </a>
          {/* Email Toast Notification */}
          {showEmailToast && (
            <div className="fixed top-24 right-4 bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-white font-teko text-sm uppercase">Email:</p>
                  <p className="text-accent font-bold text-lg">theunionpdc@gmail.com</p>
                  <p className="text-neutral-400 text-xs mt-1">(Copied to clipboard)</p>
                </div>
              </div>
            </div>
          )}
          <button 
            onClick={() => scrollToSection('location')} 
            className="bg-white/10 backdrop-blur-md border-2 border-white/40 hover:bg-white hover:text-black text-white min-w-[280px] h-[72px] rounded-sm font-teko text-3xl uppercase transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <MapPin className="w-7 h-7" />
            {t.hero.dropInCta}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;