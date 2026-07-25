'use client';

import React, { useState } from 'react';
import { Calendar, MessageCircle, Mail, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { CHOREOGRAPHY_PACKAGES } from '../data/choreographyData';

export const BookingForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [packageType, setPackageType] = useState(CHOREOGRAPHY_PACKAGES[0].title);
  const [danceStyles, setDanceStyles] = useState<string[]>(['Bhangra', 'Bollywood']);
  const [notes, setNotes] = useState('');

  const toggleStyle = (style: string) => {
    setDanceStyles((current) =>
      current.includes(style) ? current.filter((s) => s !== style) : [...current, style]
    );
  };

  const getEncodedMessage = () => {
    const text = `Hi Nivisha! 👋
I would love to book a wedding choreography consultation!

Name: ${name || 'N/A'}
Phone: ${phone || 'N/A'}
Email: ${email || 'N/A'}
Target Event Date: ${eventDate || 'TBD'}
Package: ${packageType}
Dance Styles: ${danceStyles.join(', ')}
Notes: ${notes || 'None'}`;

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
    window.location.href = `mailto:nivisha.choreography@gmail.com?subject=Wedding%20Choreography%20Consultation%20Request&body=${encoded}`;
  };

  return (
    <section id="book" className="py-16 md:py-24 relative overflow-hidden bg-purple-950/60 border-t border-amber-500/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Calendar className="w-4 h-4 text-amber-400" />
            <span>Book Your Free Consultation</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Let’s Make Your Wedding Dance <span className="text-gradient-vibrant">Unforgettable</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base">
            Tell Nivisha about your upcoming event, preferred dance styles, and song ideas to receive your custom quote!
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl glass-card p-6 sm:p-10 border border-amber-400/40 shadow-2xl space-y-6">
          <form className="space-y-6">
            
            {/* Name & Phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wide">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Navisha Patel"
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wide">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm"
                />
              </div>
            </div>

            {/* Email & Date */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="navisha@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wide">
                  Approximate Wedding / Event Date
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-white/15 text-white focus:outline-none focus:border-amber-400 text-sm"
                />
              </div>
            </div>

            {/* Package Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wide">
                Preferred Choreography Package
              </label>
              <select
                id="packageSelect"
                value={packageType}
                onChange={(e) => setPackageType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-white/15 text-white focus:outline-none focus:border-amber-400 text-sm"
              >
                {CHOREOGRAPHY_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.title} className="bg-purple-950 text-white">
                    {pkg.title} ({pkg.idealFor})
                  </option>
                ))}
              </select>
            </div>

            {/* Preferred Dance Styles */}
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-2 uppercase tracking-wide">
                Dance Styles & Medley Preferences
              </label>
              <div className="flex flex-wrap gap-2">
                {['Bhangra', 'Bollywood Hits', 'Garba / Raas', 'Romantic Couple Medley', 'Semi-Classical Fusion', 'Hip-Hop Fusion'].map((style) => {
                  const selected = danceStyles.includes(style);
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => toggleStyle(style)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                        selected
                          ? 'bg-gradient-gold-btn text-white border-amber-400 shadow-md'
                          : 'bg-white/5 border-white/15 text-gray-300 hover:text-white'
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
              <label className="block text-xs font-bold text-gray-300 mb-1.5 uppercase tracking-wide">
                Special Requests or Questions for Nivisha
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell Nivisha about your group size, song ideas, or any questions..."
                className="w-full px-4 py-3 rounded-xl bg-purple-950/60 border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 text-sm resize-none"
              />
            </div>

            {/* Direct Mobile Contact Action Buttons */}
            <div className="pt-4 grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="w-full py-4 rounded-xl bg-gradient-gold-btn text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Send Request via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleEmailSubmit}
                className="w-full py-4 rounded-xl glass-panel text-gray-200 hover:text-white font-bold text-sm border border-amber-500/40 flex items-center justify-center gap-2 hover:border-amber-400 transition-colors"
              >
                <Mail className="w-5 h-5 text-amber-400" />
                <span>Send Request via Email</span>
              </button>
            </div>

            <p className="text-[11px] text-center text-gray-400 pt-2">
              🔒 Direct mobile submission pre-fills your request instantly without spam or delays.
            </p>

          </form>
        </div>

      </div>
    </section>
  );
};
