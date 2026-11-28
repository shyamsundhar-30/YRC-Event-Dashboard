import type { HelpRequest, SuccessStory } from '../types';

export const sampleRequests: HelpRequest[] = [
  {
    id: 'req-001',
    title: 'Weekly groceries needed for elderly couple',
    category: 'Food Assistance',
    description: 'An elderly couple in Lakeview needs help with weekly grocery shopping and delivery. They are unable to drive and have limited mobility.',
    location: 'Lakeview, Downtown',
    urgency: 'medium',
    status: 'open',
    requesterName: 'Margaret Wilson',
    requesterEmail: 'margaret.w@email.com',
    requesterPhone: '555-0101',
    createdAt: '2026-11-25T10:00:00Z',
  },
  {
    id: 'req-002',
    title: 'Math tutoring for 8th grader',
    category: 'Educational Support',
    description: 'Looking for a volunteer tutor to help my daughter with algebra and geometry. She needs 2 sessions per week for the upcoming exam.',
    location: 'Riverside, East Side',
    urgency: 'medium',
    status: 'open',
    requesterName: 'David Chen',
    requesterEmail: 'david.c@email.com',
    requesterPhone: '555-0102',
    createdAt: '2026-11-24T14:30:00Z',
  },
  {
    id: 'req-003',
    title: 'Transport to medical appointments',
    category: 'Medical Assistance',
    description: 'Need regular transport to weekly physiotherapy sessions at City Hospital. Patient uses a wheelchair and requires accessible vehicle.',
    location: 'City Hospital Area',
    urgency: 'high',
    status: 'in-progress',
    requesterName: 'Sarah Johnson',
    requesterEmail: 'sarah.j@email.com',
    requesterPhone: '555-0103',
    createdAt: '2026-11-20T09:15:00Z',
    volunteerId: 'vol-001',
    volunteerName: 'James Rodriguez',
  },
  {
    id: 'req-004',
    title: 'Companionship visits for senior citizen',
    category: 'Elderly Care',
    description: 'Mr. Thompson lives alone and would appreciate regular visits for conversation and light activities. He enjoys chess and reading.',
    location: 'Oakwood Residences',
    urgency: 'low',
    status: 'open',
    requesterName: 'Robert Thompson',
    requesterEmail: 'robert.t@email.com',
    requesterPhone: '555-0104',
    createdAt: '2026-11-22T11:00:00Z',
  },
  {
    id: 'req-005',
    title: 'Emergency shelter supplies needed',
    category: 'Emergency Support',
    description: 'Family displaced after apartment fire. Urgently need blankets, clothing (2 adults, 3 children), and hygiene supplies.',
    location: 'Shelter on 5th Avenue',
    urgency: 'critical',
    status: 'in-progress',
    requesterName: 'Community Shelter Team',
    requesterEmail: 'shelter@community.org',
    requesterPhone: '555-0105',
    createdAt: '2026-11-27T08:00:00Z',
    volunteerId: 'vol-002',
    volunteerName: 'Priya Patel',
  },
  {
    id: 'req-006',
    title: 'Neighborhood park cleanup volunteers',
    category: 'Community Development',
    description: 'Organizing a cleanup drive at Greenfield Park this weekend. Need 15-20 volunteers for a 4-hour session. Tools and refreshments provided.',
    location: 'Greenfield Park',
    urgency: 'low',
    status: 'open',
    requesterName: 'Greenfield Community Board',
    requesterEmail: 'board@greenfield.org',
    requesterPhone: '555-0106',
    createdAt: '2026-11-26T16:00:00Z',
  },
  {
    id: 'req-007',
    title: 'Meal preparation for post-surgery patient',
    category: 'Food Assistance',
    description: 'Patient recovering from knee surgery needs prepared meals delivered for 2 weeks. Dietary restrictions: low sodium, high protein.',
    location: 'Maplewood, Unit 4B',
    urgency: 'high',
    status: 'open',
    requesterName: 'Lisa Martinez',
    requesterEmail: 'lisa.m@email.com',
    requesterPhone: '555-0107',
    createdAt: '2026-11-27T12:00:00Z',
  },
  {
    id: 'req-008',
    title: 'After-school reading program helpers',
    category: 'Educational Support',
    description: 'Local library needs volunteer readers for the children\'s after-school program. Mondays and Wednesdays 3-5 PM.',
    location: 'Central Public Library',
    urgency: 'low',
    status: 'completed',
    requesterName: 'Central Library Staff',
    requesterEmail: 'programs@library.org',
    requesterPhone: '555-0108',
    createdAt: '2026-11-15T10:00:00Z',
    volunteerId: 'vol-003',
    volunteerName: 'Emily Watson',
  },
];

