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
  pub_type: string
  download_url: string
  tags: string[]
  published: boolean
  created_at?: string
  updated_at?: string
}

export type ProjectInput = Omit<DbProject, 'id' | 'created_at' | 'updated_at'>
export type PublicationInput = Omit<DbPublication, 'id' | 'created_at' | 'updated_at'>
