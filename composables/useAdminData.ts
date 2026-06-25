export async function ensureAuthSession() {
  const client = useSupabaseClient()
  const session = useSupabaseSession()

  if (session.value) return session.value

  const { data } = await client.auth.getSession()
  if (data.session) {
    session.value = data.session
    const user = useSupabaseUser()
    const { data: claimsData } = await client.auth.getClaims()
    user.value = claimsData?.claims ?? null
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
