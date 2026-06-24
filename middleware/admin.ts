export default defineNuxtRouteMiddleware((to) => {
  const session = useSupabaseSession()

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
