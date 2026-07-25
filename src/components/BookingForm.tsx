'use client';

import React, { useState } from 'react';
import { Calendar, MessageCircle, Mail, Sparkles, MapPin, Heart } from 'lucide-react';
import { CHOREOGRAPHY_PACKAGES } from '../data/choreographyData';

export const BookingForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [packageType, setPackageType] = useState(CHOREOGRAPHY_PACKAGES[0].title);
  const [danceStyles, setDanceStyles] = useState<string[]>(['Bhangra', 'Bollywood Hits']);
  const [notes, setNotes] = useState('');

  const toggleStyle = (style: string) => {
    setDanceStyles((current) =>
      current.includes(style) ? current.filter((s) => s !== style) : [...current, style]
    );
  };

  const getEncodedMessage = () => {
    const text = `Hi Nivisha! 👋
I would love to inquire about wedding choreography for our upcoming celebration!

Couple / Contact Name: ${name || 'N/A'}
Phone: ${phone || 'N/A'}
Email: ${email || 'N/A'}
Wedding / Event Date: ${eventDate || 'TBD'}
City / Venue Location: ${location || 'TBD'}
Experience Interested In: ${packageType}
Dance Preferences: ${danceStyles.join(', ')}
Special Notes: ${notes || 'None'}`;

    return encodeURIComponent(text);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = getEncodedMessage();
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = getEncodedMessage();
    window.location.href = `mailto:nivisha.choreography@gmail.com?subject=Wedding%20Dance%20Choreography%20Inquiry&body=${encoded}`;
  };

  return (
    <section id="book" className="py-16 md:py-24 relative overflow-hidden bg-[#FAF3EC] border-t border-[#C59B27]/25">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF2F4] border border-[#9F1239]/20 text-[#831843] text-xs font-semibold">
            <Calendar className="w-4 h-4 text-[#C59B27]" />
            <span>Check Wedding Date Availability</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#2C221E] tracking-tight">
            Reserve Your <span className="text-burgundy-gradient">Wedding Date</span>
          </h2>

          <p className="text-[#6B5C54] text-sm sm:text-base font-sans">
            Tell Nivisha about your upcoming celebration, song ideas, and group details to receive your personalized choreography proposal.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-[#C59B27]/30 shadow-2xl space-y-6">
          <form className="space-y-6">
            
            {/* Name & Phone */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                  Couple / Contact Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Navisha Patel"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] placeholder-gray-400 focus:outline-none focus:border-[#C59B27] text-sm font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 000-0000"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] placeholder-gray-400 focus:outline-none focus:border-[#C59B27] text-sm font-sans"
                />
              </div>
            </div>

            {/* Email, Date & Location */}
            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="navisha@example.com"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] placeholder-gray-400 focus:outline-none focus:border-[#C59B27] text-sm font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                  Wedding / Event Date
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] focus:outline-none focus:border-[#C59B27] text-sm font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                  City / Venue Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. San Jose, CA"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] placeholder-gray-400 focus:outline-none focus:border-[#C59B27] text-sm font-sans"
                />
              </div>
            </div>

            {/* Package Selector */}
            <div>
              <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                Experience Interested In
              </label>
              <select
                id="packageSelect"
                value={packageType}
                onChange={(e) => setPackageType(e.target.value)}
                className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] focus:outline-none focus:border-[#C59B27] text-sm font-sans"
              >
                {CHOREOGRAPHY_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.title} className="bg-white text-[#2C221E]">
                    {pkg.title} ({pkg.idealFor})
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Dance Styles */}
            <div>
              <label className="block text-xs font-bold text-[#2C221E] mb-2 uppercase tracking-wider font-serif">
                Dance Styles & Music Preferences
              </label>
              <div className="flex flex-wrap gap-2">
                {['Bhangra', 'Bollywood Hits', 'Garba / Raas', 'Romantic Couple Medley', 'Semi-Classical Fusion', 'Hip-Hop Fusion'].map((style) => {
                  const selected = danceStyles.includes(style);
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => toggleStyle(style)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                        selected
                          ? 'btn-wedding-gold text-white border-transparent shadow-xs'
                          : 'bg-[#FAF6F0] border-[#C59B27]/25 text-[#6B5C54] hover:text-[#2C221E]'
                      }`}
                    >
                      {selected && '✓ '}
                      {style}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-[#2C221E] mb-1.5 uppercase tracking-wider font-serif">
                Tell Nivisha About Your Wedding Vision
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your song choices, group size, or any special requests..."
                className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF6F0] border border-[#C59B27]/25 text-[#2C221E] placeholder-gray-400 focus:outline-none focus:border-[#C59B27] text-sm font-sans resize-none"
              />
            </div>

            {/* Direct Mobile Contact Action Buttons */}
            <div className="pt-4 grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="w-full py-4 rounded-full btn-wedding-gold text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2.5 hover:scale-[1.01]"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Inquire Date via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleEmailSubmit}
                className="w-full py-4 rounded-full btn-wedding-outline font-bold text-sm flex items-center justify-center gap-2.5"
              >
                <Mail className="w-5 h-5 text-[#831843]" />
                <span>Send Wedding Email Inquiry</span>
              </button>
            </div>

            <p className="text-[11px] text-center text-[#6B5C54] pt-2 font-sans">
              ✨ Direct inquiry pre-fills your request instantly on mobile with no hidden fees or automated sales calls.
            </p>

          </form>
        </div>

      </div>
    </section>
  );
};
