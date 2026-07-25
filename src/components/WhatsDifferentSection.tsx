'use client';

import React from 'react';
import { Heart, Sparkles, Video, Music, ShieldCheck, Repeat, Users } from 'lucide-react';

export const WhatsDifferentSection: React.FC = () => {
  const differentiators = [
    {
      icon: <Repeat className="w-6 h-6 text-[#9A761C]" />,
      title: "13-Year Unmatched Client Trust",
      description: "Brides from 2013 return 13 years later for their siblings' weddings, and families book us 4 years in a row. We don't just teach steps—we become part of your family."
    },
    {
      icon: <Heart className="w-6 h-6 text-[#831843]" />,
      title: "Intimate & Meaningful > Stage Performers",
      description: "Hiring outside stage dancers can feel cold and generic. We create customized performances for your loved ones at a fraction of the cost, making the stage truly yours."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#D97706]" />,
      title: "The Fun, Stress-Free Highlight",
      description: "Wedding planning is overwhelming and stressful. Our rehearsals are designed to be your favorite part of the entire week—filled with laughter, music, and zero pressure."
    },
    {
      icon: <Video className="w-6 h-6 text-[#831843]" />,
      title: "Out-of-Town Video Breakdowns",
      description: "Have cousins or groomsmen flying in from out of state? We record step-by-step video practice guides so everyone learns smoothly before arriving."
    },
    {
      icon: <Music className="w-6 h-6 text-[#9A761C]" />,
      title: "Custom Music Editing & Curation",
      description: "We don't just choreograph—we professionally edit your favorite Bollywood, Bhangra & Garba songs into seamless audio medleys built for maximum crowd energy."
    }
  ];

  return (
    <section id="different" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span>The Satrang Experience</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            What’s Different <span className="text-gold-gradient">About Me</span>
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            Why brides, grooms, and families choose Satrang Dance by Navisha time and time again.
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 items-stretch">
          {differentiators.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white p-7 border border-[#C59B27]/25 shadow-xs hover:border-[#C59B27]/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#FCF2F4] border border-[#9F1239]/20 flex items-center justify-center mb-5">
                  {item.icon}
                </div>

                <h3 className="font-serif font-bold text-xl text-[#2C221E] mb-2">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#6B5C54] leading-relaxed font-sans">{item.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#C59B27]/15 flex items-center gap-1 text-[11px] font-semibold text-[#831843]">
                <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Navisha's Personal Promise</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
