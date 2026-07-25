'use client';

import React from 'react';
import { Sparkles, Heart, MessageCircle, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="glass-panel border-t border-amber-500/20 py-12 text-gray-400 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                N
              </div>
              <span className="font-extrabold text-lg text-white">Nivisha Wedding Choreography</span>
            </div>
            <p className="text-xs text-gray-300 max-w-sm leading-relaxed">
              Making wedding dance choreography the most fun, stress-free, and memorable part of your celebration. Serving couples and families across the Bay Area & virtually worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">Quick Navigation</h4>
            <ul className="space-y-1.5">
              <li>
                <a href="#story" className="hover:text-amber-400 transition-colors">Nivisha's Story</a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">Choreography Packages</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-amber-400 transition-colors">Repeat Client Reviews</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-400 transition-colors">Dance Routine Showcase</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider mb-2">Get in Touch</h4>
            <div className="space-y-2">
              <a
                href="https://wa.me/?text=Hi%20Nivisha!"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-amber-300 hover:text-amber-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Nivisha</span>
              </a>
              <a
                href="mailto:nivisha.choreography@gmail.com"
                className="flex items-center gap-2 text-gray-300 hover:text-white"
              >
                <Mail className="w-4 h-4" />
                <span>nivisha.choreography@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>© {new Date().getFullYear()} Nivisha Wedding Choreography. All rights reserved.</p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
            <span>for joyful wedding celebrations</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
