<script setup lang="ts">
definePageMeta({
  layout: 'login',
})

const client = useSupabaseClient()
const session = useSupabaseSession()
const user = useSupabaseUser()
const config = useRuntimeConfig()
const toast = useToast()

const isConfigured = computed(() => Boolean(config.public.supabase?.url))

watch(session, (s) => {
  if (s) navigateTo('/admin')
})

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

async function syncAuthState() {
  const { data } = await client.auth.getSession()
  if (data.session) {
    session.value = data.session
    const { data: claimsData } = await client.auth.getClaims()
    user.value = claimsData?.claims ?? null
  }
}

async function login() {
  if (!isConfigured.value) {
    errorMsg.value = 'Supabase is not configured. Add NUXT_PUBLIC_SUPABASE_URL and NUXT_PUBLIC_SUPABASE_KEY to .env'
    return
  }

  errorMsg.value = ''
  loading.value = true
  try {
    const { data, error } = await client.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value,
    })
    if (error) throw error

    if (data.session) {
      session.value = data.session
      const { data: claimsData } = await client.auth.getClaims()
      user.value = claimsData?.claims ?? null
    }
    else {
      await syncAuthState()
    }

    await navigateTo('/admin')
  }
  catch (e: unknown) {
    errorMsg.value = e instanceof Error ? e.message : 'Login failed'
    toast.add({ title: 'Login failed', description: errorMsg.value, color: 'error' })
  }
  finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
    <div class="w-full max-w-sm border border-neutral-200 bg-white p-8">
      <h1 class="text-xl font-semibold text-neutral-900">
        Admin login
      </h1>
      <p class="mt-2 text-sm text-neutral-500">
        Sign in to manage projects and publications.
      </p>

      <div
        v-if="!isConfigured"
        class="mt-4 border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800"
      >
        Supabase not configured. Copy <code class="text-xs">.env.example</code> to <code class="text-xs">.env</code> and add your project keys.
      </div>

      <form class="mt-6 space-y-4" @submit.prevent="login">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Email</label>
          <UInput
            v-model="email"
            type="email"
            placeholder="admin@example.com"
            required
            class="w-full"
            :disabled="!isConfigured"
          />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Password</label>
          <UInput
            v-model="password"
            type="password"
            placeholder="••••••••"
            required
            class="w-full"
            :disabled="!isConfigured"
          />
        </div>
        <p v-if="errorMsg" class="text-sm text-red-600">
          {{ errorMsg }}
        </p>
        <UButton
          type="submit"
          block
          :loading="loading"
          :disabled="!isConfigured"
          color="neutral"
        >
          Sign in
        </UButton>
      </form>

      <NuxtLink to="/" class="mt-6 block text-center text-sm text-neutral-500 hover:text-neutral-900">
        ← Back to site
      </NuxtLink>
    </div>
  </div>
</template>
