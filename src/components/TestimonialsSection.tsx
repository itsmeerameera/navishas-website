'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/choreographyData';
import { Star, Quote, ChevronLeft, ChevronRight, Heart, Award } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? TESTIMONIALS.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current === TESTIMONIALS.length - 1 ? 0 : current + 1));
  };

  const activeTestimonial = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF3EC] border-y border-[#C59B27]/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Heart className="w-4 h-4 text-[#9F1239] fill-[#9F1239]" />
            <span>Love Stories & Memories</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            What <span className="text-gold-gradient">Brides & Families</span> Say
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            "I have repeat clients returning 13 years later because I treat every family like my own." — Navisha
          </p>
        </div>

        {/* Highlight Stats Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="p-4 rounded-2xl bg-white text-center border border-[#C59B27]/25 shadow-xs">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#9A761C] mb-0.5">13 Years</div>
            <div className="text-xs text-[#6B5C54]">Repeat Client Span (2013 &rarr; 2026)</div>
          </div>
          <div className="p-4 rounded-2xl bg-white text-center border border-[#9F1239]/20 shadow-xs">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#831843] mb-0.5">4 Times</div>
            <div className="text-xs text-[#6B5C54]">Repeat Bookings for 1 Family</div>
          </div>
          <div className="p-4 rounded-2xl bg-white text-center border border-[#C59B27]/25 shadow-xs">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#D97706] mb-0.5">100%</div>
            <div className="text-xs text-[#6B5C54]">Stress-Free Rehearsals</div>
          </div>
          <div className="p-4 rounded-2xl bg-white text-center border border-[#C59B27]/25 shadow-xs">
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#9A761C] mb-0.5">5.0 ★</div>
            <div className="text-xs text-[#6B5C54]">Heartfelt Family Love</div>
          </div>
        </div>

        {/* Testimonials Carousel Card */}
        <div className="relative rounded-3xl bg-white p-6 sm:p-10 border border-[#C59B27]/30 shadow-xl">
          <Quote className="w-14 h-14 text-[#C59B27]/15 absolute top-6 right-6 pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Stars & Tag */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 text-[#C59B27]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C59B27] text-[#C59B27]" />
                ))}
              </div>

              <span className="px-3.5 py-1 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-bold font-serif">
                {activeTestimonial.highlight}
              </span>
            </div>

            {/* Quote Body */}
            <p className="font-serif text-xl sm:text-2xl font-medium text-[#2C221E] leading-relaxed italic">
              "{activeTestimonial.quote}"
            </p>

            {/* Author Meta */}
            <div className="flex items-center justify-between pt-4 border-t border-[#C59B27]/20">
              <div>
                <h4 className="font-serif font-bold text-lg text-[#831843]">{activeTestimonial.clientName}</h4>
                <p className="text-xs text-[#6B5C54]">{activeTestimonial.event} &bull; {activeTestimonial.location}</p>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full bg-[#FAF6F0] border border-[#C59B27]/30 flex items-center justify-center text-[#2C221E] hover:bg-[#C59B27] hover:text-white transition-colors"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full bg-[#FAF6F0] border border-[#C59B27]/30 flex items-center justify-center text-[#2C221E] hover:bg-[#C59B27] hover:text-white transition-colors"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
