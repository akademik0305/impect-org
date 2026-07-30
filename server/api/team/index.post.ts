import { readBody } from 'h3'
import type { TeamMemberInput } from '~/types/database'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { createContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const body = await readBody<TeamMemberInput>(event)
  return createContent('team', body)
})
