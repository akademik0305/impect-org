<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { fetchAll, remove } = useProjects()
const toast = useToast()

const { data: projects, refresh, pending, error } = useAdminData('admin-projects', () => fetchAll(true))

async function onDelete(id: number, title: string) {
  if (!confirm(`Delete "${title}"?`)) return
  try {
    await remove(id)
    toast.add({ title: 'Project deleted', color: 'success' })
    await refresh()
  }
  catch (e: unknown) {
    toast.add({
      title: 'Delete failed',
      description: e instanceof Error ? e.message : 'Unknown error',
      color: 'error',
    })
  }
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold text-neutral-900">Projects</h1>
        <p class="mt-1 text-sm text-neutral-600">{{ projects?.length ?? 0 }} total</p>
      </div>
      <UButton to="/admin/projects/new" color="neutral">
        Add project
      </UButton>
    </div>

    <div v-if="pending" class="mt-8 text-sm text-neutral-500">
      Loading…
    </div>

    <div
      v-else-if="error"
      class="mt-8 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      <p class="font-medium">
        Failed to load projects
      </p>
      <p class="mt-1">
        {{ error.message }}
      </p>
      <button type="button" class="mt-3 underline" @click="refresh()">
        Try again
      </button>
    </div>

    <div v-else class="mt-6 overflow-x-auto border border-neutral-200 bg-white">
      <table class="w-full min-w-[640px] text-left text-sm">
        <thead class="border-b border-neutral-200 bg-neutral-50 text-xs uppercase text-neutral-500">
          <tr>
            <th class="px-4 py-3">Title</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Category</th>
            <th class="px-4 py-3">Progress</th>
            <th class="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="project in projects"
            :key="project.id"
            class="border-b border-neutral-100 last:border-0"
          >
            <td class="px-4 py-3 font-medium text-neutral-900">{{ project.title }}</td>
            <td class="px-4 py-3 capitalize text-neutral-600">{{ project.status }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ project.category }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ project.progress }}%</td>
            <td class="px-4 py-3 text-right">
              <div class="flex justify-end gap-2">
                <UButton
                  :to="`/admin/projects/${project.id}`"
                  size="xs"
                  variant="outline"
                  color="neutral"
                >
                  Edit
                </UButton>
                <UButton
                  size="xs"
                  variant="outline"
                  color="error"
                  @click="onDelete(project.id, project.title)"
                >
                  Delete
                </UButton>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="!projects?.length" class="p-8 text-center text-sm text-neutral-500">
        No projects yet.
        <NuxtLink to="/admin/projects/new" class="font-medium text-neutral-900 underline">
          Add your first one
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
