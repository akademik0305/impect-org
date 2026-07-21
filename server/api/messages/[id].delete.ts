import { getRouterParam } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { removeMessage } from '~/server/utils/messageStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const id = Number(getRouterParam(event, 'id'))
  await removeMessage(id)
  return { ok: true }
})
