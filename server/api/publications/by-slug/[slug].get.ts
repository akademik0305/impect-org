import { getRouterParam } from 'h3'
import { getContentBySlug } from '~/server/utils/contentStore'

export default defineEventHandler(async (event) => {
  const slug = String(getRouterParam(event, 'slug') || '')
  return getContentBySlug('publications', slug)
})
