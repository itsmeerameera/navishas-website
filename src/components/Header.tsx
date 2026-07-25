'use client';

import React, { useState } from 'react';
import { MessageCircle, Menu, X, Heart } from 'lucide-react';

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
    <header className="sticky top-0 z-50 wedding-glass-header border-b border-[#C59B27]/25 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#C59B27] via-[#D97706] to-[#831843] flex items-center justify-center text-white font-serif font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
            N
          </div>
          <div>
            <div className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-[#2C221E] flex items-center gap-1.5">
              Navisha
              <Heart className="w-3.5 h-3.5 text-[#9F1239] fill-[#9F1239]" />
            </div>
            <p className="text-[10px] sm:text-xs text-[#831843] font-medium tracking-widest uppercase">
              Wedding Dance Choreography
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#443933]">
          <button onClick={() => scrollToSection('story')} className="hover:text-[#C59B27] transition-colors">
            Meet Navisha
          </button>
          <button onClick={() => scrollToSection('services')} className="hover:text-[#C59B27] transition-colors">
            Dance Experiences
          </button>
          <button onClick={() => scrollToSection('process')} className="hover:text-[#C59B27] transition-colors">
            The Journey
          </button>
          <button onClick={() => scrollToSection('testimonials')} className="hover:text-[#C59B27] transition-colors">
            Love Stories
          </button>
          <button onClick={() => scrollToSection('gallery')} className="hover:text-[#C59B27] transition-colors">
            Real Weddings
          </button>
        </nav>

        {/* Mobile & Desktop Quick Action Button */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/?text=Hi%20Navisha!%20I'd%20love%20to%20inquire%20about%20wedding%20dance%20choreography%20for%20my%20upcoming%20wedding!"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-full btn-wedding-gold text-xs sm:text-sm font-semibold shadow-md"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span className="hidden sm:inline">Inquire for Your Date</span>
            <span className="sm:hidden">Inquire</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#2C221E] hover:bg-[#F5EBE1]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-t border-[#C59B27]/20 px-6 py-5 flex flex-col gap-3 shadow-xl">
          <button 
            onClick={() => scrollToSection('story')} 
            className="text-left font-serif font-semibold text-lg text-[#2C221E] hover:text-[#C59B27] py-2 border-b border-[#C59B27]/10"
          >
            Meet Navisha
          </button>
          <button 
            onClick={() => scrollToSection('services')} 
            className="text-left font-serif font-semibold text-lg text-[#2C221E] hover:text-[#C59B27] py-2 border-b border-[#C59B27]/10"
          >
            Dance Experiences & Offerings
          </button>
          <button 
            onClick={() => scrollToSection('process')} 
            className="text-left font-serif font-semibold text-lg text-[#2C221E] hover:text-[#C59B27] py-2 border-b border-[#C59B27]/10"
          >
            How We Work Together
          </button>
          <button 
            onClick={() => scrollToSection('testimonials')} 
            className="text-left font-serif font-semibold text-lg text-[#2C221E] hover:text-[#C59B27] py-2 border-b border-[#C59B27]/10"
          >
            Love Stories & Real Reviews
          </button>
          <button 
            onClick={() => scrollToSection('gallery')} 
            className="text-left font-serif font-semibold text-lg text-[#2C221E] hover:text-[#C59B27] py-2 border-b border-[#C59B27]/10"
          >
            Wedding Dance Gallery
          </button>
          <button 
            onClick={() => scrollToSection('book')} 
            className="w-full mt-2 py-3 rounded-full btn-wedding-gold font-bold text-center shadow-lg"
          >
            Check Wedding Date Availability
          </button>
        </div>
      )}
    </header>
  );
};
