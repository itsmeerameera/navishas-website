'use client';

import React, { useState } from 'react';
import { Calendar, X, MessageCircle, Mail, Clock, CheckCircle2, Sparkles, ExternalLink } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [calendlyUrl, setCalendlyUrl] = useState('');
  const [activeTab, setActiveTab] = useState<'calendar' | 'instant'>('instant');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2C221E]/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative max-w-2xl w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#C59B27]/40 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-[#2C221E] hover:bg-[#FAF6F0]"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2 max-w-md mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Calendar className="w-4 h-4 text-[#C59B27]" />
            <span>30-Minute Free Consultation</span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C221E]">
            Book a Consultation <span className="text-burgundy-gradient">with Navisha</span>
          </h3>

          <p className="text-xs sm:text-sm text-[#6B5C54] font-sans">
            Pick a time that fits your schedule or send a quick inquiry directly to Navisha!
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex rounded-2xl bg-[#FAF6F0] p-1 border border-[#C59B27]/20 font-serif text-sm">
          <button
            onClick={() => setActiveTab('instant')}
            className={`flex-1 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'instant'
                ? 'bg-white text-[#831843] shadow-xs'
                : 'text-[#6B5C54] hover:text-[#2C221E]'
            }`}
          >
            💬 Instant WhatsApp / Email
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={`flex-1 py-2.5 rounded-xl font-bold transition-all ${
              activeTab === 'calendar'
                ? 'bg-white text-[#831843] shadow-xs'
                : 'text-[#6B5C54] hover:text-[#2C221E]'
            }`}
          >
            📅 Live Google Calendar Sync
          </button>
        </div>

        {/* Tab 1: Instant WhatsApp & Email */}
        {activeTab === 'instant' && (
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#FAF3EC] border border-[#C59B27]/20 text-xs text-[#6B5C54] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#2C221E] font-serif text-sm">
                <Clock className="w-4 h-4 text-[#C59B27]" />
                <span>What happens during your call?</span>
              </div>
              <ul className="space-y-1.5 pl-5 list-disc">
                <li>Discuss your preferred song choices & dance styles (Bhangra, Bollywood, Garba, First Dance)</li>
                <li>Review group size, rehearsal locations, and out-of-town video breakdown needs</li>
                <li>Receive a custom timeline & pricing quote with zero pressure</li>
              </ul>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <a
                href="https://wa.me/?text=Hi%20Navisha!%20I'd%20love%20to%20schedule%20a%2030-minute%20free%20wedding%20dance%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 rounded-full btn-wedding-gold text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="mailto:navisha.choreography@gmail.com?subject=30-Minute%20Wedding%20Consultation%20Request"
                className="py-3.5 rounded-full btn-wedding-outline font-bold text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#831843]" />
                <span>Email Navisha Directly</span>
              </a>
            </div>
          </div>
        )}

        {/* Tab 2: Live Calendar Sync Setup & Integration */}
        {activeTab === 'calendar' && (
          <div className="space-y-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#FCF2F4] border border-[#9F1239]/20 text-xs text-[#831843] space-y-2 font-sans">
              <div className="flex items-center gap-2 font-bold font-serif text-sm text-[#2C221E]">
                <Sparkles className="w-4 h-4 text-[#C59B27]" />
                <span>How Live Calendar Sync Works for Navisha:</span>
              </div>
              <p>
                Connect your free **Calendly**, **Cal.com**, or **Google Calendar** link! Couples can click to see your live availability in real-time, preventing double booking and sending automatic calendar invites.
              </p>
            </div>

            {/* Input to set Calendly URL if available */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#2C221E] uppercase tracking-wider font-serif">
                Calendly / Cal.com Booking URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={calendlyUrl}
                  onChange={(e) => setCalendlyUrl(e.target.value)}
                  placeholder="e.g. https://calendly.com/navisha-satrangdance/30min"
                  className="flex-1 px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] text-xs focus:outline-none focus:border-[#C59B27]"
                />
                {calendlyUrl && (
                  <a
                    href={calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl btn-wedding-gold text-white font-bold text-xs flex items-center gap-1 shadow-md"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <p className="text-[11px] text-[#6B5C54]">
                💡 Simply set your Calendly URL above, or paste it in your `.env.local` file as `NEXT_PUBLIC_CALENDLY_URL`!
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
