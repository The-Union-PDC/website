import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Mail, MapPin, Copy, Check, X, ExternalLink } from 'lucide-react';

interface HeroProps {
  t: any;
  scrollToSection: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ t, scrollToSection }) => {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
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
      
      <div className="relative z-30 text-center px-4 max-w-6xl mx-auto">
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
              e.preventDefault(); // Prevent default link behavior to avoid double-triggering mailto:
              
              const email = 'theunionpdc@gmail.com';
              const subject = encodeURIComponent('Book A Session');
              const body = encodeURIComponent('Hello, I would like to book a session at The Union Muay Thai & Boxing Gym.');
              const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
              
              // Try to open mailto: link first
              try {
                window.location.href = mailtoLink;
              } catch (error) {
                // Silent fallback
              }
              
              // Show modal after a short delay (in case mailto: doesn't work)
              setTimeout(() => {
                setShowEmailModal(true);
                // Copy to clipboard automatically
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(email).then(() => {
                    // Clear any existing timeout before setting new one
                    if (copyTimeoutRef.current) {
                      clearTimeout(copyTimeoutRef.current);
                    }
                    setEmailCopied(true);
                    copyTimeoutRef.current = setTimeout(() => setEmailCopied(false), 2000);
                  }).catch(() => {});
                }
              }, 300);
            }}
            className="group bg-muay-red hover:bg-muay-red/90 text-white min-w-[280px] h-[72px] rounded-sm font-teko text-3xl uppercase tracking-wide transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95 relative z-30"
          >
            <Mail className="w-7 h-7" />
            {t.hero.bookCta}
          </a>
          {/* Email Modal */}
          {showEmailModal && (
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
              style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
              onClick={() => setShowEmailModal(false)}
            >
              <div 
                className="bg-neutral-900 border border-neutral-700 rounded-lg p-6 max-w-md w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-teko text-2xl uppercase text-white">Contact Us</h3>
                  <button
                    onClick={() => setShowEmailModal(false)}
                    className="text-neutral-400 hover:text-white transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-neutral-800 rounded-lg p-4 border border-neutral-700">
                    <p className="text-neutral-400 font-teko text-sm uppercase mb-2">Email Address:</p>
                    <div className="flex items-center gap-2">
                      <p className="text-accent font-bold text-lg flex-1">theunionpdc@gmail.com</p>
                      <button
                        onClick={() => {
                          if (navigator.clipboard) {
                            navigator.clipboard.writeText('theunionpdc@gmail.com').then(() => {
                              // Clear any existing timeout before setting new one
                              if (copyTimeoutRef.current) {
                                clearTimeout(copyTimeoutRef.current);
                              }
                              setEmailCopied(true);
                              copyTimeoutRef.current = setTimeout(() => setEmailCopied(false), 2000);
                            }).catch(() => {});
                          }
                        }}
                        className="bg-neutral-700 hover:bg-neutral-600 p-2 rounded transition-colors"
                        aria-label="Copy email"
                      >
                        {emailCopied ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-white" />
                        )}
                      </button>
                    </div>
                    {emailCopied && (
                      <p className="text-green-400 text-xs mt-2 font-teko uppercase">Copied!</p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=theunionpdc@gmail.com&su=Book%20A%20Session&body=Hello,%20I%20would%20like%20to%20book%20a%20session%20at%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowEmailModal(false)}
                      className="flex items-center justify-between bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg p-3 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-accent" />
                        <span className="font-teko text-white uppercase">Open Gmail</span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                    </a>
                    
                    <a
                      href="https://outlook.live.com/mail/0/deeplink/compose?to=theunionpdc@gmail.com&subject=Book%20A%20Session&body=Hello,%20I%20would%20like%20to%20book%20a%20session%20at%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setShowEmailModal(false)}
                      className="flex items-center justify-between bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg p-3 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-accent" />
                        <span className="font-teko text-white uppercase">Open Outlook</span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                    </a>
                  </div>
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