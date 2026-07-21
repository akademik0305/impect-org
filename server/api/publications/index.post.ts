import { readBody } from 'h3'
import type { PublicationInput } from '~/types/database'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { createContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const body = await readBody<PublicationInput>(event)
  return createContent('publications', body)
})
