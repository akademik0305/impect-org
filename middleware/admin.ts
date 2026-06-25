export default defineNuxtRouteMiddleware(async (to) => {
  const session = useSupabaseSession()
  const client = useSupabaseClient()

  if (import.meta.client && !session.value) {
    const { data } = await client.auth.getSession()
    if (data.session) {
      session.value = data.session
    }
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
