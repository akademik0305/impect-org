import { staticTeamMembers } from '~/data/team'
import { mapTeamMember } from '~/utils/mappers'
import type { TeamMember } from '~/data/team'
import type { DbTeamMember, TeamMemberInput } from '~/types/database'

export function useTeamMembers() {
  async function fetchAll(includeUnpublished = false): Promise<TeamMember[]> {
    try {
      const data = await $fetch<DbTeamMember[]>('/api/team', {
        query: includeUnpublished ? { includeUnpublished: true } : undefined,
        credentials: 'include',
      })
      return (data ?? []).map(mapTeamMember)
    }
    catch (error) {
      if (includeUnpublished) throw error
      console.warn('[team] API error, using static fallback')
      return staticTeamMembers
    }
  }

  async function fetchById(id: number): Promise<DbTeamMember | null> {
    return $fetch<DbTeamMember | null>(`/api/team/${id}`, {
      credentials: 'include',
    })
  }

  async function create(input: TeamMemberInput): Promise<DbTeamMember> {
    return $fetch<DbTeamMember>('/api/team', {
      method: 'POST',
      body: input,
      credentials: 'include',
    })
  }

  async function update(id: number, input: Partial<TeamMemberInput>): Promise<DbTeamMember> {
    return $fetch<DbTeamMember>(`/api/team/${id}`, {
      method: 'PATCH',
      body: input,
      credentials: 'include',
    })
  }

  async function remove(id: number): Promise<void> {
    await $fetch(`/api/team/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    })
  }

  return { fetchAll, fetchById, create, update, remove }
}
