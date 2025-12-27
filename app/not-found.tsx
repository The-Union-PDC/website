/**
 * 404 PAGE (Not Found)
 * Custom error page shown when users visit a non-existent URL.
 * Route: Automatically shown for any 404 errors
 * 
 * Features:
 * - Fighting-themed design ("Round Not Found")
 * - Links back to homepage and main sections
 * - Consistent branding
 */

"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col">
      {/* Simple Header/Nav */}
      <header className="border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12">
              <Image 
                src="/images/the-union-muay-thai-boxing-gym-favicon.jpg" 
                alt="The Union Muay Thai & Boxing Gym logo" 
                width={48}
                height={48}
                sizes="48px"
                className="h-12 w-auto transition-transform duration-500 group-hover:scale-110 object-contain"
              />
            </div>
            <span className="font-banditos text-4xl font-bold tracking-tighter text-muay-red uppercase">
              The Union
            </span>
          </Link>
        </div>
      </header>
      
      <main className="flex-grow flex items-center justify-center px-4 py-20 pt-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* 404 Heading with Fighting Theme */}
          <div className="space-y-4">
            <h1 className="font-banditos text-9xl md:text-[12rem] font-bold text-muay-red leading-none tracking-tighter">
              404
            </h1>
            <div className="relative inline-block">
              <h2 className="font-teko text-4xl md:text-6xl font-bold text-white uppercase tracking-wider relative z-10">
                Round Not Found
              </h2>
              <div className="absolute inset-0 bg-muay-red/20 blur-2xl -z-10"></div>
            </div>
            <p className="font-teko text-xl md:text-2xl text-neutral-400 uppercase tracking-wider max-w-2xl mx-auto">
              This page got knocked out. Time to go back to training.
            </p>
          </div>

          {/* Fighting Icon/Decoration */}
          <div className="flex justify-center items-center gap-4 my-8">
            <div className="h-px w-16 bg-muay-red"></div>
            <div className="w-3 h-3 border-2 border-muay-red rotate-45"></div>
            <div className="h-px w-16 bg-muay-red"></div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link
              href="/"
              className="group bg-muay-red hover:bg-muay-red/90 text-white min-w-[280px] h-[64px] rounded-sm font-teko text-2xl uppercase tracking-wide transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95"
            >
              <span>Back to The Union</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <a
              href="https://wa.me/529841474454"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-md border-2 border-white/40 hover:bg-white hover:text-black text-white min-w-[280px] h-[64px] rounded-sm font-teko text-2xl uppercase transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              Contact Us
            </a>
          </div>

          {/* Quick Links */}
          <div className="pt-8 border-t border-neutral-800">
            <p className="font-teko text-lg text-neutral-500 uppercase tracking-wider mb-4">
              Quick Links
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/#about" className="font-teko text-xl text-neutral-400 hover:text-muay-red transition-colors uppercase">
                About
              </Link>
              <Link href="/#gallery" className="font-teko text-xl text-neutral-400 hover:text-muay-red transition-colors uppercase">
                Gym
              </Link>
              <Link href="/#schedule" className="font-teko text-xl text-neutral-400 hover:text-muay-red transition-colors uppercase">
                Training
              </Link>
              <Link href="/#location" className="font-teko text-xl text-neutral-400 hover:text-muay-red transition-colors uppercase">
                Location
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-neutral-800 bg-neutral-950 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="font-teko text-lg text-neutral-500 uppercase tracking-wider">
            Est. 2012. Old-School Muay Thai & Boxing.
          </p>
          <p className="mt-4 text-sm text-neutral-600">
            © 2025 The Union Muay Thai & Boxing Gym. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

