export type TeamMember = {
  id: number
  slug: string
  name: string
  role: string
  bio: string
  expertise: string[]
  education: string
  email: string
  phone: string
  image: string
  imagePosition: string
  linkedin: string
  twitter: string
  order: number
  published: boolean
}

export const staticTeamMembers: TeamMember[] = [
  {
    id: 1,
    slug: 'zafar-saydaliev',
    name: 'Zafar Saydaliev',
    role: 'Director',
    bio: 'Over 15 years of experience managing large-scale European educational projects. Expert in designing capacity-building programs and coordinating Horizon Europe, Interreg, and Erasmus+ consortia.',
    expertise: ['EU Grant Management', 'Capacity Building', 'VET Innovation'],
    education: 'Erfurt University, Master of Public Policy',
    email: 'head@impect.org',
    phone: '+49 159 06433096',
    image: '/team/zafar-saydaliev.png',
    imagePosition: 'object-[center_12%]',
    linkedin: '',
    twitter: '',
    order: 1,
    published: true,
  },
  {
    id: 2,
    slug: 'nargiza-khudaynazarova',
    name: 'Nargiza Khudaynazarova',
    role: 'Head of Social Development',
    bio: 'Over 15 years of expertise in international development (World Bank, UNICEF). Specialist in social accountability, gender equality, and empowering vulnerable groups through education.',
    expertise: ['Social Inclusion', 'Gender Mainstreaming', 'Community Mobilization'],
    education: 'Fergana State University, BA Philology',
    email: 'office@impect.org',
    phone: '+49 155 67505316',
    image: '/team/nargiza-khudaynazarova.png',
    imagePosition: 'object-[center_20%]',
    linkedin: '',
    twitter: '',
    order: 2,
    published: true,
  },
  {
    id: 3,
    slug: 'shonosir-sharakhmedov',
    name: 'Shonosir Sharakhmedov',
    role: 'Operations & Coordination',
    bio: 'Expert in transnational mobility, digital tools, and operational logistics. Extensive experience managing campaigns across Europe and Central Asia.',
    expertise: ['Transnational Mobility', 'Youth Engagement', 'Operational Logistics'],
    education: 'Schmalkalden University, M.S. International Business',
    email: 'office@impect.org',
    phone: '+49 176 2735 6919',
    image: '/team/maksudali-mekhmonov.png',
    imagePosition: 'object-[center_18%]',
    linkedin: '',
    twitter: '',
    order: 3,
    published: true,
  },
  {
    id: 4,
    slug: 'maksudali-mekhmonov',
    name: 'Maksudali Mekhmonov',
    role: 'Lead Researcher & NFE Facilitator',
    bio: 'Highly skilled in empirical data collection, policy evaluation, and grassroots non-formal education.',
    expertise: ['Policy Research', 'Data Analysis', 'NFE Facilitation'],
    education: 'Erfurt University, Master of Public Policy',
    email: 'office@impect.org',
    phone: '',
    image: '/team/shonosir-sharakhmedov.png',
    imagePosition: 'object-top',
    linkedin: '',
    twitter: '',
    order: 4,
    published: true,
  },
]
