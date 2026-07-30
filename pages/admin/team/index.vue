<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { fetchAll, remove } = useTeamMembers()
const toast = useToast()
const { data: members, refresh, pending, error } = useAdminData('admin-team', () => fetchAll(true))

async function onDelete(id: number, name: string) {
  if (!confirm(`Delete "${name}"?`)) return
  try {
    await remove(id)
    toast.add({ title: 'Team member deleted', color: 'success' })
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
        <h1 class="text-2xl font-semibold text-neutral-900">Team</h1>
        <p class="mt-1 text-sm text-neutral-600">{{ members?.length ?? 0 }} members</p>
      </div>
      <UButton to="/admin/team/new" color="neutral">
        Add member
      </UButton>
    </div>

    <div v-if="pending" class="mt-8 text-sm text-neutral-500">
      Loading…
    </div>
    <div v-else-if="error" class="mt-8 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <p class="font-medium">Failed to load team</p>
      <p class="mt-1">{{ error.message }}</p>
      <button type="button" class="mt-3 underline" @click="refresh()">Try again</button>
    </div>

    <div v-else class="mt-6 overflow-x-auto border border-neutral-200 bg-white">
      <table class="w-full min-w-[640px] text-left text-sm">
        <thead class="border-b border-neutral-200 bg-neutral-50 text-xs uppercase text-neutral-500">
          <tr>
            <th class="px-4 py-3">Member</th>
            <th class="px-4 py-3">Role</th>
            <th class="px-4 py-3">Order</th>
            <th class="px-4 py-3">Visible</th>
            <th class="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="member in members"
            :key="member.id"
            class="border-b border-neutral-100 last:border-0"
          >
            <td class="px-4 py-3">
              <div class="flex items-center gap-3">
                <img :src="member.image" :alt="member.name" class="h-10 w-10 object-cover">
                <span class="font-medium text-neutral-900">{{ member.name }}</span>
              </div>
            </td>
            <td class="px-4 py-3 text-neutral-600">{{ member.role }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ member.order }}</td>
            <td class="px-4 py-3 text-neutral-600">{{ member.published === false ? 'No' : 'Yes' }}</td>
            <td class="px-4 py-3 text-right">
              <div class="flex justify-end gap-2">
                <UButton :to="`/admin/team/${member.id}`" size="xs" variant="outline" color="neutral">
                  Edit
                </UButton>
                <UButton size="xs" variant="outline" color="error" @click="onDelete(member.id, member.name)">
                  Delete
                </UButton>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="!members?.length" class="p-8 text-center text-sm text-neutral-500">
        No team members yet.
      </p>
    </div>
  </div>
</template>
