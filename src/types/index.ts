export interface ServicePackage {
  id: string;
  title: string;
  tagline: string;
  badge?: string;
  priceEstimate: string;
  idealFor: string;
  features: string[];
  duration: string;
  recommendedSongs: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  event: string;
  yearFirstBooked: number;
  timesBooked: number;
  quote: string;
  highlight: string;
  location: string;
}

export interface VideoReel {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  description: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  packageType: string;
  danceStyles: string[];
  notes: string;
}
