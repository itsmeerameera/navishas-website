'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, Calendar, Sparkles, Star, Award } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FDF8F3] to-[#FAF6F0]">
      {/* Background Soft Gold Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C59B27]/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              <span>Bespoke Wedding & Sangeet Choreography</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-6xl font-bold text-[#2C221E] tracking-tight leading-[1.15]">
              Dance Into Your Forever with <span className="text-burgundy-gradient">Confidence & Joy</span>
            </h1>

            {/* Subtitle */}
            <p className="text-[#6B5C54] text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Personalized choreography tailored to your love story, family traditions, and favorite songs. We turn dance rehearsals into the most fun, stress-free highlight of your wedding journey.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={scrollToBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-full btn-wedding-gold font-bold text-base shadow-xl flex items-center justify-center gap-2.5"
              >
                <Calendar className="w-5 h-5" />
                Reserve Your Wedding Date
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('story');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-full btn-wedding-outline font-serif font-bold text-base flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 text-[#9F1239] fill-[#9F1239]" />
                Meet Navisha
              </button>
            </div>

            {/* Trust Highlights Ribbon */}
            <div className="pt-8 border-t border-[#C59B27]/20 grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0 text-center sm:text-left">
              <div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-[#9A761C]">13+ Yrs</div>
                <div className="text-xs text-[#6B5C54] font-medium">Wedding Experience</div>
              </div>
              <div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-[#831843]">100%</div>
                <div className="text-xs text-[#6B5C54] font-medium">Joyous & Stress-Free</div>
              </div>
              <div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-[#D97706]">4x</div>
                <div className="text-xs text-[#6B5C54] font-medium">Repeat Family Brides</div>
              </div>
            </div>

          </div>

          {/* Hero Visual Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden wedding-card p-3 border border-[#C59B27]/30 shadow-2xl">
              <div className="relative h-[360px] sm:h-[440px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero.jpg"
                  alt="Romantic First Dance Choreography Session with Navisha"
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-transparent to-transparent" />
                
                {/* Romantic Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-[#C59B27]/30 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#FCF2F4] flex items-center justify-center text-[#831843] shrink-0">
                    <Heart className="w-5 h-5 fill-[#831843]" />
                  </div>
                  <div>
                    <div className="font-serif font-bold text-sm text-[#2C221E]">Family & Friends Bonding</div>
                    <div className="text-xs text-[#6B5C54]">"The most memorable part of our entire wedding."</div>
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
