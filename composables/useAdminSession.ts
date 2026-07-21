import type { AdminSession } from '~/types/admin'

export function useAdminSession() {
  const session = useState<AdminSession | null>('admin-session', () => null)
  const initialized = useState<boolean>('admin-session-ready', () => false)

  async function refreshSession() {
    try {
      session.value = await $fetch<AdminSession | null>('/api/auth/session', {
        credentials: 'include',
      })
    }
    catch {
      session.value = null
    }
    finally {
      initialized.value = true
    }

    return session.value
  }

  async function login(email: string, password: string) {
    const nextSession = await $fetch<AdminSession>('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      body: { email, password },
    })
    session.value = nextSession
    initialized.value = true
    return nextSession
  }

  async function logout() {
    await $fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    })
    session.value = null
    initialized.value = true
  }

  return {
    session,
    initialized,
    refreshSession,
    login,
    logout,
  }
}
