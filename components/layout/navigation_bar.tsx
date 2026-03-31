import React, { useState, useRef } from 'react';
import { Mail, Menu, X, Copy, Check, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Language } from '@/app/data/types';

interface NavbarProps {
  lang: Language;
  locale: 'en' | 'es';
  scrollToSection: (id: string) => void;
  t: any;
}

const Navbar: React.FC<NavbarProps> = ({ lang, locale, scrollToSection, t }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [shouldRenderMenu, setShouldRenderMenu] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleNavClick = (id: string) => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
      setTimeout(() => setShouldRenderMenu(false), 300); // Wait for exit animation
    }
    scrollToSection(id);
  };

  const handleMenuToggle = () => {
    if (isMenuOpen) {
      setIsMenuOpen(false);
      setTimeout(() => setShouldRenderMenu(false), 300); // Wait for exit animation
    } else {
      setShouldRenderMenu(true);
      // Small delay to ensure DOM is ready for animation
      setTimeout(() => setIsMenuOpen(true), 10);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Top Left Logo Area */}
          <div 
            className="flex-shrink-0 flex items-center gap-1.5 sm:gap-3 cursor-pointer group" 
            onClick={() => handleNavClick('hero')}
          >
            <div className="flex items-center gap-1.5 sm:gap-3">
              <div className="relative h-8 w-8 sm:h-12 sm:w-12">
                <Image 
                  src="/images/the-union-muay-thai-boxing-gym-favicon.png" 
                  alt="The Union Muay Thai & Boxing Gym logo" 
                  width={48}
                  height={48}
                  sizes="(max-width: 640px) 32px, 48px"
                  className="h-8 w-auto sm:h-12 transition-transform duration-500 group-hover:scale-110 object-contain"
                />
                <div className="absolute inset-0 bg-muay-red/20 blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="flex flex-col">
                <span className="font-banditos text-2xl sm:text-4xl font-bold tracking-tighter text-muay-red uppercase transition-colors">
                  The Union
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button onClick={() => handleNavClick('hero')} className="hover:text-muay-red transition-colors uppercase font-teko text-xl tracking-wider">{t.nav.home}</button>
            <button onClick={() => handleNavClick('about')} className="hover:text-muay-red transition-colors uppercase font-teko text-xl tracking-wider">{t.nav.about}</button>
            <button onClick={() => handleNavClick('gallery')} className="hover:text-muay-red transition-colors uppercase font-teko text-xl tracking-wider">{t.nav.gym}</button>
            <button onClick={() => handleNavClick('schedule')} className="hover:text-muay-red transition-colors uppercase font-teko text-xl tracking-wider">{t.nav.schedule}</button>
            <button onClick={() => handleNavClick('location')} className="hover:text-muay-red transition-colors uppercase font-teko text-xl tracking-wider">{t.nav.location}</button>
            <button onClick={() => handleNavClick('footer')} className="hover:text-muay-red transition-colors uppercase font-teko text-xl tracking-wider">{t.nav.contact}</button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1.5 sm:space-x-4">
            <Link
              href={locale === 'en' ? '/es' : '/'}
              scroll={false}
              aria-label={locale === 'en' ? 'Cambiar a español' : 'Switch to English'}
              className="flex items-center justify-center gap-0.5 sm:gap-1.5 font-teko text-base sm:text-lg hover:text-muay-red transition-colors border border-neutral-700 w-8 h-8 sm:w-16 sm:h-10 rounded bg-neutral-900 min-h-[32px] sm:min-h-[44px]"
            >
              <span className="text-base sm:text-xl leading-none flex items-center">{locale === 'en' ? '🇲🇽' : '🇺🇸'}</span>
              <span className="hidden sm:inline leading-none flex items-center text-sm sm:text-base">{locale === 'en' ? 'ES' : 'EN'}</span>
            </Link>
            <a 
              href="mailto:theunionpdc@gmail.com?subject=Join%20The%20Union&body=Hello,%20I%20would%20like%20to%20join%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
              onClick={(e) => {
                e.preventDefault(); // Prevent default link behavior to avoid double-triggering mailto:
                
                const email = 'theunionpdc@gmail.com';
                const subject = encodeURIComponent('Join The Union');
                const body = encodeURIComponent('Hello, I would like to join The Union Muay Thai & Boxing Gym.');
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
              className="bg-muay-red hover:bg-muay-red/90 text-white w-10 h-8 sm:min-w-[150px] sm:min-w-[180px] sm:h-10 px-2 sm:px-5 rounded font-teko text-base sm:text-lg uppercase tracking-wide transition-all flex items-center justify-center gap-1 sm:gap-2 shadow-lg active:scale-95"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">{t.nav.cta}</span>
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
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=theunionpdc@gmail.com&su=Join%20The%20Union&body=Hello,%20I%20would%20like%20to%20join%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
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
                        href="https://outlook.live.com/mail/0/deeplink/compose?to=theunionpdc@gmail.com&subject=Join%20The%20Union&body=Hello,%20I%20would%20like%20to%20join%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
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
              className="lg:hidden text-neutral-400 hover:text-white min-h-[36px] sm:min-h-[44px] min-w-[36px] sm:min-w-[44px] flex items-center justify-center flex-shrink-0 ml-1" 
              onClick={handleMenuToggle}
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={24} className="sm:w-7 sm:h-7" /> : <Menu size={24} className="sm:w-7 sm:h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {shouldRenderMenu && (
        <div 
          className={`lg:hidden bg-neutral-900 border-b border-neutral-800 overflow-hidden ${
            isMenuOpen ? 'mobile-menu-enter' : 'mobile-menu-exit'
          }`}
        >
          <div className="px-4 py-8 space-y-6 flex flex-col items-center">
            <button onClick={() => handleNavClick('hero')} className="text-3xl font-teko uppercase">{t.nav.home}</button>
            <button onClick={() => handleNavClick('about')} className="text-3xl font-teko uppercase">{t.nav.about}</button>
            <button onClick={() => handleNavClick('gallery')} className="text-3xl font-teko uppercase">{t.nav.gym}</button>
            <button onClick={() => handleNavClick('schedule')} className="text-3xl font-teko uppercase">{t.nav.schedule}</button>
            <button onClick={() => handleNavClick('location')} className="text-3xl font-teko uppercase">{t.nav.location}</button>
            <button onClick={() => handleNavClick('footer')} className="text-3xl font-teko uppercase">{t.nav.contact}</button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;