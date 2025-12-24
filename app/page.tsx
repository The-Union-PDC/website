"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
  Star,
  Globe,
  Phone,
  Mail,
} from "lucide-react";

// --- Types ---
type Lang = "en" | "es-MX";

interface Review {
  id: number;
  name: string;
  text: string;
  platform: "Google" | "Facebook" | "TripAdvisor" | "Yelp";
}

// --- Content Data ---
const REVIEWS: Review[] = [
  { id: 1, name: "Google User", text: "Best gym in Playa. Old school vibes.", platform: "Google" },
  { id: 2, name: "FB User", text: "Big Mike is a legend. Real training.", platform: "Facebook" },
  { id: 3, name: "TripAdvisor", text: "Authentic Muay Thai. No fluff.", platform: "TripAdvisor" },
  { id: 4, name: "Yelp User", text: "Great community, hard work.", platform: "Yelp" },
  { id: 5, name: "Google User", text: "The real deal in Mexico.", platform: "Google" },
];

const SOCIAL_LINKS = [
  { icon: Facebook, href: "https://www.facebook.com/TheUnionMuayThaiPlayadelCarmen" },
  { icon: Instagram, href: "https://www.instagram.com/theunionpdc" },
  { icon: Youtube, href: "https://www.youtube.com/@theunionpdc2197" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/theunionmuaythaiboxing" },
];

// --- Translations ---
const CONTENT = {
  en: {
    nav: {
      reviews: "Reviews",
      about: "About",
      location: "Location",
      contact: "Contact",
      cta: "Join The Union",
    },
    hero: {
      h1: "THE UNION MUAY THAI & BOXING GYM",
      sub: "Old-School Training in Playa del Carmen",
      btnPrimary: "Book A Session",
      btnSecondary: "Visiting? Drop In",
    },
    socialProof: {
      h2: "Rated 5 Stars by 300+ Fighters.",
      sub: "We're legit, ese!",
    },
    about: {
      h2: "Traditional Muay Thai, Boxing, & Conditioning in the Riviera Maya",
      p1: "Welcome to THE UNION, home of the <strong>LOCO FIGHTERS</strong> and PEPE'S FIGHTING TEAM!",
      p2: "We are the only old-school gym in the Riviera Maya. Located in the heart of Playa del Carmen, we offer a raw, authentic training environment that stands in stark contrast to the commercial fitness centers in the resort zone.",
      p3: "Whether you are a local resident, visiting from abroad, or traveling from Tulum, Cancun, or Puerto Morelos, our doors are open. We specialize in 'Golden Era' Muay Thai and Boxing - focusing on technique, sparring, and fight IQ rather than cardio-kickboxing routines.",
      p4: "Under the guidance of Head Coach <strong>Miguel 'Big Mike' Valdez</strong>, we provide professional instruction for everyone — from active fighters preparing for fight camp, to beginners and kids looking to experience a family-style fight culture in paradise.",
    },
    location: {
      h2: "Drop In For A Class.",
      desc: "Located in the heart of Playa del Carmen, Quintana Roo. On 10th Avenue between 42nd and 44th Street. Just 1 block West of the famous 5th Avenue strip.",
    },
    footer: {
      tagline: "Est. 2012. Old-School Muay Thai & Boxing",
      rights: "2025 The Union Muay Thai & Boxing Gym. All rights reserved. Built by and for Loco Fighters.",
    },
  },
  "es-MX": {
    nav: {
      reviews: "Reseñas",
      about: "Nosotros",
      location: "Ubicación",
      contact: "Contacto",
      cta: "Únete a La Unión",
    },
    hero: {
      h1: "GIMNASIO DE BOXEO Y MUAY THAI THE UNION",
      sub: "Entrenamiento de la Vieja Escuela en Playa del Carmen",
      btnPrimary: "Reservar Sesión",
      btnSecondary: "¿De Visita? Entrena Aquí",
    },
    socialProof: {
      h2: "Calificado 5 Estrellas por 300+ Peleadores.",
      sub: "¡Somos la neta, ese!",
    },
    about: {
      h2: "Muay Thai Tradicional, Boxeo y Acondicionamiento en la Riviera Maya",
      p1: "¡Bienvenidos a THE UNION, hogar de los <strong>LOCO FIGHTERS</strong> y el PEPE'S FIGHTING TEAM!",
      p2: "Somos el único gimnasio de la vieja escuela en la Riviera Maya. Ubicados en el corazón de Playa del Carmen, ofrecemos un ambiente de entrenamiento crudo y auténtico que contrasta con los centros comerciales de fitness en la zona turística.",
      p3: "Ya seas residente local, visitante del extranjero o viajes desde Tulum, Cancún o Puerto Morelos, nuestras puertas están abiertas. Nos especializamos en Muay Thai y Boxeo de la 'Era Dorada', enfocándonos en técnica, sparring e inteligencia de pelea en lugar de rutinas de cardio-kickboxing.",
      p4: "Bajo la guía del Entrenador Principal <strong>Miguel 'Big Mike' Valdez</strong>, brindamos instrucción profesional para todos, desde peleadores activos en campamento, hasta principiantes y niños que buscan experimentar una cultura de pelea familiar en el paraíso.",
    },
    location: {
      h2: "Ven a Entrenar.",
      desc: "Ubicado en el corazón de Playa del Carmen, Quintana Roo. En la Avenida 10 entre calles 42 y 44. A solo 1 cuadra al oeste de la famosa 5ta Avenida.",
    },
    footer: {
      tagline: "Est. 2012. Muay Thai y Boxeo de la Vieja Escuela",
      rights: "2025 The Union Muay Thai & Boxing Gym. Todos los derechos reservados. Construido por y para Loco Fighters.",
    },
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = CONTENT[lang];

  const toggleLang = () => setLang((prev) => (prev === "en" ? "es-MX" : "en"));

  return (
    <main className="min-h-screen flex flex-col relative overflow-x-hidden">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800 h-20">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative h-12 w-32 md:w-40" aria-label="Home">
            <Image
              src="/the-union-muay-thai-boxing-gym-logo.png"
              alt="The Union Logo"
              fill
              className="object-contain object-left"
              sizes="(max-width: 768px) 128px, 160px"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {["reviews", "about", "location", "contact"].map((item) => (
              <Link
                key={item}
                href={`#${item}`}
                className="text-neutral-300 hover:text-red-600 transition-colors uppercase font-teko font-bold tracking-wide text-xl"
              >
                {t.nav[item as keyof typeof t.nav]}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLang}
              className="flex items-center gap-1 text-sm font-bold text-neutral-400 hover:text-white"
              aria-label="Toggle Language"
            >
              <Globe size={16} />
              {lang === "en" ? "MX" : "EN"}
            </button>
            <a
              href="https://wa.me/529841474454"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-sm font-teko text-xl tracking-wide transition-all uppercase"
            >
              {t.nav.cta}
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-20 left-0 w-full bg-neutral-900 border-b border-neutral-800 p-6 flex flex-col gap-6"
          >
            {["reviews", "about", "location", "contact"].map((item) => (
              <Link
                key={item}
                href={`#${item}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-teko uppercase text-neutral-200"
              >
                {t.nav[item as keyof typeof t.nav]}
              </Link>
            ))}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
              <button onClick={toggleLang} className="font-bold flex items-center gap-2">
                <Globe size={18} /> {lang === "en" ? "Español" : "English"}
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/the-union-muay-thai-boxing-gym-hero.jpg"
            alt="The Union Gym Interior"
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          {/* H1 using BANDITOS font */}
          <h1 className="font-banditos text-6xl md:text-8xl lg:text-9xl uppercase leading-none mb-4 text-white drop-shadow-lg">
            {t.hero.h1}
          </h1>
          <p className="text-lg md:text-2xl text-neutral-300 font-light mb-8 max-w-2xl mx-auto">
            {t.hero.sub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/529841474454"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-teko text-2xl uppercase tracking-wider rounded-sm transition-transform hover:scale-105"
            >
              {t.hero.btnPrimary}
            </a>
            <Link
              href="#location"
              className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-white hover:bg-white/5 text-white font-teko text-2xl uppercase tracking-wider rounded-sm transition-all"
            >
              {t.hero.btnSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* --- SOCIAL PROOF (Marquee) --- */}
      <section id="reviews" className="bg-neutral-900 py-16 overflow-hidden border-y border-neutral-800">
        <div className="container mx-auto px-4 mb-10 text-center md:text-left md:flex justify-between items-end">
          <div>
            <h2 className="font-banditos text-4xl md:text-5xl text-white mb-2 uppercase">
              {t.socialProof.h2}
            </h2>
            <p className="text-neutral-400 flex items-center gap-2 justify-center md:justify-start">
              <Star className="text-yellow-500 fill-yellow-500" size={20} />
              {t.socialProof.sub}
            </p>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0 justify-center md:justify-end opacity-50">
            {/* Simple SVGs or Icons for Platforms */}
            <Globe className="w-6 h-6" />
            <Facebook className="w-6 h-6" />
            <MapPin className="w-6 h-6" />
          </div>
        </div>

        {/* Marquee Animation */}
        <div className="relative flex w-full">
          <motion.div
            className="flex whitespace-nowrap gap-6"
            animate={{ x: "-50%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          >
            {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((review, idx) => (
              <div
                key={`${review.id}-${idx}`}
                className="w-[300px] md:w-[400px] bg-neutral-950 border border-neutral-800 p-6 rounded-sm shrink-0 whitespace-normal"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center font-teko text-lg text-neutral-400">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-neutral-200">{review.name}</h3>
                      <span className="text-xs text-neutral-500">{review.platform}</span>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-neutral-400 text-sm italic">"{review.text}"</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- ABOUT & GALLERY --- */}
      <section id="about" className="py-20 md:py-32 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <span className="text-red-600 font-bold tracking-widest uppercase text-sm mb-2 block">
              Est. 2012
            </span>
            <h2 className="font-banditos text-5xl md:text-7xl uppercase mb-8 leading-none">
              {t.about.h2}
            </h2>
            <div className="text-neutral-400 text-lg space-y-6 leading-relaxed font-light text-left md:text-center">
              <p dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
              <p dangerouslySetInnerHTML={{ __html: t.about.p2 }} />
              <p dangerouslySetInnerHTML={{ __html: t.about.p3 }} />
              <p dangerouslySetInnerHTML={{ __html: t.about.p4 }} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px] md:h-[400px]">
            {[1, 2, 3].map((num) => (
              <div key={num} className="relative h-full w-full group overflow-hidden rounded-sm">
                <Image
                  src={`/gym-photo-${num}.jpg`}
                  alt={`The Union Gym Training ${num}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LOCATION --- */}
      <section id="location" className="bg-white text-neutral-950 py-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Map */}
          <div className="relative h-[400px] md:h-auto w-full bg-neutral-200">
            {/* <!-- PASTE GOOGLE MAP EMBED HERE --> */}
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3733.0270509653066!2d-87.072236!3d20.668508!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e4324901f4639%3A0xc3676878b4d8d1f2!2sThe%20Union%20Muay%20Thai%20%26%20Boxing!5e0!3m2!1sen!2smx!4v1717540284456!5m2!1sen!2smx"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="The Union Location Map"
                aria-label="Google Map showing gym location"
            ></iframe>
          </div>

          {/* Info */}
          <div className="p-12 md:p-20 flex flex-col justify-center bg-neutral-100">
            <MapPin className="text-red-600 w-12 h-12 mb-6" />
            <h2 className="font-banditos text-5xl md:text-6xl uppercase mb-6 text-neutral-900">
              {t.location.h2}
            </h2>
            <p className="text-xl text-neutral-600 mb-8 max-w-md">
              {t.location.desc}
            </p>
            <div className="space-y-4">
              <a href="mailto:theunionpdc@gmail.com" className="flex items-center gap-3 font-bold hover:text-red-600 transition-colors">
                <Mail size={20} /> theunionpdc@gmail.com
              </a>
              <a href="https://wa.me/529841474454" className="flex items-center gap-3 font-bold hover:text-red-600 transition-colors">
                <Phone size={20} /> +52 984 147 4454
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contact" className="bg-neutral-900 pt-20 pb-8 border-t border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            {/* Brand */}
            <div>
              <div className="h-16 w-40 relative mb-4">
                 <Image
                    src="/the-union-muay-thai-boxing-gym-logo.png"
                    alt="The Union Logo"
                    fill
                    className="object-contain object-left"
                  />
              </div>
              <p className="text-neutral-400 mb-6">{t.footer.tagline}</p>
              <div className="flex gap-4">
                {SOCIAL_LINKS.map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-neutral-800 flex items-center justify-center rounded-sm hover:bg-red-600 hover:text-white transition-colors text-neutral-400"
                    aria-label={`Visit our ${link.href} page`}
                  >
                    <link.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-teko text-2xl uppercase text-white mb-6">Quick Links</h3>
              <ul className="space-y-3 text-neutral-400">
                <li><a href="#reviews" className="hover:text-red-600 transition-colors">Reviews</a></li>
                <li><a href="#about" className="hover:text-red-600 transition-colors">About Us</a></li>
                <li><a href="#location" className="hover:text-red-600 transition-colors">Location</a></li>
                <li><a href="https://wa.me/529841474454" className="hover:text-red-600 transition-colors">WhatsApp</a></li>
              </ul>
            </div>

            {/* Areas */}
            <div>
              <h3 className="font-teko text-2xl uppercase text-white mb-6">Areas Served</h3>
              <div className="flex flex-wrap gap-2">
                {["Playa del Carmen", "Tulum", "Cancun", "Puerto Morelos", "Puerto Aventuras"].map((city) => (
                  <span key={city} className="text-xs bg-neutral-800 text-neutral-400 px-2 py-1 rounded-sm border border-neutral-700">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-8 text-center text-neutral-500 text-sm">
            <p>{t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
