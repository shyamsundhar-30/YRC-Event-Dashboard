export interface Event {
  id: string;
  title: string;
  date: string;
  time?: string;
  venue: string;
  category: 'health' | 'environment' | 'social' | 'training';
  description: string;
  image: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  registrationOpen: boolean;
}

export interface Volunteer {
  id: string;
  fullName: string;
  registerNumber: string;
  department: string;
  year: string;
  email: string;
  phone: string;
  interests: string[];
  motivation: string;
  registeredAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  department: string;
  year: string;
  image: string;
  quote: string;
  rating: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  caption: string;
}

export interface ImpactStat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
  color: string;
  bgColor: string;
}
