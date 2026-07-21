import { getRouterParam } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { getContentById } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const id = Number(getRouterParam(event, 'id'))
  return getContentById('publications', id)
})
