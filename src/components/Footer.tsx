'use client';

import React from 'react';
import { Heart, MessageCircle, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF6F0] border-t border-[#C59B27]/25 py-12 text-[#6B5C54] text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#C59B27] via-[#D97706] to-[#831843] flex items-center justify-center text-white font-serif font-bold text-base">
                N
              </div>
              <span className="font-serif font-bold text-xl text-[#2C221E]">Nivisha Wedding Choreography</span>
            </div>
            <p className="text-xs text-[#6B5C54] max-w-sm leading-relaxed font-sans">
              Creating joyful, effortless, and unforgettable wedding dance experiences. Serving couples and families across the Bay Area & virtually worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 text-xs font-sans">
            <h4 className="font-serif font-bold text-[#2C221E] uppercase tracking-wider mb-2">Explore</h4>
            <ul className="space-y-2">
              <li>
                <a href="#story" className="hover:text-[#C59B27] transition-colors">Meet Nivisha</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C59B27] transition-colors">Dance Experiences</a>
              </li>
              <li>
                <a href="#process" className="hover:text-[#C59B27] transition-colors">How We Work</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#C59B27] transition-colors">Love Stories</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C59B27] transition-colors">Real Weddings</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2 text-xs font-sans">
            <h4 className="font-serif font-bold text-[#2C221E] uppercase tracking-wider mb-2">Inquire</h4>
            <div className="space-y-2.5">
              <a
                href="https://wa.me/?text=Hi%20Nivisha!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#831843] font-bold hover:text-[#9F1239]"
              >
                <MessageCircle className="w-4 h-4 fill-[#831843]" />
                <span>WhatsApp Nivisha</span>
              </a>
              <a
                href="mailto:nivisha.choreography@gmail.com"
                className="flex items-center gap-2 text-[#6B5C54] hover:text-[#2C221E]"
              >
                <Mail className="w-4 h-4 text-[#C59B27]" />
                <span>nivisha.choreography@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-[#C59B27]/20 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 font-sans">
          <p>© {new Date().getFullYear()} Nivisha Wedding Choreography. All rights reserved.</p>
          <div className="flex items-center gap-1 text-[#6B5C54]">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#9F1239] fill-[#9F1239]" />
            <span>for joyful wedding celebrations</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
