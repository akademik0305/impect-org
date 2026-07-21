import type { VolunteerMessage, VolunteerMessageInput } from '~/types/message'

export function useMessages() {
  async function fetchAll(): Promise<VolunteerMessage[]> {
    return $fetch<VolunteerMessage[]>('/api/messages', {
      credentials: 'include',
    })
  }

  async function submit(input: VolunteerMessageInput): Promise<VolunteerMessage> {
    return $fetch<VolunteerMessage>('/api/messages', {
      method: 'POST',
      body: input,
    })
  }

  async function remove(id: number): Promise<void> {
    await $fetch(`/api/messages/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    })
  }

  return {
    fetchAll,
    submit,
    remove,
  }
}
