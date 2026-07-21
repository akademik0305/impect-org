import { loginAdmin } from '~/server/utils/adminAuth'

export default defineEventHandler(async (event) => {
  const session = await loginAdmin(event)
  return session
})
