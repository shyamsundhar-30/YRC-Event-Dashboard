import type { Event, Testimonial, GalleryImage, ImpactStat } from '../types';

export const events: Event[] = [
  {
    id: '1',
    title: 'Blood Donation Camp',
    date: 'December 15, 2026',
    time: '9:00 AM – 4:00 PM',
    venue: 'College Main Auditorium',
    category: 'health',
    description:
      'Join us for our annual blood donation drive. Every unit donated can save up to three lives. Free health checkup and refreshments for all donors.',
    image:
      'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=800&q=80',
    status: 'upcoming',
    registrationOpen: true,
  },
  {
    id: '2',
    title: 'Health Awareness Programme',
    date: 'December 22, 2026',
    time: '10:00 AM – 1:00 PM',
    venue: 'College Seminar Hall',
    category: 'health',
    description:
      'An interactive session on preventive healthcare, mental wellness, and nutrition. Expert doctors and counselors will conduct workshops and Q&A sessions.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    status: 'upcoming',
    registrationOpen: true,
  },
  {
    id: '3',
    title: 'Tree Plantation Drive',
    date: 'January 5, 2027',
    time: '7:00 AM – 11:00 AM',
    venue: 'College Campus & Nearby Areas',
    category: 'environment',
    description:
      'Help us green the campus! We will plant 500 saplings around college and neighboring localities. Gardening tools and saplings will be provided.',
    image:
      'https://images.unsplash.com/photo-1542601906897-d10bf5e98da9?auto=format&fit=crop&w=800&q=80',
    status: 'upcoming',
    registrationOpen: true,
  },
  {
    id: '4',
    title: 'Clean Campus Campaign',
    date: 'January 12, 2027',
    time: '8:00 AM – 12:00 PM',
    venue: 'College Campus',
    category: 'environment',
    description:
      'A cleanliness drive to maintain and beautify our college campus. Teams will be assigned different zones. Gloves, bags, and equipment provided.',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    status: 'upcoming',
    registrationOpen: false,
  },
  {
    id: '5',
    title: 'First Aid Training',
    date: 'January 20, 2027',
    time: '2:00 PM – 5:00 PM',
    venue: 'Medical Lab, Block C',
    category: 'training',
    description:
      'Certified first aid training covering CPR, wound management, emergency response, and disaster preparedness. Certificate provided on completion.',
    image:
      'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80',
    status: 'upcoming',
    registrationOpen: true,
  },
  {
    id: '6',
    title: 'Community Service Programme',
    date: 'February 2, 2027',
    time: '9:00 AM – 3:00 PM',
    venue: 'Government School, Pallikaranai',
    category: 'social',
    description:
      'Volunteer at a government school to distribute supplies, conduct workshops, and spend meaningful time with underprivileged children.',
    image:
      'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
    status: 'upcoming',
    registrationOpen: true,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Rajan',
    department: 'B.E. Computer Science',
    year: 'III Year',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    quote:
      'Volunteering with YRC changed my perspective on life. I learned that true happiness comes from giving. The blood donation camp I helped organize impacted over 150 lives—an experience I will cherish forever.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Arjun Krishnamurthy',
    department: 'B.E. Electronics & Communication',
    year: 'IV Year',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote:
      'The first aid training conducted by YRC equipped me with life-saving skills. I actually used CPR techniques during an emergency last year. YRC doesn\'t just organize events—it builds capable, compassionate leaders.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Sowmiya Devi',
    department: 'B.Sc. Nursing',
    year: 'II Year',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    quote:
      'As a nursing student, YRC perfectly complements my professional learning. The community service drives and health awareness programmes give me hands-on experience while making a genuine difference in people\'s lives.',
    rating: 5,
  },
  {
    id: '4',
    name: 'Karthik Sundaram',
    department: 'B.E. Mechanical Engineering',
    year: 'III Year',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    quote:
      'YRC taught me that engineering isn\'t just about machines—it\'s about people. The tree plantation drives and clean campus campaigns showed me how small actions collectively create a massive environmental impact.',
    rating: 4,
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=800&q=80',
    alt: 'Blood Donation Camp',
    category: 'Health',
    caption: 'Annual Blood Donation Drive 2025',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
    alt: 'Student Volunteers',
    category: 'Social',
    caption: 'Community Service at Government School',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1542601906897-d10bf5e98da9?auto=format&fit=crop&w=800&q=80',
    alt: 'Tree Plantation',
    category: 'Environment',
    caption: 'Tree Plantation Drive – 500 Saplings',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    alt: 'Health Awareness',
    category: 'Health',
    caption: 'Health Awareness Workshop',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=800&q=80',
    alt: 'First Aid Training',
    category: 'Training',
    caption: 'First Aid & CPR Certification Training',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    alt: 'Clean Campus',
    category: 'Environment',
    caption: 'Clean Campus Campaign 2025',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    alt: 'Team Collaboration',
    category: 'Social',
    caption: 'YRC Leadership & Team Building Workshop',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80',
    alt: 'Handshake Partnership',
    category: 'Social',
    caption: 'Community Partnership & Outreach',
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80',
    alt: 'Medical Camp',
    category: 'Health',
    caption: 'Free Medical Check-up Camp',
  },
];

export const impactStats: ImpactStat[] = [
  {
    id: '1',
    label: 'Total Volunteers',
    value: 500,
    suffix: '+',
    description: 'Active student volunteers across departments',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    id: '2',
    label: 'Blood Units Collected',
    value: 1200,
    suffix: '+',
    description: 'Units of blood donated, saving thousands of lives',
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    id: '3',
    label: 'Events Conducted',
    value: 25,
    suffix: '+',
    description: 'Successful events organized across categories',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    id: '4',
    label: 'Communities Reached',
    value: 40,
    suffix: '+',
    description: 'Villages and communities positively impacted',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
  },
];

export const categoryFilters = ['All', 'Health', 'Environment', 'Social', 'Training'];

export const departments = [
  'B.E. Computer Science Engineering',
  'B.E. Electronics & Communication Engineering',
  'B.E. Mechanical Engineering',
  'B.E. Civil Engineering',
  'B.E. Electrical & Electronics Engineering',
  'B.Tech. Information Technology',
  'B.Tech. Artificial Intelligence & Data Science',
  'B.Sc. Nursing',
  'B.Sc. Physics',
  'B.Sc. Chemistry',
  'B.Sc. Mathematics',
  'B.A. English',
  'B.Com. Commerce',
  'B.B.A. Business Administration',
  'M.E. / M.Tech. (PG)',
  'Other',
];

export const interestOptions = [
  'Blood Donation Drives',
  'Health Awareness Campaigns',
  'Tree Plantation',
  'Clean Campus / Environment',
  'First Aid & Emergency Response',
  'Community Service',
  'Disaster Relief',
  'Teaching & Tutoring',
  'Event Management',
  'Social Media & Communications',
];
