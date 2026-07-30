import { getRouterParam, readBody } from 'h3'
import type { TeamMemberInput } from '~/types/database'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { updateContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const body = await readBody<Partial<TeamMemberInput>>(event)
  return updateContent('team', Number(getRouterParam(event, 'id')), body)
})
