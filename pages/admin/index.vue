<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { fetchAll: fetchProjects } = useProjects()
const { fetchAll: fetchPublications } = usePublications()

const { data: stats, pending, error, refresh } = useAdminData('admin-stats', async () => {
  const [projects, publications] = await Promise.all([
    fetchProjects(true),
    fetchPublications(true),
  ])
  return {
    projects: projects.length,
    publications: publications.length,
    featured: publications.filter((p) => p.featured).length,
  }
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-semibold text-neutral-900">
      Dashboard
    </h1>
    <p class="mt-2 text-sm text-neutral-600">
      Manage site content from here.
    </p>

    <div v-if="pending" class="mt-8 text-sm text-neutral-500">
      Loading…
    </div>

    <div
      v-else-if="error"
      class="mt-8 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      <p class="font-medium">
        Failed to load data
      </p>
      <p class="mt-1">
        {{ error.message || 'Check Supabase connection and API keys in .env' }}
      </p>
      <button
        type="button"
        class="mt-3 underline"
        @click="refresh()"
      >
        Try again
      </button>
    </div>

    <div v-else class="mt-8 grid gap-4 sm:grid-cols-3">
      <div class="border border-neutral-200 bg-white p-5">
        <p class="text-xs font-medium uppercase tracking-wide text-neutral-500">Projects</p>
        <p class="mt-2 text-3xl font-semibold text-neutral-900">{{ stats?.projects ?? 0 }}</p>
        <NuxtLink to="/admin/projects" class="mt-3 inline-block text-sm text-neutral-700 underline">
          Manage →
        </NuxtLink>
      </div>
      <div class="border border-neutral-200 bg-white p-5">
        <p class="text-xs font-medium uppercase tracking-wide text-neutral-500">Publications</p>
        <p class="mt-2 text-3xl font-semibold text-neutral-900">{{ stats?.publications ?? 0 }}</p>
        <NuxtLink to="/admin/publications" class="mt-3 inline-block text-sm text-neutral-700 underline">
          Manage →
        </NuxtLink>
      </div>
      <div class="border border-neutral-200 bg-white p-5">
        <p class="text-xs font-medium uppercase tracking-wide text-neutral-500">Featured pubs</p>
        <p class="mt-2 text-3xl font-semibold text-neutral-900">{{ stats?.featured ?? 0 }}</p>
      </div>
    </div>
  </div>
</template>
