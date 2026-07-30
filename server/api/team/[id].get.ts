import { getRouterParam } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { getContentById } from '~/server/utils/contentStore'

export default defineEventHandler((event) => {
  requireAdminSession(event)
  return getContentById('team', Number(getRouterParam(event, 'id')))
})
