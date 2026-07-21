import { publications as staticPublications, getPublicationBySlug as getStaticPublicationBySlug } from '~/data/content'
import { mapPublication } from '~/utils/mappers'
import type { Publication } from '~/data/content'
import type { DbPublication, PublicationInput } from '~/types/database'

export function usePublications() {
  const isConfigured = computed(() => true)

  async function fetchAll(includeUnpublished = false): Promise<Publication[]> {
    try {
      const data = await $fetch<DbPublication[]>('/api/publications', {
        query: includeUnpublished ? { includeUnpublished: true } : undefined,
        credentials: 'include',
      })
      return (data ?? []).map(mapPublication)
    }
    catch (error) {
      if (includeUnpublished) throw error
      console.warn('[publications] API error, using static fallback')
      return staticPublications
    }
  }

  async function fetchBySlug(slug: string, includeUnpublished = false): Promise<Publication | null> {
    if (includeUnpublished) {
      const all = await fetchAll(true)
      return all.find((publication) => publication.slug === slug) ?? null
    }

    try {
      const data = await $fetch<DbPublication | null>(`/api/publications/by-slug/${encodeURIComponent(slug)}`)
      if (!data) {
        return getStaticPublicationBySlug(slug) ?? null
      }
      return mapPublication(data)
    }
    catch {
      return getStaticPublicationBySlug(slug) ?? null
    }
  }

  async function fetchById(id: number): Promise<DbPublication | null> {
    return $fetch<DbPublication | null>(`/api/publications/${id}`, {
      credentials: 'include',
    })
  }

  async function create(input: PublicationInput): Promise<DbPublication> {
    return $fetch<DbPublication>('/api/publications', {
      method: 'POST',
      body: input,
      credentials: 'include',
    })
  }

  async function update(id: number, input: Partial<PublicationInput>): Promise<DbPublication> {
    return $fetch<DbPublication>(`/api/publications/${id}`, {
      method: 'PATCH',
      body: input,
      credentials: 'include',
    })
  }

  async function remove(id: number): Promise<void> {
    await $fetch(`/api/publications/${id}`, {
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
