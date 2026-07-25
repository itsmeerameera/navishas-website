'use client';

import React from 'react';
import { CHOREOGRAPHY_PACKAGES } from '../data/choreographyData';
import { CheckCircle2, Music, Clock, Users, ArrowRight, Sparkles } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const selectPackage = (title: string) => {
    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' });
      // Pre-fill select if available
      const select = document.getElementById('packageSelect') as HTMLSelectElement;
      if (select) {
        select.value = title;
      }
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Choreography Services</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Tailored <span className="text-gradient-gold">Choreography Packages</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base">
            Designed for all experience levels—from beginner-friendly couple dances to high-energy multi-group Sangeet spectacles.
          </p>
        </div>

        {/* Package Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {CHOREOGRAPHY_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl glass-card p-6 sm:p-8 flex flex-col justify-between relative border ${
                pkg.popular ? 'border-amber-400/60 shadow-xl shadow-amber-500/10' : 'border-white/10'
              }`}
            >
              {/* Popular Badge */}
              {pkg.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-gold-btn text-white text-xs font-extrabold uppercase tracking-wider shadow-md">
                  {pkg.badge}
                </div>
              )}

              <div>
                <div className="mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5">{pkg.title}</h3>
                  <p className="text-xs text-amber-300/90 font-medium">{pkg.tagline}</p>
                </div>

                {/* Details Pills */}
                <div className="space-y-2 mb-6 py-4 border-y border-white/10 text-xs text-gray-300">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-pink-400 shrink-0" />
                    <span><strong>Ideal For:</strong> {pkg.idealFor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span><strong>Duration:</strong> {pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-purple-400 shrink-0" />
                    <span><strong>Songs:</strong> {pkg.recommendedSongs}</span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8 text-xs sm:text-sm text-gray-300">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => selectPackage(pkg.title)}
                className={`w-full py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  pkg.popular
                    ? 'bg-gradient-gold-btn text-white shadow-lg'
                    : 'glass-panel text-gray-200 hover:text-white border border-amber-500/30 hover:border-amber-400'
                }`}
              >
                <span>Select & Inquire</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
