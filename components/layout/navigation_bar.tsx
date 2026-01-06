import React, { useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { Language } from '@/app/data/types';

interface NavbarProps {
  lang: Language;
  toggleLang: () => void;
  scrollToSection: (id: string) => void;
  t: any;
}

const Navbar: React.FC<NavbarProps> = ({ lang, toggleLang, scrollToSection, t }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [shouldRenderMenu, setShouldRenderMenu] = useState(false);
  const [showEmailToast, setShowEmailToast] = useState(false);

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Top Left Logo Area */}
          <div 
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" 
            onClick={() => handleNavClick('hero')}
          >
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12">
                <Image 
                  src="/images/the-union-muay-thai-boxing-gym-favicon.jpg" 
                  alt="The Union Muay Thai & Boxing Gym logo" 
                  width={48}
                  height={48}
                  sizes="48px"
                  className="h-12 w-auto transition-transform duration-500 group-hover:scale-110 object-contain"
                />
                <div className="absolute inset-0 bg-muay-red/20 blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="flex flex-col">
                <span className="font-banditos text-4xl font-bold tracking-tighter text-muay-red uppercase transition-colors">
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
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleLang}
              aria-label="Toggle language"
              className="flex items-center justify-center gap-1.5 font-teko text-lg hover:text-muay-red transition-colors border border-neutral-700 w-16 h-10 rounded bg-neutral-900 min-h-[44px]"
            >
              <span className="text-xl leading-none flex items-center">{lang === 'en' ? '🇺🇸' : '🇲🇽'}</span>
              <span className="leading-none flex items-center">{lang === 'en' ? 'EN' : 'MX'}</span>
            </button>
            <a 
              href="mailto:theunionpdc@gmail.com?subject=Join%20The%20Union&body=Hello,%20I%20would%20like%20to%20join%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
              onClick={(e) => {
                const email = 'theunionpdc@gmail.com';
                const subject = encodeURIComponent('Join The Union');
                const body = encodeURIComponent('Hello, I would like to join The Union Muay Thai & Boxing Gym.');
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
              className="bg-muay-red hover:bg-muay-red/90 text-white min-w-[150px] sm:min-w-[180px] h-10 px-5 rounded font-teko text-lg uppercase tracking-wide transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
            >
              <Mail className="w-5 h-5" />
              <span className="hidden sm:inline">{t.nav.cta}</span>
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
              className="lg:hidden text-neutral-400 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center" 
              onClick={handleMenuToggle}
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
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