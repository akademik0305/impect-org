import { getQuery } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { listContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const includeUnpublished = query.includeUnpublished === 'true'
  if (includeUnpublished) {
    requireAdminSession(event)
  }
  return listContent('publications', includeUnpublished)
})
