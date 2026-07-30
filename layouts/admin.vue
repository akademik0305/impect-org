<script setup lang="ts">
const { session, logout: logoutAdmin } = useAdminSession()
const toast = useToast()

async function logout() {
  await logoutAdmin()
  await navigateTo('/admin/login')
  toast.add({ title: 'Logged out', color: 'neutral' })
}
</script>

<template>
  <div class="flex min-h-screen bg-neutral-50">
    <aside class="flex w-56 shrink-0 flex-col border-r border-neutral-200 bg-white">
      <div class="border-b border-neutral-200 px-5 py-4">
        <NuxtLink to="/admin" class="text-sm font-semibold tracking-tight text-neutral-900">
          Impect Admin
        </NuxtLink>
        <p class="mt-1 truncate text-xs text-neutral-500">
          {{ session?.email }}
        </p>
      </div>

      <nav class="flex flex-1 flex-col gap-1 p-3">
        <NuxtLink
          to="/admin"
          class="rounded px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
          active-class="bg-neutral-100 font-medium text-neutral-900"
        >
          Dashboard
        </NuxtLink>
        <NuxtLink
          to="/admin/projects"
          class="rounded px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
          active-class="bg-neutral-100 font-medium text-neutral-900"
        >
          Projects
        </NuxtLink>
        <NuxtLink
          to="/admin/events"
          class="rounded px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
          active-class="bg-neutral-100 font-medium text-neutral-900"
        >
          Events
        </NuxtLink>
        <NuxtLink
          to="/admin/team"
          class="rounded px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
          active-class="bg-neutral-100 font-medium text-neutral-900"
        >
          Team
        </NuxtLink>
        <NuxtLink
          to="/admin/messages"
          class="rounded px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
          active-class="bg-neutral-100 font-medium text-neutral-900"
        >
          Messages
        </NuxtLink>
      </nav>

      <div class="border-t border-neutral-200 p-3">
        <NuxtLink
          to="/"
          target="_blank"
          class="mb-2 block rounded px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-100"
        >
          View site ↗
        </NuxtLink>
        <button
          type="button"
          class="w-full rounded px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          @click="logout"
        >
          Log out
        </button>
      </div>
    </aside>

    <main class="flex-1 overflow-auto p-6 sm:p-8">
      <NuxtPage />
    </main>
  </div>
</template>
