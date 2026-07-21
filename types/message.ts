export type VolunteerMessage = {
  id: number
  name: string
  email: string
  phone: string
  interest: string
  message: string
  created_at: string
}

export type VolunteerMessageInput = Omit<VolunteerMessage, 'id' | 'created_at'>
