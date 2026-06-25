import { projects as staticProjects, getProjectBySlug as getStaticProjectBySlug } from '~/data/content'
import { mapProject } from '~/utils/mappers'
import type { Project } from '~/data/content'
import type { DbProject, ProjectInput } from '~/types/database'

export function useProjects() {
  const client = useSupabaseClient()
  const config = useRuntimeConfig()

  const isConfigured = computed(() => Boolean(config.public.supabase?.url))

  async function fetchAll(includeUnpublished = false): Promise<Project[]> {
    if (!isConfigured.value) return staticProjects

    let query = client.from('projects').select('*').order('id', { ascending: true })
    if (!includeUnpublished) {
      query = query.eq('published', true)
    }

    const { data, error } = await query
    if (error) {
      if (includeUnpublished) throw error
      console.warn('[projects] Supabase error, using static fallback:', error.message)
      return staticProjects
    }
    return (data ?? []).map(mapProject)
  }

  async function fetchBySlug(slug: string, includeUnpublished = false): Promise<Project | null> {
    if (!isConfigured.value) return getStaticProjectBySlug(slug) ?? null

    let query = client.from('projects').select('*').eq('slug', slug)
    if (!includeUnpublished) {
      query = query.eq('published', true)
    }

    const { data, error } = await query.maybeSingle()
    if (error || !data) {
      return getStaticProjectBySlug(slug) ?? null
    }
    return mapProject(data as DbProject)
  }

  async function fetchById(id: number): Promise<DbProject | null> {
    const { data, error } = await client
      .from('projects')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error) throw error
    return data as DbProject | null
  }

  async function create(input: ProjectInput): Promise<DbProject> {
    const { data, error } = await client
      .from('projects')
      .insert(input)
      .select()
      .single()

    if (error) throw error
    return data as DbProject
  }

  async function update(id: number, input: Partial<ProjectInput>): Promise<DbProject> {
    const { data, error } = await client
      .from('projects')
      .update(input)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as DbProject
  }

  async function remove(id: number): Promise<void> {
    const { error } = await client.from('projects').delete().eq('id', id)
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
