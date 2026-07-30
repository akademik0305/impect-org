<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const route = useRoute()
const toast = useToast()
const { fetchById, create, update } = useTeamMembers()
const isNew = computed(() => route.params.id === 'new')
const pageTitle = computed(() => (isNew.value ? 'Add team member' : 'Edit team member'))

const form = reactive({
  slug: '',
  name: '',
  role: '',
  bio: '',
  expertiseText: '',
  education: '',
  email: '',
  phone: '',
  image: '',
  image_position: 'object-top',
  linkedin: '',
  twitter: '',
  order: 1,
  published: true,
})

const saving = ref(false)
const projectId = String(route.params.id)
const { data: existing, pending: loadingExisting, error: loadError } = useAdminData(
  projectId === 'new' ? 'admin-team-new' : `admin-team-${projectId}`,
  () => (projectId === 'new' ? Promise.resolve(null) : fetchById(Number(projectId))),
)

watch(existing, (member) => {
  if (!member) return
  Object.assign(form, {
    slug: member.slug,
    name: member.name,
    role: member.role,
    bio: member.bio,
    expertiseText: arrayToLines(member.expertise),
    education: member.education,
    email: member.email,
    phone: member.phone,
    image: member.image,
    image_position: member.image_position || 'object-top',
    linkedin: member.linkedin,
    twitter: member.twitter,
    order: member.order,
    published: member.published,
  })
}, { immediate: true })

watch(() => form.name, (name) => {
  if (isNew.value && name) form.slug = slugify(name)
})

async function save() {
  saving.value = true
  try {
    const payload = {
      slug: form.slug.trim(),
      name: form.name.trim(),
      role: form.role.trim(),
      bio: form.bio.trim(),
      expertise: linesToArray(form.expertiseText),
      education: form.education.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      image: form.image.trim(),
      image_position: form.image_position,
      linkedin: form.linkedin.trim(),
      twitter: form.twitter.trim(),
      order: Number(form.order),
      published: form.published,
    }

    if (isNew.value) {
      await create(payload)
      toast.add({ title: 'Team member added', color: 'success' })
    }
    else {
      await update(Number(route.params.id), payload)
      toast.add({ title: 'Team member updated', color: 'success' })
    }
    await navigateTo('/admin/team')
  }
  catch (e: unknown) {
    toast.add({
      title: 'Save failed',
      description: e instanceof Error ? e.message : 'Unknown error',
      color: 'error',
    })
  }
  finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl">
    <NuxtLink to="/admin/team" class="text-sm text-neutral-500 hover:text-neutral-900">
      ← Team
    </NuxtLink>
    <h1 class="mt-6 text-2xl font-semibold text-neutral-900">{{ pageTitle }}</h1>

    <p v-if="!isNew && loadingExisting" class="mt-4 text-sm text-neutral-500">
      Loading…
    </p>
    <div v-else-if="!isNew && loadError" class="mt-4 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      {{ loadError.message }}
    </div>

    <form v-else class="mt-8 space-y-5" @submit.prevent="save">
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Name *</label>
          <UInput v-model="form.name" required class="w-full" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Role *</label>
          <UInput v-model="form.role" required class="w-full" />
        </div>
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Slug *</label>
        <UInput v-model="form.slug" required class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Bio *</label>
        <UTextarea v-model="form.bio" required :rows="4" class="w-full" />
      </div>

      <AdminImageUpload v-model="form.image" folder="team" label="Profile photo" />

      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Photo position</label>
          <select v-model="form.image_position" class="w-full border border-neutral-200 bg-white px-3 py-2 text-sm">
            <option value="object-top">Top</option>
            <option value="object-center">Center</option>
            <option value="object-[center_12%]">Center 12%</option>
            <option value="object-[center_18%]">Center 18%</option>
            <option value="object-[center_20%]">Center 20%</option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Display order</label>
          <UInput v-model.number="form.order" type="number" min="1" class="w-full" />
        </div>
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Expertise (one per line)</label>
        <UTextarea v-model="form.expertiseText" :rows="4" class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Education</label>
        <UInput v-model="form.education" class="w-full" />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Email</label>
          <UInput v-model="form.email" type="email" class="w-full" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Phone</label>
          <UInput v-model="form.phone" class="w-full" />
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">LinkedIn URL</label>
          <UInput v-model="form.linkedin" class="w-full" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Twitter URL</label>
          <UInput v-model="form.twitter" class="w-full" />
        </div>
      </div>
      <label class="flex items-center gap-2 text-sm text-neutral-700">
        <input v-model="form.published" type="checkbox" class="rounded">
        Published (visible on site)
      </label>
      <div class="flex gap-3 pt-2">
        <UButton type="submit" color="neutral" :loading="saving">Save</UButton>
        <UButton to="/admin/team" variant="outline" color="neutral">Cancel</UButton>
      </div>
    </form>
  </div>
</template>
