import { logoutAdmin } from '~/server/utils/adminAuth'

export default defineEventHandler((event) => {
  logoutAdmin(event)
  return { ok: true }
})
