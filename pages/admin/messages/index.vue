<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { fetchAll, remove } = useMessages()
const toast = useToast()

const { data: messages, refresh, pending, error } = useAdminData('admin-messages', () => fetchAll())

const expandedId = ref<number | null>(null)

function toggleExpand(id: number) {
  expandedId.value = expandedId.value === id ? null : id
}

function formatDate(value: string) {
  return new Date(value).toLocaleString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

async function onDelete(id: number, name: string) {
  if (!confirm(`Delete message from "${name}"?`)) return
  try {
    await remove(id)
    if (expandedId.value === id) expandedId.value = null
    toast.add({ title: 'Message deleted', color: 'success' })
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
        <h1 class="text-2xl font-semibold text-neutral-900">Messages</h1>
        <p class="mt-1 text-sm text-neutral-600">
          Volunteer sign-up submissions from the website.
        </p>
      </div>
      <p class="text-sm text-neutral-500">
        {{ messages?.length ?? 0 }} total
      </p>
    </div>

    <div v-if="pending" class="mt-8 text-sm text-neutral-500">
      Loading…
    </div>

    <div
      v-else-if="error"
      class="mt-8 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      <p class="font-medium">
        Failed to load messages
      </p>
      <p class="mt-1">
        {{ error.message }}
      </p>
      <button type="button" class="mt-3 underline" @click="refresh()">
        Try again
      </button>
    </div>

    <div v-else-if="!messages?.length" class="mt-8 border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500">
      No messages yet. Submissions from the volunteer form will appear here.
    </div>

    <div v-else class="mt-6 space-y-3">
      <article
        v-for="item in messages"
        :key="item.id"
        class="border border-neutral-200 bg-white"
      >
        <button
          type="button"
          class="flex w-full items-start justify-between gap-4 px-4 py-4 text-left hover:bg-neutral-50"
          @click="toggleExpand(item.id)"
        >
          <div class="min-w-0">
            <p class="font-medium text-neutral-900">{{ item.name }}</p>
            <p class="mt-1 text-sm text-neutral-600">{{ item.email }}</p>
            <p class="mt-1 text-xs text-neutral-500">
              {{ item.interest }} · {{ formatDate(item.created_at) }}
            </p>
          </div>
          <span class="shrink-0 text-xs text-neutral-400">
            {{ expandedId === item.id ? '▲' : '▼' }}
          </span>
        </button>

        <div v-if="expandedId === item.id" class="border-t border-neutral-100 px-4 py-4 text-sm">
          <dl class="grid gap-3 sm:grid-cols-2">
            <div>
              <dt class="text-xs font-medium uppercase text-neutral-500">Phone</dt>
              <dd class="mt-1 text-neutral-800">{{ item.phone || '—' }}</dd>
            </div>
            <div>
              <dt class="text-xs font-medium uppercase text-neutral-500">Interest</dt>
              <dd class="mt-1 text-neutral-800">{{ item.interest }}</dd>
            </div>
          </dl>
          <div class="mt-4">
            <dt class="text-xs font-medium uppercase text-neutral-500">Message</dt>
            <dd class="mt-1 whitespace-pre-wrap text-neutral-800">
              {{ item.message || '—' }}
            </dd>
          </div>
          <div class="mt-4 flex justify-end">
            <UButton
              size="xs"
              variant="outline"
              color="error"
              @click="onDelete(item.id, item.name)"
            >
              Delete
            </UButton>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
