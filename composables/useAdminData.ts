export async function ensureAuthSession() {
  const { session, refreshSession } = useAdminSession()

  if (session.value) return session.value

  const nextSession = await refreshSession()
  if (nextSession) {
    return nextSession
  }

  return session.value
}

export function useAdminData<T>(key: string, fetcher: () => Promise<T>) {
  return useAsyncData(
    key,
    async () => {
      await ensureAuthSession()
      return fetcher()
    },
    {
      server: false,
      lazy: true,
    },
  )
}
