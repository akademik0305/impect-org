import type { Project, Publication } from '~/data/content'
import type { DbProject, DbPublication, ProjectInput, PublicationInput } from '~/types/database'

export function mapProject(row: DbProject): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    body: row.body ?? [],
    highlights: row.highlights ?? [],
    status: row.status,
    startDate: row.start_date,
    endDate: row.end_date,
    region: row.region,
    partner: row.partner,
    budget: row.budget,
    image: row.image,
    category: row.category,
    progress: row.progress,
  }
}

export function mapPublication(row: DbPublication): Publication {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    authors: row.authors ?? [],
    abstract: row.abstract,
    body: row.body ?? [],
    category: row.category,
    date: row.date,
    featured: row.featured,
    image: row.image,
    pubType: row.pub_type,
    downloadUrl: row.download_url,
    tags: row.tags ?? [],
  }
}

export function toDbProject(input: ProjectInput): ProjectInput {
  return {
    slug: input.slug,
    title: input.title,
    description: input.description,
    body: input.body ?? [],
    highlights: input.highlights ?? [],
    status: input.status,
    start_date: input.start_date,
    end_date: input.end_date,
    region: input.region,
    partner: input.partner,
    budget: input.budget,
    image: input.image,
    category: input.category,
    progress: input.progress,
    published: input.published,
  }
}

export function toDbPublication(input: PublicationInput): PublicationInput {
  return {
    slug: input.slug,
    title: input.title,
    authors: input.authors ?? [],
    abstract: input.abstract,
    body: input.body ?? [],
    category: input.category,
    date: input.date,
    featured: input.featured,
    image: input.image,
    pub_type: input.pub_type,
    download_url: input.download_url,
    tags: input.tags ?? [],
    published: input.published,
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
}

export function arrayToLines(items: string[]): string {
  return (items ?? []).join('\n')
}
