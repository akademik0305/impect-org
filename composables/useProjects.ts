import { projects as staticProjects, getProjectBySlug as getStaticProjectBySlug } from '~/data/content'
import { mapProject } from '~/utils/mappers'
import type { Project } from '~/data/content'
import type { DbProject, ProjectInput } from '~/types/database'

export function useProjects() {
  const isConfigured = computed(() => true)

  async function fetchAll(includeUnpublished = false): Promise<Project[]> {
    try {
      const data = await $fetch<DbProject[]>('/api/projects', {
        query: includeUnpublished ? { includeUnpublished: true } : undefined,
        credentials: 'include',
      })
      return (data ?? []).map(mapProject)
    }
    catch (error) {
      if (includeUnpublished) throw error
      console.warn('[projects] API error, using static fallback')
      return staticProjects
    }
  }

  async function fetchBySlug(slug: string, includeUnpublished = false): Promise<Project | null> {
    if (includeUnpublished) {
      const all = await fetchAll(true)
      return all.find((project) => project.slug === slug) ?? null
    }

    try {
      const data = await $fetch<DbProject | null>(`/api/projects/by-slug/${encodeURIComponent(slug)}`)
      if (!data) {
        return getStaticProjectBySlug(slug) ?? null
      }
      return mapProject(data)
    }
    catch {
      return getStaticProjectBySlug(slug) ?? null
    }
  }

  async function fetchById(id: number): Promise<DbProject | null> {
    return $fetch<DbProject | null>(`/api/projects/${id}`, {
      credentials: 'include',
    })
  }

  async function create(input: ProjectInput): Promise<DbProject> {
    return $fetch<DbProject>('/api/projects', {
      method: 'POST',
      body: input,
      credentials: 'include',
    })
  }

  async function update(id: number, input: Partial<ProjectInput>): Promise<DbProject> {
    return $fetch<DbProject>(`/api/projects/${id}`, {
      method: 'PATCH',
      body: input,
      credentials: 'include',
    })
  }

  async function remove(id: number): Promise<void> {
    await $fetch(`/api/projects/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    })
  }

  return {
    isConfigured,
    fetchAll,
    fetchBySlug,
    fetchById,
    create,
    update,
    remove,
  }
}
