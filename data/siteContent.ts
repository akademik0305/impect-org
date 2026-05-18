/**
 * Events and shared utilities.
 * Projects & publications live in ./content.ts — edit that file to add entries.
 */
export {
  fakeImg,
  publications,
  projects,
  getPublicationBySlug,
  getProjectBySlug,
  type Publication,
  type Project,
} from './content'

import { fakeImg } from './content'

export type EventItem = {
  id: number
  slug: string
  title: string
  description: string
  body: string[]
  date: string
  time: string
  location: string
  type: string
  category: string
  speakers: string[]
  agenda: { time: string; title: string }[]
  registrationUrl: string
  image: string
  featured: boolean
  capacity: number
  registered: number
}

export const events: EventItem[] = [
  {
    id: 1,
    slug: 'economic-forum-2025',
    title: 'Economic Forum 2025',
    description:
      'Discussion of Uzbekistan’s current economy, strategies, and investment opportunities.',
    body: [
      'The forum includes a plenary, sector sessions, and a networking area.',
      'Materials and recordings will be shared on the website afterwards.',
    ],
    date: '2026-06-15',
    time: '09:00',
    location: 'Tashkent, Intercontinental Hotel',
    type: 'Conference',
    category: 'Economy',
    speakers: ['Dr. Aziz Karimov', 'Dilnoza Rahimova', 'Guest experts'],
    agenda: [
      { time: '09:00', title: 'Registration and opening' },
      { time: '10:30', title: 'Plenary session' },
      { time: '14:00', title: 'Sector panel' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-forum', 900, 560),
    featured: true,
    capacity: 200,
    registered: 156,
  },
  {
    id: 2,
    slug: 'digital-transformation-seminar',
    title: 'Digital transformation seminar',
    description:
      'A practical seminar on digitizing public services and using AI.',
    body: [
      'Workshop format with sample integrations and security checklists.',
    ],
    date: '2026-06-22',
    time: '14:00',
    location: 'Online (Zoom)',
    type: 'Seminar',
    category: 'Technology',
    speakers: ['Bobur Alimov'],
    agenda: [
      { time: '14:00', title: 'Introduction and objectives' },
      { time: '15:00', title: 'Practical session' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-digsem', 900, 560),
    featured: true,
    capacity: 500,
    registered: 342,
  },
  {
    id: 3,
    slug: 'young-researchers-meeting',
    title: 'Young researchers meeting',
    description:
      'Funding research projects and international collaboration opportunities.',
    body: [
      'Short talks and a mentoring session for early-career researchers.',
    ],
    date: '2026-07-08',
    time: '10:00',
    location: 'Samarkand, university campus',
    type: 'Meeting',
    category: 'Education',
    speakers: ['Dr. Malika Tashmatova'],
    agenda: [
      { time: '10:00', title: 'Opening' },
      { time: '11:30', title: 'Mentoring' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-young', 900, 560),
    featured: false,
    capacity: 100,
    registered: 78,
  },
  {
    id: 4,
    slug: 'sustainable-development-conference',
    title: 'Sustainable development conference',
    description: 'SDGs, environmental challenges, and international experience.',
    body: [
      'Plenary and thematic sessions plus a poster session are planned.',
    ],
    date: '2026-08-10',
    time: '09:30',
    location: 'Bukhara, Ark conference hall',
    type: 'Conference',
    category: 'Environment',
    speakers: ['Dr. Jamshid Bekmurodov'],
    agenda: [
      { time: '09:30', title: 'Plenary' },
      { time: '13:00', title: 'Posters' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-sust', 900, 560),
    featured: false,
    capacity: 300,
    registered: 145,
  },
  {
    id: 5,
    slug: 'healthcare-innovation-workshop',
    title: 'Healthcare innovation',
    description: 'Telemedicine and medical technology workshop.',
    body: [
      'Hands-on exercises and tool demonstrations.',
    ],
    date: '2026-09-05',
    time: '11:00',
    location: 'Tashkent, medical innovation centre',
    type: 'Workshop',
    category: 'Health',
    speakers: ['Dr. Kamola Umarova'],
    agenda: [
      { time: '11:00', title: 'Introduction' },
      { time: '12:30', title: 'Practical session' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-healthw', 900, 560),
    featured: false,
    capacity: 50,
    registered: 32,
  },
  {
    id: 6,
    slug: 'agricultural-tech-summit',
    title: 'Agricultural technology summit',
    description: 'Smart agriculture and food security.',
    body: [
      'Exhibitors and a showcase of technology solutions.',
    ],
    date: '2026-09-18',
    time: '08:00',
    location: 'Fergana, agricultural centre',
    type: 'Summit',
    category: 'Agriculture',
    speakers: ['Dr. Nodirbek Yusupov'],
    agenda: [
      { time: '08:00', title: 'Opening' },
      { time: '10:00', title: 'Technology session' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-agri', 900, 560),
    featured: false,
    capacity: 150,
    registered: 89,
  },
  {
    id: 7,
    slug: 'education-reform-panel',
    title: 'Education reform panel',
    description: 'Expert panel on modernizing the education system.',
    body: [
      'Q&A and online live stream.',
    ],
    date: '2026-04-12',
    time: '15:00',
    location: 'Online (Microsoft Teams)',
    type: 'Panel discussion',
    category: 'Education',
    speakers: ['Dr. Sanobar Akhmedova'],
    agenda: [
      { time: '15:00', title: 'Panel' },
      { time: '16:30', title: 'Q&A' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-edu', 900, 560),
    featured: false,
    capacity: 200,
    registered: 167,
  },
  {
    id: 8,
    slug: 'social-policy-roundtable',
    title: 'Social policy roundtable',
    description: 'Social protection and poverty reduction.',
    body: [
      'Limited-participant roundtable format.',
    ],
    date: '2026-04-28',
    time: '10:30',
    location: 'Tashkent, social policy centre',
    type: 'Roundtable',
    category: 'Social policy',
    speakers: ['Dr. Lola Karimova'],
    agenda: [
      { time: '10:30', title: 'Roundtable' },
    ],
    registrationUrl: '#',
    image: fakeImg('evt-social', 900, 560),
    featured: false,
    capacity: 80,
    registered: 54,
  },
]

export function getEventBySlug(slug: string) {
  return events.find((e) => e.slug === slug)
}
