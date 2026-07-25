'use client';

import React, { useState } from 'react';
import Image from 'next/image';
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
        
        {/* Brand Logo & Image */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left group"
        >
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#C59B27]/40 shadow-md bg-white p-0.5 group-hover:scale-105 transition-transform">
            <Image
              src="/images/satrang_logo.png"
              alt="Satrang Dance Logo"
              fill
              className="object-contain"
            />
          </div>
          <div>
            <div className="font-serif font-bold text-xl sm:text-2xl tracking-wide text-[#2C221E] flex items-center gap-1.5">
              Satrang Dance
              <span className="text-xs font-sans font-normal text-[#831843] bg-[#FCF2F4] px-2 py-0.5 rounded-full border border-[#9F1239]/20 hidden sm:inline">
                by Navisha
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-[#831843] font-medium tracking-widest uppercase">
              Wedding & Sangeet Choreography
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
          <button onClick={() => scrollToSection('faq')} className="hover:text-[#C59B27] transition-colors">
            FAQ
          </button>
        </nav>

        {/* Mobile & Desktop Quick Action Button */}
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/?text=Hi%20Navisha!%20I'd%20love%20to%20inquire%20about%20Satrang%20Dance%20choreography%20for%20my%20upcoming%20wedding!"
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
            Meet Navisha & Satrang Dance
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
