import React from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { StorySection } from '@/components/StorySection';
import { WhatsDifferentSection } from '@/components/WhatsDifferentSection';
import { ProcessSection } from '@/components/ProcessSection';
import { ServicesSection } from '@/components/ServicesSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { VideoGallery } from '@/components/VideoGallery';
import { FAQSection } from '@/components/FAQSection';
import { BookingForm } from '@/components/BookingForm';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C221E] flex flex-col font-sans selection:bg-[#C59B27] selection:text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <StorySection />
        <WhatsDifferentSection />
        <ProcessSection />
        <ServicesSection />
        <TestimonialsSection />
        <VideoGallery />
        <FAQSection />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
