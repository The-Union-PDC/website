/**
 * HOMEPAGE
 * This is the main landing page for The Union Muay Thai & Boxing Gym.
 * Route: / (root URL)
 * 
 * Features:
 * - Language toggle (English/Spanish)
 * - Smooth scroll navigation to sections
 * - All main page sections (Hero, Reviews, About, Gallery, Schedule, Location)
 */

"use client";

import React, { useState } from 'react';
import Navbar from '@/components/layout/navigation_bar';
import Hero from '@/components/home/hero';
import SocialProof from '@/components/home/reviews';
import About from '@/components/home/about';
import FightersGallery from '@/components/home/gym';
import Schedule from '@/components/home/schedule';
import Location from '@/components/home/location';
import Footer from '@/components/layout/footer';
import Legal from '@/components/layout/legal_bar';
import { Language, Review } from '@/app/data/types';
import { translations } from '@/app/data/text_translations';

const reviews: Review[] = [
  { id: 1, name: "Diego R.", text: "Best gym in Playa. Old school vibes.", rating: 5, platform: 'Google' },
  { id: 2, name: "Sarah M.", text: "Big Mike is a legend. Real training.", rating: 5, platform: 'Facebook' },
  { id: 3, name: "Chris P.", text: "Authentic Muay Thai. No fluff.", rating: 5, platform: 'TripAdvisor' },
  { id: 4, name: "Mikael L.", text: "Great community, hard work.", rating: 5, platform: 'Yelp' },
  { id: 5, name: "John D.", text: "The real deal in Mexico.", rating: 5, platform: 'Google' },
];

const areasServed = [
  "Playa del Carmen", "Tulum", "Cancun", "Cozumel", "Puerto Morelos", "Puerto Aventuras", "Riviera Maya"
];

export default function Home() {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];

  const toggleLang = () => setLang(prev => prev === 'en' ? 'es-MX' : 'en');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <Navbar lang={lang} toggleLang={toggleLang} scrollToSection={scrollToSection} t={t} />
      <main>
        <Hero t={t} scrollToSection={scrollToSection} />
        <SocialProof t={t} reviews={reviews} />
        <About t={t} />
        <FightersGallery t={t} />
        <Schedule t={t} />
        <Location t={t} />
      </main>
      <Footer t={t} scrollToSection={scrollToSection} areasServed={areasServed} />
      <Legal t={t} />
    </div>
  );
}
