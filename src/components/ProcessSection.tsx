'use client';

import React from 'react';
import { Sparkles, Music, Video, Heart, CheckCircle2 } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Initial Coffee & Music Consultation',
      description: 'We meet over tea/coffee or video to discuss your song ideas, wedding outfits, stage layout, and comfort levels.'
    },
    {
      step: '02',
      title: 'Custom Audio Medley & Choreography',
      description: 'Navisha professionally edits your music medleys and designs moves that make you look natural and effortless.'
    },
    {
      step: '03',
      title: 'Joyful Rehearsals & Video Practice Guides',
      description: 'Private studio sessions filled with laughter, plus step-by-step video breakdowns for out-of-town family members.'
    },
    {
      step: '04',
      title: 'Final Rehearsal & Show-Stopping Dance',
      description: 'Entrance positioning, dip/spin guidance, and stage direction so you step onto the dance floor feeling radiant.'
    }
  ];

  return (
    <section id="process" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span>The Choreography Journey</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            How We Create Your <span className="text-gold-gradient">Wedding Dance</span>
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            From your first song selection to your final bow on the dance floor, we make every step seamless and fun.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl wedding-card p-6 border border-[#C59B27]/25 relative flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#FCF2F4] border border-[#9F1239]/20 flex items-center justify-center font-serif text-xl font-bold text-[#831843] mb-4">
                  {item.step}
                </div>

                <h3 className="font-serif text-xl font-bold text-[#2C221E] mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#6B5C54] leading-relaxed font-sans">{item.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#C59B27]/15 flex items-center gap-1.5 text-[11px] font-semibold text-[#831843]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Stress-Free Experience</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
