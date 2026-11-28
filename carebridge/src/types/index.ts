export interface HelpRequest {
  id: string;
  title: string;
  category: Category;
  description: string;
  location: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'completed';
  requesterName: string;
  requesterEmail: string;
  requesterPhone: string;
  createdAt: string;
  volunteerId?: string;
  volunteerName?: string;
}

export type Category =
  | 'Food Assistance'
  | 'Educational Support'
  | 'Medical Assistance'
  | 'Elderly Care'
  | 'Emergency Support'
  | 'Community Development';

export const CATEGORIES: Category[] = [
  'Food Assistance',
  'Educational Support',
  'Medical Assistance',
  'Elderly Care',
  'Emergency Support',
  'Community Development',
];

export interface SuccessStory {
  id: string;
  title: string;
  excerpt: string;
  story: string;
  image: string;
  category: Category;
  personHelped: string;
  volunteerName: string;
  date: string;
}

export interface VolunteerActivity {
  requestId: string;
  title: string;
  category: Category;
  status: 'accepted' | 'completed';
  acceptedAt: string;
  completedAt?: string;
}
