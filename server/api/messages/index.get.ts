import { requireAdminSession } from '~/server/utils/adminAuth'
import { readMessages } from '~/server/utils/messageStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  return readMessages()
})
