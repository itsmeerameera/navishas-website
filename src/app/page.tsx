import React from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { StorySection } from '@/components/StorySection';
import { ServicesSection } from '@/components/ServicesSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { VideoGallery } from '@/components/VideoGallery';
import { BookingForm } from '@/components/BookingForm';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0b17] text-gray-100 flex flex-col font-sans selection:bg-amber-500 selection:text-white">
      <Header />
      <main className="flex-1">
        <Hero />
        <StorySection />
        <ServicesSection />
        <TestimonialsSection />
        <VideoGallery />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
