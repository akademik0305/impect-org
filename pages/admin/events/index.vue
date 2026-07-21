<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { fetchAll, remove } = usePublications()
const toast = useToast()

const { data: events, refresh, pending, error } = useAdminData('admin-events', () => fetchAll(true))

async function onDelete(id: number, title: string) {
  if (!confirm(`Delete "${title}"?`)) return
  try {
    await remove(id)
    toast.add({ title: 'Event deleted', color: 'success' })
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
        <h1 class="text-2xl font-semibold text-neutral-900">Events</h1>
        <p class="mt-1 text-sm text-neutral-600">{{ events?.length ?? 0 }} total</p>
      </div>
      <UButton to="/admin/events/new" color="neutral">
        Add event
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
        Failed to load events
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
            <th class="px-4 py-3">Category</th>
            <th class="px-4 py-3">Date</th>
            <th class="px-4 py-3">Featured</th>
            <th class="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="event in events"
            :key="event.id"
            class="border-b border-neutral-100 last:border-0"
          >
            <td class="px-4 py-3 font-medium text-neutral-900">{{ event.title }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ event.category }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ event.date }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ event.featured ? 'Yes' : '—' }}</td>
            <td class="px-4 py-3 text-right">
              <div class="flex justify-end gap-2">
                <UButton
                  :to="`/admin/events/${event.id}`"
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
                  @click="onDelete(event.id, event.title)"
                >
                  Delete
                </UButton>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="!events?.length" class="p-8 text-center text-sm text-neutral-500">
        No events yet.
        <NuxtLink to="/admin/events/new" class="font-medium text-neutral-900 underline">
          Add your first one
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
