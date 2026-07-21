export default defineNuxtRouteMiddleware(async (to) => {
  const { session, refreshSession } = useAdminSession()

  if (import.meta.client && !session.value) {
    await refreshSession()
  }

  if (to.path === '/admin/login') {
    if (session.value) {
      return navigateTo('/admin')
    }
    return
  }

  if (!session.value) {
    return navigateTo('/admin/login')
  }
})
