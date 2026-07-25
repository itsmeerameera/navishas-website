'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, MessageCircle, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF6F0] border-t border-[#C59B27]/25 py-12 text-[#6B5C54] text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white border border-[#C59B27]/40 shadow-sm p-0.5">
                <Image
                  src="/images/satrang_logo.png"
                  alt="Satrang Dance Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif font-bold text-xl text-[#2C221E] block">Satrang Dance</span>
                <span className="text-xs text-[#831843] font-medium">Wedding & Sangeet Choreography by Navisha</span>
              </div>
            </div>
            <p className="text-xs text-[#6B5C54] max-w-sm leading-relaxed font-sans">
              Satrang Dance brings the seven colors of South Asian dance celebration—Bhangra, Garba, Raas, Bollywood & First Dances—to couples and families across the Bay Area & virtually worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 text-xs font-sans">
            <h4 className="font-serif font-bold text-[#2C221E] uppercase tracking-wider mb-2">Explore</h4>
            <ul className="space-y-2">
              <li>
                <a href="#story" className="hover:text-[#C59B27] transition-colors">Meet Navisha</a>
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
                href="https://wa.me/?text=Hi%20Navisha!%20I'd%20love%20to%20inquire%20about%20Satrang%20Dance%20choreography!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#831843] font-bold hover:text-[#9F1239]"
              >
                <MessageCircle className="w-4 h-4 fill-[#831843]" />
                <span>WhatsApp Satrang Dance</span>
              </a>
              <a
                href="mailto:navisha.choreography@gmail.com"
                className="flex items-center gap-2 text-[#6B5C54] hover:text-[#2C221E]"
              >
                <Mail className="w-4 h-4 text-[#C59B27]" />
                <span>navisha.choreography@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-[#C59B27]/20 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 font-sans">
          <p>© {new Date().getFullYear()} Satrang Dance by Navisha. All rights reserved.</p>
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
