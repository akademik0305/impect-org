import { getRouterParam } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { removeContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  await removeContent('team', Number(getRouterParam(event, 'id')))
  return { success: true }
})
