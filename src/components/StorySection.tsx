'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, Sparkles, UserCheck, ShieldCheck, Palette } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF3EC] border-y border-[#C59B27]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Story Image Left */}
          <div className="lg:col-span-5 relative order-2 lg:order-1 space-y-4">
            <div className="relative rounded-3xl overflow-hidden wedding-card p-3 border border-[#C59B27]/30 shadow-2xl">
              <div className="relative h-[340px] sm:h-[400px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/story.jpg"
                  alt="Navisha teaching choreography to family group"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/70 via-transparent to-transparent" />
              </div>

              {/* Floating Quote Badge */}
              <div className="absolute -bottom-6 left-6 right-6 p-4 rounded-2xl bg-white border border-[#C59B27]/40 shadow-xl flex items-start gap-3">
                <Heart className="w-6 h-6 text-[#9F1239] fill-[#9F1239] shrink-0 mt-0.5" />
                <p className="font-serif text-sm italic text-[#2C221E]">
                  "At Satrang Dance, I don't just teach steps—I develop long-lasting relationships and treat every client like family."
                </p>
              </div>
            </div>
          </div>

          {/* Story Text Right */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              <span>The Story Behind Satrang Dance</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight leading-snug">
              Bringing <span className="text-burgundy-gradient">Seven Colors of Dance</span> to Your Celebration
            </h2>

            <div className="space-y-4 text-[#6B5C54] text-base leading-relaxed font-sans">
              <p>
                <strong>Why "Satrang"?</strong> In Indian tradition, <em>Satrang</em> represents the seven vibrant colors of the rainbow. Navisha founded Satrang Dance to blend the rich spectrum of South Asian dance styles—Bhangra, Garba, Raas, Bollywood, Giddha, and romantic couple routines—into one joyful, cohesive experience.
              </p>
              
              <p>
                "I started out as a stage dancer performing Bhangra and Garba on competitive teams. But over time, performing on stage began to feel impersonal—you'd perform a set routine at someone's wedding and leave without ever making a true connection."
              </p>

              <p>
                "Everything changed when I started choreographing directly for couples and their families through <strong>Satrang Dance</strong>. Watching parents, siblings, and best friends come together to perform for their loved ones felt so much more intimate, meaningful, and joyful."
              </p>
            </div>

            {/* Core Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-white border border-[#C59B27]/25 shadow-xs flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FCF2F4] flex items-center justify-center text-[#831843] shrink-0">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#2C221E]">7 Dance Styles</h4>
                  <p className="text-xs text-[#6B5C54] mt-0.5">Bhangra, Garba/Raas, Bollywood, Giddha, First Dance & Fusion.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#C59B27]/25 shadow-xs flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FAF3EC] flex items-center justify-center text-[#C59B27] shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#2C221E]">Zero Stress Guarantee</h4>
                  <p className="text-xs text-[#6B5C54] mt-0.5">Wedding planning is hard; dance practice with Navisha is pure fun.</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
