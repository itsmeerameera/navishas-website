'use client';

import React, { useState } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-amber-500/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 text-left group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            N
          </div>
          <div>
            <div className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-1.5">
              Nivisha
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            </div>
            <p className="text-[10px] sm:text-xs text-amber-300/80 font-medium tracking-wide">
              Wedding Choreography
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-200">
          <button onClick={() => scrollToSection('story')} className="hover:text-amber-400 transition-colors">
            Nivisha's Story
          </button>
          <button onClick={() => scrollToSection('services')} className="hover:text-amber-400 transition-colors">
            Packages
          </button>
          <button onClick={() => scrollToSection('testimonials')} className="hover:text-amber-400 transition-colors">
            Repeat Clients
          </button>
          <button onClick={() => scrollToSection('gallery')} className="hover:text-amber-400 transition-colors">
            Dances
          </button>
        </nav>

        {/* Mobile & Desktop Quick Action Button */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/?text=Hi%20Nivisha!%20I'm%20interested%20in%20wedding%20dance%20choreography%20for%20my%20upcoming%20event."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-gold-btn text-white font-semibold text-xs sm:text-sm shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp Nivisha</span>
            <span className="sm:hidden">Chat</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-amber-500/20 px-6 py-5 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          <button 
            onClick={() => scrollToSection('story')} 
            className="text-left font-medium text-gray-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            Nivisha's Story
          </button>
          <button 
            onClick={() => scrollToSection('services')} 
            className="text-left font-medium text-gray-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            Choreography Packages
          </button>
          <button 
            onClick={() => scrollToSection('testimonials')} 
            className="text-left font-medium text-gray-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            Repeat Clients & Reviews
          </button>
          <button 
            onClick={() => scrollToSection('gallery')} 
            className="text-left font-medium text-gray-200 hover:text-amber-400 py-2 border-b border-white/5"
          >
            Dance Routine Showcase
          </button>
          <button 
            onClick={() => scrollToSection('book')} 
            className="w-full mt-2 py-3 rounded-xl bg-gradient-gold-btn text-white font-bold text-center shadow-lg"
          >
            Book Free Consultation
          </button>
        </div>
      )}
    </header>
  );
};