export const sampleStories: SuccessStory[] = [
  {
    id: 'story-001',
    title: 'A Warm Meal Changed Everything',
    excerpt: 'When the Torres family lost their income, CareBridge volunteers stepped in with daily meals and grocery support.',
    story: 'The Torres family faced an unexpected job loss right before winter. Within 24 hours of posting their request on CareBridge, three volunteers coordinated a meal delivery schedule. Over six weeks, the community provided over 120 meals while the family got back on their feet.',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
    category: 'Food Assistance',
    personHelped: 'Torres Family',
    volunteerName: 'Community Kitchen Volunteers',
    date: '2026-10-15',
  },
  {
    id: 'story-002',
    title: 'From Struggling to Straight A\'s',
    excerpt: 'A dedicated volunteer tutor helped 12-year-old Arun overcome his fear of math and achieve academic excellence.',
    story: 'Arun was falling behind in school and losing confidence. Through CareBridge, his mother found Meena, an engineering student who volunteered as a tutor. After three months of patient, twice-weekly sessions, Arun went from failing grades to top of his class.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    category: 'Educational Support',
    personHelped: 'Arun Krishnan',
    volunteerName: 'Meena Sharma',
    date: '2026-09-20',
  },
  {
    id: 'story-003',
    title: 'Never Alone: A Story of Companionship',
    excerpt: 'After losing his wife, 82-year-old Mr. Park found friendship and purpose through volunteer visits.',
    story: 'Mr. Park had not spoken to anyone in weeks after his wife passed. A CareBridge volunteer named Jessica began visiting twice a week. They played board games, shared stories, and Jessica helped him reconnect with community activities. Today, Mr. Park volunteers himself, mentoring other seniors.',
    image: 'https://images.unsplash.com/photo-1516733968668-dbdce39c0571?auto=format&fit=crop&w=800&q=80',
    category: 'Elderly Care',
    personHelped: 'Mr. Sung Park',
    volunteerName: 'Jessica Nguyen',
    date: '2026-08-10',
  },
  {
    id: 'story-004',
    title: 'Emergency Response: 48 Hours That Mattered',
    excerpt: 'When floods hit Riverside, CareBridge mobilized 50 volunteers in under two days to provide relief.',
    story: 'The Riverside flooding displaced dozens of families. CareBridge\'s emergency network activated immediately—volunteers delivered supplies, set up temporary shelters, and provided medical first aid. The coordinated response helped 85 people find safe accommodation within 48 hours.',
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80',
    category: 'Emergency Support',
    personHelped: 'Riverside Community',
    volunteerName: '50+ Volunteers',
    date: '2026-07-05',
  },
  {
    id: 'story-005',
    title: 'Building a Playground, Building a Community',
    excerpt: 'Volunteers came together to build a playground in a neighborhood that had none, transforming the area.',
    story: 'The Elm Street neighborhood had no safe play area for children. Through CareBridge, residents organized weekend build sessions. Over six weekends, 40 volunteers constructed a beautiful playground. The project sparked more community initiatives and brought neighbors together.',
    image: 'https://images.unsplash.com/photo-1560252811-ec025906d1c1?auto=format&fit=crop&w=800&q=80',
    category: 'Community Development',
    personHelped: 'Elm Street Neighborhood',
    volunteerName: 'Community Builders Team',
    date: '2026-06-18',
  },
  {
    id: 'story-006',
    title: 'A Ride to Recovery',
    excerpt: 'Regular transport volunteers ensured Mrs. Adams never missed a single chemotherapy session.',
    story: 'Mrs. Adams had no family nearby and couldn\'t afford regular transport to her cancer treatments. CareBridge matched her with a team of three volunteer drivers who rotated schedules. Over six months, they provided over 50 rides, ensuring she completed her full treatment course.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    category: 'Medical Assistance',
    personHelped: 'Mrs. Helen Adams',
    volunteerName: 'Transport Volunteer Team',
    date: '2026-05-22',
  },
];

export function loadRequests(): HelpRequest[] {
  const stored = localStorage.getItem('carebridge_requests');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('carebridge_requests', JSON.stringify(sampleRequests));
  return sampleRequests;
}

export function saveRequests(requests: HelpRequest[]): void {
  localStorage.setItem('carebridge_requests', JSON.stringify(requests));
}

export function loadVolunteerActivities(): import('../types').VolunteerActivity[] {
  const stored = localStorage.getItem('carebridge_vol_activities');
  if (stored) return JSON.parse(stored);
  return [];
}

export function saveVolunteerActivities(activities: import('../types').VolunteerActivity[]): void {
  localStorage.setItem('carebridge_vol_activities', JSON.stringify(activities));
}
