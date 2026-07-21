import { getRouterParam } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { removeContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const id = Number(getRouterParam(event, 'id'))
  await removeContent('publications', id)
  return { ok: true }
})
