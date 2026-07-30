import { getQuery } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { listContent } from '~/server/utils/contentStore'

export default defineEventHandler((event) => {
  const includeUnpublished = getQuery(event).includeUnpublished === 'true'
  if (includeUnpublished) requireAdminSession(event)
  return listContent('team', includeUnpublished)
})
