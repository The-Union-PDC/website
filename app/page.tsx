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
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/navigation_bar';
import Hero from '@/components/home/hero';
import { Language, Review } from '@/app/data/types';
import { translations } from '@/app/data/text_translations';

// Lazy load below-the-fold components for better performance
// These components will be code-split and loaded on-demand
const SocialProof = dynamic(() => import('@/components/home/reviews'), {
  loading: () => <div className="min-h-screen bg-neutral-900" />, // Placeholder while loading
});

const About = dynamic(() => import('@/components/home/about'), {
  loading: () => <div className="min-h-screen bg-neutral-950" />,
});

const FightersGallery = dynamic(() => import('@/components/home/gym'), {
  loading: () => <div className="min-h-screen bg-neutral-900" />,
});

const Schedule = dynamic(() => import('@/components/home/schedule'), {
  loading: () => <div className="min-h-screen bg-neutral-950" />,
});

const Location = dynamic(() => import('@/components/home/location'), {
  loading: () => <div className="min-h-screen bg-neutral-900" />,
});

const Footer = dynamic(() => import('@/components/layout/footer'), {
  loading: () => <div className="h-64 bg-neutral-950" />,
});

const Legal = dynamic(() => import('@/components/layout/legal_bar'), {
  loading: () => <div className="h-16 bg-neutral-950" />,
});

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
