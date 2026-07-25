'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { VIDEO_REELS } from '../data/choreographyData';
import { Play, Sparkles, Film, X } from 'lucide-react';

export const VideoGallery: React.FC = () => {
  const [activeModalVideo, setActiveModalVideo] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Film className="w-4 h-4 text-purple-400" />
            <span>Choreography Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            See the <span className="text-gradient-gold">Magic in Motion</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base">
            High-energy Bhangra, joyful Sangeet medleys, and romantic couple first dances.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {VIDEO_REELS.map((reel) => (
            <div
              key={reel.id}
              className="rounded-3xl glass-card overflow-hidden border border-white/10 group hover:border-amber-400/50 transition-all"
            >
              {/* Thumbnail Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={reel.thumbnailUrl}
                  alt={reel.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/30 to-transparent" />

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-semibold text-white">
                  {reel.duration}
                </div>

                {/* Play Button Overlay */}
                <button
                  onClick={() => setActiveModalVideo(reel.title)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-gradient-gold-btn text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform"
                  aria-label={`Play ${reel.title}`}
                >
                  <Play className="w-7 h-7 fill-white ml-1" />
                </button>
              </div>

              {/* Reel Metadata */}
              <div className="p-6 space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold">
                  {reel.category}
                </span>
                <h3 className="text-xl font-bold text-white">{reel.title}</h3>
                <p className="text-xs sm:text-sm text-gray-300">{reel.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Preview */}
      {activeModalVideo && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-2xl w-full glass-panel rounded-3xl p-6 sm:p-8 border border-amber-400/40 space-y-6">
            <button
              onClick={() => setActiveModalVideo(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">Sample Reel</span>
              <h3 className="text-xl font-bold text-white">{activeModalVideo}</h3>
            </div>

            <div className="aspect-video rounded-2xl bg-purple-950/80 flex flex-col items-center justify-center p-6 text-center space-y-4 border border-white/10">
              <Play className="w-12 h-12 text-amber-400 animate-pulse" />
              <div>
                <p className="text-sm font-semibold text-white">Full Video Routine Preview</p>
                <p className="text-xs text-gray-400 max-w-sm mt-1">
                  Connect directly with Nivisha on WhatsApp to watch private client routine samples and custom song medleys!
                </p>
              </div>
              <a
                href="https://wa.me/?text=Hi%20Nivisha!%20I'd%20love%20to%20watch%20sample%20dance%20routine%20videos%20for%20my%20wedding!"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-gold-btn text-white font-bold text-xs shadow-lg"
              >
                Request Private Reels on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
