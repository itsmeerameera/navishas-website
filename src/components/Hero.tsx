'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, Calendar, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF6F0] via-[#FDF8F3] to-[#FAF6F0]">
      {/* Background Soft Gold Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#C59B27]/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Brand Art Badge Banner */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-[#C59B27]/30 shadow-md">
              <div className="relative w-7 h-7 rounded-full overflow-hidden bg-white">
                <Image
                  src="/images/satrang_logo.png"
                  alt="Satrang Dance Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-serif font-bold text-sm text-[#2C221E]">
                Satrang Dance <span className="font-sans font-normal text-xs text-[#831843]">by Navisha</span>
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-6xl font-bold text-[#2C221E] tracking-tight leading-[1.15]">
              Dance Into Your Forever in <span className="text-burgundy-gradient">Seven Colors of Joy</span>
            </h1>

            {/* Subtitle */}
            <p className="text-[#6B5C54] text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Bespoke wedding dance choreography by Navisha. From vibrant Bhangra & festive Garba to romantic first dances—we bring your favorite songs to life with pure laughter, confidence, and family love.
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

          {/* Hero Visual Right with Featured Satrang Artwork Showcase */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Satrang Artwork Card */}
            <div className="rounded-3xl bg-white p-4 border border-[#C59B27]/30 shadow-xl text-center space-y-3 relative overflow-hidden">
              <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden bg-white border border-gray-100">
                <Image
                  src="/images/satrang_logo.png"
                  alt="Satrang Dance Official Brand Artwork"
                  fill
                  priority
                  className="object-contain p-2"
                />
              </div>
              <div className="px-2">
                <span className="font-serif font-bold text-lg text-[#2C221E] block">Satrang Dance</span>
                <p className="text-xs text-[#6B5C54]">"Satrang" = The Seven Colors of Celebration, Unity & Love</p>
              </div>
            </div>

            {/* Wedding Dance Photo Card */}
            <div className="relative rounded-3xl overflow-hidden wedding-card p-2.5 border border-[#C59B27]/30 shadow-xl">
              <div className="relative h-[200px] sm:h-[240px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero.jpg"
                  alt="First Dance Session with Navisha"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white text-xs font-serif font-bold">
                  Bespoke Rehearsals for Couples & Families
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
