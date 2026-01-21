import React, { useState, useRef } from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin, Copy, Check, X, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { TikTokIcon, PinterestIcon, ThreadsIcon, XIcon } from '../shared/icons';

interface FooterProps {
  t: any;
  scrollToSection: (id: string) => void;
  areasServed: string[];
}

const Footer: React.FC<FooterProps> = ({ t, scrollToSection, areasServed }) => {
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const mapUrl = "https://maps.google.com/maps?ll=20.63755,-87.065688&z=16&t=m&hl=en&gl=MX&mapclient=embed&cid=10388853091040901055";
  
  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    const email = 'theunionpdc@gmail.com';
    const subject = encodeURIComponent('Contact The Union');
    const body = encodeURIComponent('Hello, I would like to contact The Union Muay Thai & Boxing Gym.');
    const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
    
    try {
      window.location.href = mailtoLink;
    } catch (error) {
      // Silent fallback
    }
    
    setTimeout(() => {
      setShowEmailModal(true);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(() => {
          if (copyTimeoutRef.current) {
            clearTimeout(copyTimeoutRef.current);
          }
          setEmailCopied(true);
          copyTimeoutRef.current = setTimeout(() => setEmailCopied(false), 2000);
        }).catch(() => {});
      }
    }, 300);
  };

  const closeEmailModal = () => {
    setShowEmailModal(false);
    setEmailCopied(false);
  };

  const copyEmailToClipboard = () => {
    const email = 'theunionpdc@gmail.com';
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        setEmailCopied(true);
        copyTimeoutRef.current = setTimeout(() => setEmailCopied(false), 2000);
      }).catch(() => {});
    }
  };
  
  const socials = [
    { name: 'Facebook', url: 'https://www.facebook.com/theunionmuaythaiboxing', icon: <Facebook className="w-5 h-5" /> },
    { name: 'Instagram', url: 'https://www.instagram.com/theunionmuaythaiboxing', icon: <Instagram className="w-5 h-5" /> },
    { name: 'Youtube', url: 'https://www.youtube.com/@theunionmuaythaiboxing', icon: <Youtube className="w-5 h-5" /> },
    { name: 'TikTok', url: 'https://www.tiktok.com/@the.union.pdc', icon: <TikTokIcon className="w-5 h-5" /> },
    { name: 'Pinterest', url: 'https://www.pinterest.com/TheUnionMuayThaiBoxing', icon: <PinterestIcon className="w-5 h-5" /> },
    { name: 'Threads', url: 'https://www.threads.com/@theunionmuaythaiboxing', icon: <ThreadsIcon className="w-5 h-5" /> },
    { name: 'X', url: 'https://x.com/theuniongym', icon: <XIcon className="w-5 h-5" /> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/the-union-muay-thai-boxing-gym', icon: <Linkedin className="w-5 h-5" /> },
  ];
  return (
    <footer id="footer" className="bg-neutral-950 border-t border-neutral-800 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-12 mb-20">
        <div className="space-y-6">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="relative h-16 w-16">
                <Image 
                  src="/images/the-union-muay-thai-boxing-gym-favicon.png" 
                  alt="The Union Muay Thai & Boxing Gym logo" 
                  width={64}
                  height={64}
                  sizes="64px"
                  className="h-16 w-auto object-contain"
                />
            </div>
            <h3 className="font-banditos text-4xl font-bold tracking-tighter text-muay-red uppercase">The Union</h3>
          </div>
          <p className="text-white text-lg leading-tight uppercase font-teko"><strong>{t.footer.est}</strong></p>
          <div className="grid grid-cols-4 gap-2 pt-2">
            {socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="bg-neutral-900 p-3 rounded flex items-center justify-center hover:bg-accent hover:text-white transition-all border border-neutral-800 group min-h-[44px] min-w-[44px]" aria-label={`Visit our ${s.name} page`}>
                <span className="group-hover:scale-110 transition-transform">{s.icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-teko text-3xl font-bold uppercase tracking-widest text-white underline decoration-accent decoration-2 underline-offset-8">{t.footer.quickLinks}</h3>
          <div className="space-y-5">
            <div className="flex gap-4 items-center">
              <button onClick={() => scrollToSection('hero')} className="text-lg font-bold text-white uppercase hover:text-accent transition-colors">{t.nav.home}</button>
            </div>
            <div className="flex gap-4 items-center">
              <button onClick={() => scrollToSection('reviews')} className="text-lg font-bold text-white uppercase hover:text-accent transition-colors">{t.nav.reviews}</button>
            </div>
            <div className="flex gap-4 items-center">
              <button onClick={() => scrollToSection('about')} className="text-lg font-bold text-white uppercase hover:text-accent transition-colors">{t.nav.about}</button>
            </div>
            <div className="flex gap-4 items-center">
              <button onClick={() => scrollToSection('gallery')} className="text-lg font-bold text-white uppercase hover:text-accent transition-colors">{t.nav.gym}</button>
            </div>
            <div className="flex gap-4 items-center">
              <button onClick={() => scrollToSection('schedule')} className="text-lg font-bold text-white uppercase hover:text-accent transition-colors">{t.nav.schedule}</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-teko text-3xl font-bold uppercase tracking-widest text-white underline decoration-accent decoration-2 underline-offset-8">Get In Touch</h3>
          <div className="space-y-5">
             <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-1" />
                <a 
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold uppercase leading-tight text-white hover:text-accent transition-colors"
                >
                  {t.location.addressBody}
                </a>
             </div>
             <div className="flex gap-4 items-center">
                <Phone className="w-5 h-5 text-accent" />
                <a href="tel:+529841474454" className="text-lg font-bold text-white hover:text-accent transition-colors">+52 984 147 4454</a>
             </div>
             <div className="flex gap-4 items-center">
                <Mail className="w-5 h-5 text-accent" />
                <a 
                  href="mailto:theunionpdc@gmail.com" 
                  onClick={handleEmailClick}
                  className="text-lg font-bold text-white hover:text-accent transition-colors"
                >
                  theunionpdc@gmail.com
                </a>
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-teko text-3xl font-bold uppercase tracking-widest text-white underline decoration-accent decoration-2 underline-offset-8">{t.footer.areasServed}</h3>
          <ul className="grid grid-cols-1 gap-2 text-white font-bold uppercase tracking-tight">
            {areasServed.map(area => (
              <li key={area} className="flex items-center gap-2 group cursor-default">
                <span className="w-1.5 h-1.5 bg-neutral-800 rounded-full group-hover:bg-accent transition-colors"></span>
                <span className="group-hover:text-neutral-300 transition-colors">{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Email Modal */}
      {showEmailModal && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
          onClick={closeEmailModal}
        >
          <div 
            className="bg-neutral-900 border border-neutral-700 rounded-lg p-6 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-teko text-2xl uppercase text-white">Contact Us</h3>
              <button
                onClick={closeEmailModal}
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
                    onClick={copyEmailToClipboard}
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
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=theunionpdc@gmail.com&su=Contact%20The%20Union&body=Hello,%20I%20would%20like%20to%20contact%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeEmailModal}
                  className="flex items-center justify-between bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-lg p-3 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-accent" />
                    <span className="font-teko text-white uppercase">Open Gmail</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                </a>
                
                <a
                  href="https://outlook.live.com/mail/0/deeplink/compose?to=theunionpdc@gmail.com&subject=Contact%20The%20Union&body=Hello,%20I%20would%20like%20to%20contact%20The%20Union%20Muay%20Thai%20%26%20Boxing%20Gym."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeEmailModal}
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
    </footer>
  );
};

export default Footer;