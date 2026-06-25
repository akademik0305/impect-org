import { publications as staticPublications, getPublicationBySlug as getStaticPublicationBySlug } from '~/data/content'
import { mapPublication } from '~/utils/mappers'
import type { Publication } from '~/data/content'
import type { DbPublication, PublicationInput } from '~/types/database'

export function usePublications() {
  const client = useSupabaseClient()
  const config = useRuntimeConfig()

  const isConfigured = computed(() => Boolean(config.public.supabase?.url))

  async function fetchAll(includeUnpublished = false): Promise<Publication[]> {
    if (!isConfigured.value) return staticPublications

    let query = client.from('publications').select('*').order('date', { ascending: false })
    if (!includeUnpublished) {
      query = query.eq('published', true)
    }

    const { data, error } = await query
    if (error) {
      if (includeUnpublished) throw error
      console.warn('[publications] Supabase error, using static fallback:', error.message)
      return staticPublications
    }
    return (data ?? []).map(mapPublication)
  }

  async function fetchBySlug(slug: string, includeUnpublished = false): Promise<Publication | null> {
    if (!isConfigured.value) return getStaticPublicationBySlug(slug) ?? null

    let query = client.from('publications').select('*').eq('slug', slug)
    if (!includeUnpublished) {
      query = query.eq('published', true)
    }

    const { data, error } = await query.maybeSingle()
    if (error || !data) {
      return getStaticPublicationBySlug(slug) ?? null
    }
    return mapPublication(data as DbPublication)
  }

  async function fetchById(id: number): Promise<DbPublication | null> {
    const { data, error } = await client
      .from('publications')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error) throw error
    return data as DbPublication | null
  }

  async function create(input: PublicationInput): Promise<DbPublication> {
    const { data, error } = await client
      .from('publications')
      .insert(input)
      .select()
      .single()

    if (error) throw error
    return data as DbPublication
  }

  async function update(id: number, input: Partial<PublicationInput>): Promise<DbPublication> {
    const { data, error } = await client
      .from('publications')
      .update(input)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as DbPublication
  }

  async function remove(id: number): Promise<void> {
    const { error } = await client.from('publications').delete().eq('id', id)
    if (error) throw error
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
