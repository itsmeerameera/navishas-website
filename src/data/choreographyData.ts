import { ServicePackage, Testimonial, VideoReel } from '../types';

export const CHOREOGRAPHY_PACKAGES: ServicePackage[] = [
  {
    id: 'couple-first-dance',
    title: 'The First Dance Experience',
    tagline: 'Graceful, romantic, and effortlessly tailored to your love story.',
    priceEstimate: 'Custom Consultation',
    idealFor: 'Bride & Groom / Partner First Dance',
    duration: '3–4 Private Sessions',
    recommendedSongs: '1–2 Carefully Edited Songs',
    features: [
      'Custom movement creation matching your dress, footwear & stage size',
      'Professional audio mixing & seamless song transitions',
      'Private video practice guides to rehearse comfortably at home',
      'Final dress rehearsal with entrance, dips, spins & exit positioning'
    ],
    popular: true
  },
  {
    id: 'sangeet-family-friends',
    title: 'The Sangeet & Family Celebration',
    tagline: 'High-energy, joyous routines that bring your favorite people together.',
    priceEstimate: 'Bespoke Family Group Pricing',
    idealFor: 'Parents, Siblings, Cousins & Bridal Squad',
    duration: '4–6 Private & Group Sessions',
    recommendedSongs: '3–5 High-Energy Medley Tracks',
    badge: 'Most Loved',
    features: [
      'Inclusive choreography crafted for all ages and dancing backgrounds',
      'Bhangra, Bollywood, Garba/Raas & modern fusion styles',
      'Fun, laughter-filled rehearsals that double as pre-wedding bonding',
      'Remote video breakdowns for out-of-town family members to practice'
    ],
    popular: true
  },
  {
    id: 'full-wedding-extravaganza',
    title: 'The Complete Wedding Experience',
    tagline: 'End-to-end choreography and directing for your entire wedding weekend.',
    priceEstimate: 'VIP Complete Experience',
    idealFor: 'Couple + Parents + Squad + Extended Family',
    duration: 'Dedicated Unlimited Season Support',
    recommendedSongs: 'Full Sangeet Music Scripting & Multi-Group Medleys',
    features: [
      'Comprehensive choreography for First Dance, Parents Dance, Squad & Finale',
      'Complete music curation, audio editing & medley scripting',
      'On-site Sangeet day coordination & stage entrance directing',
      'Unlimited video feedback & personalized instruction touches'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'repeat-client-13yr',
    clientName: 'Priya & Family',
    event: 'Sangeet & Brother’s Wedding',
    yearFirstBooked: 2013,
    timesBooked: 2,
    quote: 'Nivisha choreographed my wedding in 2013. When my brother got married 13 years later, there was zero question about who we were calling! Nivisha feels like part of our family now.',
    highlight: '13-Year Return Family (2013 & 2026 Bride)',
    location: 'Bay Area, CA'
  },
  {
    id: 'repeat-client-4x',
    clientName: 'Ananya S.',
    event: 'Family Celebrations & Sangeet',
    yearFirstBooked: 2021,
    timesBooked: 4,
    quote: 'This is my 4th time working with Nivisha since 2021! Wedding planning can be so overwhelming, but our rehearsals with Nivisha were honestly the highlight of our entire wedding journey.',
    highlight: '4-Time Family Bride',
    location: 'San Jose, CA'
  },
  {
    id: 'couple-review-1',
    clientName: 'Rohan & Simran',
    event: 'First Dance & Squad Performance',
    yearFirstBooked: 2024,
    timesBooked: 1,
    quote: 'Neither of us were natural dancers, but Nivisha made us feel completely confident and radiant. Our guests cheered so loudly during our first dance—it was pure magic.',
    highlight: 'Warm, Effortless & Truly Special',
    location: 'San Francisco, CA'
  }
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'bhangra-sangeet-energy',
    title: 'High-Energy Sangeet Family Celebration',
    category: 'Sangeet & Family Routines',
    duration: '2:15',
    thumbnailUrl: '/images/hero.jpg',
    description: 'Joyous, inclusive choreography blending festive Bhangra with romantic Bollywood.'
  },
  {
    id: 'romantic-first-dance',
    title: 'Candlelit Couple First Dance',
    category: 'First Dance Experience',
    duration: '1:45',
    thumbnailUrl: '/images/story.jpg',
    description: 'Graceful, personalized choreography crafted to match the couple’s dress and comfort.'
  }
];
