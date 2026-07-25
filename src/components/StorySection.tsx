'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, Sparkles, UserCheck, ShieldCheck } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="py-16 md:py-24 relative overflow-hidden bg-purple-950/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Story Image Left */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden glass-card p-2 border border-pink-500/30 shadow-2xl">
              <div className="relative h-[360px] sm:h-[440px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/story.jpg"
                  alt="Nivisha teaching choreography to family group"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-transparent" />
              </div>

              {/* Floating Quote Badge */}
              <div className="absolute -bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-amber-400/40 text-amber-200 shadow-xl flex items-start gap-3">
                <Heart className="w-6 h-6 text-pink-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm italic">
                  "I don't just teach steps—I develop long-lasting relationships and make you feel like family."
                </p>
              </div>
            </div>
          </div>

          {/* Story Text Right */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold">
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span>Meet Nivisha</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-snug">
              From Stage Performer to <span className="text-gradient-vibrant">Personalized Wedding Choreographer</span>
            </h2>

            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              <p>
                "I started out as a stage dancer performing Bhangra, Raas, and Garba routines on competitive teams. But over time, stage performances began to feel impersonal—you'd perform a pre-set routine at someone's wedding and leave without ever making a true connection."
              </p>
              
              <p>
                "Everything changed when I started choreographing directly for couples and their families. Watching parents, siblings, and best friends come together to perform for their loved ones felt so much more intimate, meaningful, and joyful."
              </p>

              <p>
                "I realized you could get a completely customized, high-energy performance created specifically for your family—for less than what you would pay to hire outside performers. So I pivoted entirely to wedding choreography, and I've been loving every moment since."
              </p>
            </div>

            {/* Core Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl glass-card border border-white/10 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Part of the Family</h4>
                  <p className="text-xs text-gray-400">Warm, encouraging environment where every dancer feels comfortable.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl glass-card border border-white/10 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Zero Stress Guarantee</h4>
                  <p className="text-xs text-gray-400">Wedding planning is hard; dance practice with Nivisha is the fun part!</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
