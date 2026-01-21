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

// Helper function to get platform review URLs
const getPlatformReviewUrl = (platform: 'Google' | 'Facebook' | 'TripAdvisor' | 'Yelp'): string => {
  const urls = {
    'Google': 'https://share.google/j3kfylytwcjeZiCxV',
    'Facebook': 'https://facebook.com/theunionmuaythaiboxing/reviews',
    'TripAdvisor': 'https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html',
    'Yelp': 'https://www.yelp.com/biz/the-union-muay-thai-y-boxing-gym-playa-del-carmen',
  };
  return urls[platform];
};

const reviews: Review[] = [
  { 
    id: 1, 
    name: "Niam Patel", 
    text: "Great gym. Big Mike fought out of Fairtex gym for 14 years under Philip Wong ...", 
    rating: 5, 
    platform: 'Google',
    imageUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjVuYETBoSx84Iyc8oTAOYjuL7MNrq-FEs5Kl5U2fr8IbZVNyumI=w96-h96-p-rp-mo-ba2-br100', // Niam Patel profile image
    reviewUrl: 'https://maps.app.goo.gl/PZ8wXvVZ5RFcxPX36', // Niam Patel's specific Google review
  },
  { 
    id: 2, 
    name: "AYE-1 DV", 
    text: "The Union is the Muay Thai HOT SPOT in Playa Del Carmen!!! Big Mike is a SUPER LEGIT Trainer!", 
    rating: 5, 
    platform: 'Google',
    imageUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjWhBQK8c0gsn2u_65BqKrAShil7fr8SFTBtJdoKybDuSQUV9L4=w36-h36-p-rp-mo-ba5-br100', // AYE-1 DV profile image
    reviewUrl: 'https://maps.app.goo.gl/2tDqYxtWsH7c1tGS7', // AYE-1 DV's specific Google review
  },
  { 
    id: 3, 
    name: "Brenda V.", 
    text: "The Union! El Mejor Gym! Vine a mexico buscando mejorar ... Mike es un excelente coach!🖤", 
    rating: 5, 
    platform: 'TripAdvisor',
    imageUrl: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/df/2b/default-avatar-2020-39.jpg?w=200&h=-1&s=1',
    reviewUrl: 'https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html',
  },
  { 
    id: 4, 
    name: "Brandon L.", 
    text: "I am very grateful to be training at this academy and I am very grateful to Mike because he is an excellent coach! 🖤", 
    rating: 5, 
    platform: 'TripAdvisor',
    imageUrl: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/f6/eb/a3/default-avatar-2020-38.jpg?w=200&h=-1&s=1',
    reviewUrl: 'https://www.tripadvisor.com/Attraction_Review-g150812-d10394285-Reviews-The_Union-Playa_del_Carmen_Yucatan_Peninsula.html',
  },
  { 
    id: 5, 
    name: "Antonine M.", 
    text: "Muy buen lugar para aprender el Muay Thai en Playa del Carmen 👌🏼", 
    rating: 5, 
    platform: 'Google',
    imageUrl: 'https://lh3.googleusercontent.com/a-/ALV-UjXxDF8XHTVkAe59hb07lLplsMmgatmVk_TR-gNiRer0mfvt6eJX=w36-h36-p-rp-mo-ba2-br100',
    reviewUrl: 'https://share.google/PN97GirSRnpevvj9H',
  },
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
