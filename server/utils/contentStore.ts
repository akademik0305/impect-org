import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createError } from 'h3'
import { projects as staticProjects, publications as staticPublications } from '~/data/content'
import { staticTeamMembers } from '~/data/team'
import type { DbProject, DbPublication, DbTeamMember, ProjectInput, PublicationInput, TeamMemberInput } from '~/types/database'
import { getBundledDataDir, getRuntimeDataDir } from '~/server/utils/dataDir'

type ContentKind = 'projects' | 'publications' | 'team'

type ContentRecordMap = {
  projects: DbProject
  publications: DbPublication
  team: DbTeamMember
}

type ContentInputMap = {
  projects: ProjectInput
  publications: PublicationInput
  team: TeamMemberInput
}

function getRuntimeFilePath(kind: ContentKind) {
  return join(getRuntimeDataDir(), `${kind}.json`)
}

function getBundledFilePath(kind: ContentKind) {
  return join(getBundledDataDir(), `${kind}.json`)
}

function toDbProjects(): DbProject[] {
  return staticProjects.map((project) => ({
    id: project.id,
    slug: project.slug,
    title: project.title,
    description: project.description,
    body: project.body,
    highlights: project.highlights,
    status: project.status,
    start_date: project.startDate,
    end_date: project.endDate,
    region: project.region,
    partner: project.partner,
    budget: project.budget,
    image: project.image,
    images: project.images?.filter(Boolean) ?? [],
    pdf_url: project.pdfUrls?.[0] ?? project.pdfUrl ?? '',
    pdf_urls: project.pdfUrls?.filter(Boolean) ?? (project.pdfUrl ? [project.pdfUrl] : []),
    category: project.category,
    progress: project.progress,
    published: true,
  }))
}

function toDbPublications(): DbPublication[] {
  return staticPublications.map((publication) => ({
    id: publication.id,
    slug: publication.slug,
    title: publication.title,
    authors: publication.authors,
    abstract: publication.abstract,
    body: publication.body,
    category: publication.category,
    date: publication.date,
    featured: publication.featured,
    image: publication.image,
    images: publication.images?.filter(Boolean) ?? [],
    pub_type: publication.pubType,
    download_url: publication.pdfUrls?.[0] ?? publication.downloadUrl ?? '',
    pdf_urls: publication.pdfUrls?.filter(Boolean)
      ?? (publication.downloadUrl && publication.downloadUrl !== '#' ? [publication.downloadUrl] : []),
    tags: publication.tags,
    published: true,
  }))
}

function toDbTeam(): DbTeamMember[] {
  return staticTeamMembers.map((member) => ({
    id: member.id,
    slug: member.slug,
    name: member.name,
    role: member.role,
    bio: member.bio,
    expertise: member.expertise,
    education: member.education,
    email: member.email,
    phone: member.phone,
    image: member.image,
    image_position: member.imagePosition,
    linkedin: member.linkedin,
    twitter: member.twitter,
    order: member.order,
    published: member.published,
  }))
}

function getSeedData<K extends ContentKind>(kind: K): ContentRecordMap[K][] {
  if (kind === 'projects') {
    return toDbProjects() as ContentRecordMap[K][]
  }
  if (kind === 'team') {
    return toDbTeam() as ContentRecordMap[K][]
  }
  return toDbPublications() as ContentRecordMap[K][]
}

async function readJsonFile<T>(filePath: string): Promise<T | null> {
  if (!existsSync(filePath)) return null
  const raw = await readFile(filePath, 'utf8')
  return JSON.parse(raw) as T
}

export async function readContent<K extends ContentKind>(kind: K): Promise<ContentRecordMap[K][]> {
  const runtimeData = await readJsonFile<ContentRecordMap[K][]>(getRuntimeFilePath(kind))
  if (runtimeData) return runtimeData

  const bundledData = await readJsonFile<ContentRecordMap[K][]>(getBundledFilePath(kind))
  if (bundledData) return bundledData

  return getSeedData(kind)
}

async function writeContent<K extends ContentKind>(kind: K, items: ContentRecordMap[K][]) {
  const dataDir = getRuntimeDataDir()
  await mkdir(dataDir, { recursive: true })
  await writeFile(getRuntimeFilePath(kind), JSON.stringify(items, null, 2), 'utf8')
}

export async function listContent<K extends ContentKind>(kind: K, includeUnpublished = false): Promise<ContentRecordMap[K][]> {
  const items = await readContent(kind)
  const filtered = includeUnpublished ? items : items.filter((item) => item.published)
  if (kind === 'projects') {
    return [...filtered].sort((left, right) => left.id - right.id) as ContentRecordMap[K][]
  }
  if (kind === 'team') {
    return [...filtered].sort((left, right) => left.order - right.order) as ContentRecordMap[K][]
  }
  return [...filtered].sort((left, right) => right.date.localeCompare(left.date)) as ContentRecordMap[K][]
}

export async function getContentBySlug<K extends ContentKind>(kind: K, slug: string, includeUnpublished = false): Promise<ContentRecordMap[K] | null> {
  const items = await listContent(kind, includeUnpublished)
  return items.find((item) => item.slug === slug) ?? null
}

export async function getContentById<K extends ContentKind>(kind: K, id: number): Promise<ContentRecordMap[K] | null> {
  const items = await readContent(kind)
  return items.find((item) => item.id === id) ?? null
}

export async function createContent<K extends ContentKind>(kind: K, input: ContentInputMap[K]): Promise<ContentRecordMap[K]> {
  const items = await readContent(kind)
  if (items.some((item) => item.slug === input.slug)) {
    throw createError({ statusCode: 409, statusMessage: 'Slug already exists' })
  }

  const nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const now = new Date().toISOString()
  const created = {
    id: nextId,
    ...input,
    created_at: now,
    updated_at: now,
  } as ContentRecordMap[K]

  items.push(created)
  await writeContent(kind, items)
  return created
}

export async function updateContent<K extends ContentKind>(kind: K, id: number, input: Partial<ContentInputMap[K]>): Promise<ContentRecordMap[K]> {
  const items = await readContent(kind)
  const index = items.findIndex((item) => item.id === id)
  if (index === -1) {
    throw createError({ statusCode: 404, statusMessage: 'Record not found' })
  }

  const nextSlug = input.slug?.trim()
  if (nextSlug && items.some((item, itemIndex) => itemIndex !== index && item.slug === nextSlug)) {
    throw createError({ statusCode: 409, statusMessage: 'Slug already exists' })
  }

  const updated = {
    ...items[index],
    ...input,
    updated_at: new Date().toISOString(),
  } as ContentRecordMap[K]

  items[index] = updated
  await writeContent(kind, items)
  return updated
}

export async function removeContent(kind: ContentKind, id: number): Promise<void> {
  const items = await readContent(kind)
  const nextItems = items.filter((item) => item.id !== id)
  if (nextItems.length === items.length) {
    throw createError({ statusCode: 404, statusMessage: 'Record not found' })
  }

  await writeContent(kind, nextItems)
}
