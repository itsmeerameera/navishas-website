'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { VIDEO_REELS } from '../data/choreographyData';
import { Play, Sparkles, Film, X } from 'lucide-react';

export const VideoGallery: React.FC = () => {
  const [activeModalVideo, setActiveModalVideo] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF6F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Film className="w-4 h-4 text-[#C59B27]" />
            <span>Real Wedding Dances</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            See the <span className="text-gold-gradient">Magic in Motion</span>
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            High-energy Bhangra routines, joyful Sangeet family medleys, and romantic couple first dances.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {VIDEO_REELS.map((reel) => (
            <div
              key={reel.id}
              className="rounded-3xl wedding-card overflow-hidden border border-[#C59B27]/25 group hover:border-[#C59B27]/60 transition-all"
            >
              {/* Thumbnail Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={reel.thumbnailUrl}
                  alt={reel.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/80 via-[#2C221E]/20 to-transparent" />

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-xs font-semibold text-white">
                  {reel.duration}
                </div>

                {/* Play Button Overlay */}
                <button
                  onClick={() => setActiveModalVideo(reel.title)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full btn-wedding-gold text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform"
                  aria-label={`Play ${reel.title}`}
                >
                  <Play className="w-7 h-7 fill-white ml-1" />
                </button>
              </div>

              {/* Reel Metadata */}
              <div className="p-6 space-y-2 bg-white">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FCF2F4] text-[#831843] text-xs font-serif font-bold">
                  {reel.category}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#2C221E]">{reel.title}</h3>
                <p className="text-xs sm:text-sm text-[#6B5C54] font-sans">{reel.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Preview */}
      {activeModalVideo && (
        <div className="fixed inset-0 z-50 bg-[#2C221E]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#C59B27]/40 shadow-2xl space-y-6">
            <button
              onClick={() => setActiveModalVideo(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-[#2C221E] hover:bg-[#FAF6F0]"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-bold text-[#C59B27] uppercase tracking-wide font-serif">Sample Routine</span>
              <h3 className="font-serif text-2xl font-bold text-[#2C221E]">{activeModalVideo}</h3>
            </div>

            <div className="aspect-video rounded-2xl bg-[#FAF3EC] flex flex-col items-center justify-center p-6 text-center space-y-4 border border-[#C59B27]/20">
              <Play className="w-12 h-12 text-[#C59B27] animate-pulse" />
              <div>
                <p className="font-serif text-base font-bold text-[#2C221E]">Full Wedding Routine Video Preview</p>
                <p className="text-xs text-[#6B5C54] max-w-sm mt-1 font-sans">
                  Connect directly with Navisha on WhatsApp to watch private client dance routine samples and song medleys!
                </p>
              </div>
              <a
                href="https://wa.me/?text=Hi%20Navisha!%20I'd%20love%20to%20watch%20sample%20dance%20routine%20reels%20for%20my%20wedding!"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full btn-wedding-gold font-bold text-xs shadow-lg"
              >
                Request Private Dance Reels on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
