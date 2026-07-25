'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: "How far in advance should I book wedding choreography with Satrang Dance?",
    answer: "3 months ahead is the sweet spot! It gives us plenty of time to select your favorite music, craft personalized choreography, and practice comfortably without anyone feeling rushed. However, if your wedding is coming up fast, reach out anyway—Navisha will let you know what's possible!"
  },
  {
    question: "Do I or my family need any prior dance experience?",
    answer: "Not at all! Navisha has worked with couples and family members who have never danced a day in their lives, as well as experienced dancers. Everything is custom built around your comfort level. The goal is to make you feel confident, radiant, and happy on stage."
  },
  {
    question: "How many sessions do we need for a First Dance vs. a Sangeet group?",
    answer: "For a Couple's First Dance, most couples need 3 to 5 sessions. For a Sangeet or multi-family group performance, usually 4 to 8 sessions depending on song length, group size, and how quickly everyone picks up the moves."
  },
  {
    question: "Can Navisha edit our Bollywood, Bhangra, or Garba songs into a medley?",
    answer: "Yes! Navisha professionally edits audio tracks to the perfect length and seamlessly mixes multiple Bollywood, Bhangra, or Garba tracks into high-energy medleys tailored to your entrance and performance timing."
  },
  {
    question: "Where do practice sessions take place?",
    answer: "Wherever works best for you! Rehearsals can take place in your living room, backyard, local community hall, or rented dance studio across the Bay Area. We also provide step-by-step video practice breakdowns for out-of-town family members."
  },
  {
    question: "What happens during the free consultation call?",
    answer: "During your consultation, you and Navisha will discuss your wedding date, song ideas, group size, and overall vision. Navisha will give you a clear timeline, session estimate, and custom quote with zero pressure to commit on the call."
  }
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF3EC] border-t border-[#C59B27]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <HelpCircle className="w-4 h-4 text-[#C59B27]" />
            <span>Got Questions?</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            Frequently Asked <span className="text-gold-gradient">Questions</span>
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            Everything you need to know about working with Satrang Dance by Navisha.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#C59B27]/25 shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-serif font-bold text-lg text-[#2C221E] hover:text-[#C59B27] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C59B27] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#6B5C54] font-sans leading-relaxed border-t border-[#C59B27]/10 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
