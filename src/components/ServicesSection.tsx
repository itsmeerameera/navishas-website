'use client';

import React from 'react';
import { CHOREOGRAPHY_PACKAGES } from '../data/choreographyData';
import { CheckCircle2, Music, Clock, Users, ArrowRight, Sparkles, Heart } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const selectPackage = (title: string) => {
    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' });
      const select = document.getElementById('packageSelect') as HTMLSelectElement;
      if (select) {
        select.value = title;
      }
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span>Celebration Offerings</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            Bespoke Dance <span className="text-burgundy-gradient">Experiences</span>
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            Crafted for all experience levels—from intimate couple first dances to energetic multi-group Sangeet celebrations.
          </p>
        </div>

        {/* Package Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {CHOREOGRAPHY_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl wedding-card p-6 sm:p-8 flex flex-col justify-between relative border ${
                pkg.popular ? 'border-[#C59B27]/60 shadow-xl' : 'border-[#C59B27]/25'
              }`}
            >
              {/* Popular Badge */}
              {pkg.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full btn-wedding-gold text-white text-xs font-serif font-bold uppercase tracking-wider shadow-md">
                  {pkg.badge}
                </div>
              )}

              <div>
                <div className="mb-4">
                  <h3 className="font-serif text-2xl font-bold text-[#2C221E] mb-1.5">{pkg.title}</h3>
                  <p className="text-xs text-[#831843] font-medium">{pkg.tagline}</p>
                </div>

                {/* Details Pills */}
                <div className="space-y-2.5 mb-6 py-4 border-y border-[#C59B27]/20 text-xs text-[#6B5C54]">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#831843] shrink-0" />
                    <span><strong>Designed For:</strong> {pkg.idealFor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C59B27] shrink-0" />
                    <span><strong>Duration:</strong> {pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#9F1239] shrink-0" />
                    <span><strong>Music:</strong> {pkg.recommendedSongs}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8 text-xs sm:text-sm text-[#443933]">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => selectPackage(pkg.title)}
                className={`w-full py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  pkg.popular
                    ? 'btn-wedding-gold text-white shadow-lg'
                    : 'btn-wedding-outline'
                }`}
              >
                <span>Inquire for Your Date</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
