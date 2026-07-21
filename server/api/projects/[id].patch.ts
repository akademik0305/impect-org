import { getRouterParam, readBody } from 'h3'
import type { ProjectInput } from '~/types/database'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { updateContent } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<Partial<ProjectInput>>(event)
  return updateContent('projects', id, body)
})
