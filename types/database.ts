export type DbProject = {
  id: number
  slug: string
  title: string
  description: string
  body: string[]
  highlights: string[]
  status: 'active' | 'completed' | 'planning'
  start_date: string
  end_date: string
  region: string
  partner: string
  budget: string
  image: string
  images?: string[]
  pdf_url?: string
  pdf_urls?: string[]
  category: string
  progress: number
  published: boolean
  created_at?: string
  updated_at?: string
}

export type DbPublication = {
  id: number
  slug: string
  title: string
  authors: string[]
  abstract: string
  body: string[]
  category: string
  date: string
  featured: boolean
  image: string
  images?: string[]
  pub_type: string
  download_url: string
  pdf_urls?: string[]
  tags: string[]
  published: boolean
  created_at?: string
  updated_at?: string
}

export type DbTeamMember = {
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
  image_position: string
  linkedin: string
  twitter: string
  order: number
  published: boolean
  created_at?: string
  updated_at?: string
}

export type ProjectInput = Omit<DbProject, 'id' | 'created_at' | 'updated_at'>
export type PublicationInput = Omit<DbPublication, 'id' | 'created_at' | 'updated_at'>
export type TeamMemberInput = Omit<DbTeamMember, 'id' | 'created_at' | 'updated_at'>
