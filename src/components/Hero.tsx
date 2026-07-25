'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, Calendar, Heart, Star, Users } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      {/* Background Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/15 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-pink-500/15 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>13+ Years of Unforgettable Wedding Choreography</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Turn Your Wedding Dance Into the <span className="text-gradient-vibrant">Most Fun Part</span> of Planning
            </h1>

            {/* Subtitle */}
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Customized, stress-free choreography for couples, families, and friends. No prior dance experience needed—just pure joy, laughter, and lifelong memories.
            </p>

            {/* Call to Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={scrollToBooking}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-gold-btn text-white font-bold text-base shadow-xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Book Your Consultation
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('story');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-7 py-4 rounded-xl glass-panel text-gray-200 hover:text-white font-semibold text-base border border-amber-500/30 hover:border-amber-400 transition-colors flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5 text-pink-400" />
                Read Nivisha's Story
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center sm:text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-gradient-gold">13+ Yrs</div>
                <div className="text-xs text-gray-400">Trusted Experience</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-pink-400">100%</div>
                <div className="text-xs text-gray-400">Fun & Stress-Free</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-amber-300">4x</div>
                <div className="text-xs text-gray-400">Repeat Client Record</div>
              </div>
            </div>
          </div>

          {/* Hero Visual Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-amber-500/30 shadow-2xl">
              <div className="relative h-[340px] sm:h-[420px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero.jpg"
                  alt="Vibrant Wedding Dance Choreography Session with Nivisha"
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/20 to-transparent" />
                
                {/* Floating Overlay Pill */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel border border-amber-400/30 text-white flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-300">Family & Friends Bonding</div>
                    <div className="text-[11px] text-gray-200">"The most memorable highlight of our entire wedding."</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
