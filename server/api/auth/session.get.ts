import { readAdminSession } from '~/server/utils/adminAuth'

export default defineEventHandler((event) => {
  return readAdminSession(event)
})
