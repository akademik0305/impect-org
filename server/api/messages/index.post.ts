import { createError, readBody } from 'h3'
import type { VolunteerMessageInput } from '~/types/message'
import { createMessage } from '~/server/utils/messageStore'

export default defineEventHandler(async (event) => {
  const body = await readBody<Partial<VolunteerMessageInput>>(event)

  if (!body.name?.trim() || !body.email?.trim() || !body.interest?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Name, email and interest are required' })
  }

  return createMessage({
    name: body.name,
    email: body.email,
    phone: body.phone ?? '',
    interest: body.interest,
    message: body.message ?? '',
  })
})
