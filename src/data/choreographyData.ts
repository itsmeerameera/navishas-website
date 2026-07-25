import { ServicePackage, Testimonial, VideoReel } from '../types';

export const CHOREOGRAPHY_PACKAGES: ServicePackage[] = [
  {
    id: 'couple-first-dance',
    title: 'Couple’s First Dance',
    tagline: 'Intimate, effortless, and tailored to your unique love story.',
    priceEstimate: 'Custom Quote Available',
    idealFor: 'Bride & Groom / Partner First Dance',
    duration: '3–4 Sessions (60 mins each)',
    recommendedSongs: '1–2 Medley / Full Track',
    features: [
      'Personalized move difficulty matching your comfort level',
      'Custom song editing & smooth music transitions',
      'Step-by-step video practice guides provided after each session',
      'Final dress rehearsal & entrance/exit positioning guidance'
    ],
    popular: true
  },
  {
    id: 'sangeet-family-friends',
    title: 'Sangeet Family & Friends Group',
    tagline: 'High-energy, joyous routines that bring everyone together.',
    priceEstimate: 'Custom Group Pricing',
    idealFor: 'Parents, Siblings, Cousins & Bridal Squad',
    duration: '4–6 Sessions (Flexible Scheduling)',
    recommendedSongs: '3–5 High-Energy Medley Tracks',
    badge: 'Most Popular',
    features: [
      'Inclusive choreography designed for all age groups & dance levels',
      'Bhangra, Bollywood, Garba/Raas & Modern fusion styles',
      'Fun, zero-stress rehearsals that double as pre-wedding bonding',
      'Video breakdowns for out-of-town family members to practice remotely'
    ],
    popular: true
  },
  {
    id: 'full-wedding-extravaganza',
    title: 'Full Wedding Celebration Suite',
    tagline: 'Complete end-to-end choreography for your entire wedding weekend.',
    priceEstimate: 'VIP Complete Package',
    idealFor: 'Couple + Parents + Bridal Squad + Extended Family',
    duration: '8–12 Dedicated Sessions',
    recommendedSongs: 'Full Event Music Scripting & Multi-Song Medleys',
    features: [
      'Comprehensive choreography for First Dance, Parents Dance, Squad & Finale',
      'Complete music curation, audio mixing & song medley design',
      'On-site Sangeet day coordination & stage entrance directing',
      'Unlimited virtual touchpoints & group practice video review'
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
    quote: 'Nivisha choreographed my wedding back in 2013. When my brother announced his wedding 13 years later, there was zero question about who we were calling! Nivisha feels like part of our family now.',
    highlight: '13-Year Repeat Client (2013 & 2026 Bride)',
    location: 'Bay Area, CA'
  },
  {
    id: 'repeat-client-4x',
    clientName: 'Ananya S.',
    event: 'Family Celebrations & Sangeet',
    yearFirstBooked: 2021,
    timesBooked: 4,
    quote: 'This is my 4th time booking Nivisha since 2021! Wedding planning is so stressful, but working with Nivisha is honestly the most fun and least stressful part of the entire process.',
    highlight: '4-Time Repeat Client (Booked 4 Years in a Row)',
    location: 'San Jose, CA'
  },
  {
    id: 'couple-review-1',
    clientName: 'Rohan & Simran',
    event: 'First Dance & Squad Performance',
    yearFirstBooked: 2024,
    timesBooked: 1,
    quote: 'Neither of us were natural dancers, but Nivisha made us feel completely confident. Our guests were cheering so loudly during our first dance—it was unforgettable!',
    highlight: 'Fun, Stress-Free & Beautifully Customized',
    location: 'San Francisco, CA'
  }
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'bhangra-sangeet-energy',
    title: 'High-Energy Sangeet Bhangra Routine',
    category: 'Family & Friends Group',
    duration: '2:15',
    thumbnailUrl: '/images/hero.jpg',
    description: 'Vibrant, inclusive choreography blending traditional Bhangra with modern upbeat Bollywood.'
  },
  {
    id: 'romantic-first-dance',
    title: 'Romantic Couple First Dance',
    category: 'Couple Choreography',
    duration: '1:45',
    thumbnailUrl: '/images/story.jpg',
    description: 'Graceful, personalized choreography crafted to match the couple’s unique comfort and story.'
  }
];
