<script setup lang="ts">
definePageMeta({
  layout: 'login',
})

const { session, login: loginAdmin, refreshSession } = useAdminSession()
const toast = useToast()

watch(session, (s) => {
  if (s) navigateTo('/admin')
})

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

async function syncAuthState() {
  await refreshSession()
}

async function login() {
  errorMsg.value = ''
  loading.value = true
  try {
    await loginAdmin(email.value.trim(), password.value)
    await syncAuthState()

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
        Sign in to manage projects, events and messages.
      </p>

      <form class="mt-6 space-y-4" @submit.prevent="login">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Email</label>
          <UInput
            v-model="email"
            type="email"
            placeholder="admin@example.com"
            required
            class="w-full"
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
          />
        </div>
        <p v-if="errorMsg" class="text-sm text-red-600">
          {{ errorMsg }}
        </p>
        <UButton
          type="submit"
          block
          :loading="loading"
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
