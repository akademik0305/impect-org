<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const route = useRoute()
const toast = useToast()
const { fetchById, create, update } = useProjects()

const isNew = computed(() => route.params.id === 'new')
const pageTitle = computed(() => (isNew.value ? 'New project' : 'Edit project'))

const categories = [
  'Economic development',
  'Education',
  'Environment',
  'Healthcare',
  'Agriculture',
  'Employment',
  'Culture',
  'Energy',
]

const statuses = [
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
  { value: 'planning', label: 'Planning' },
]

const form = reactive({
  slug: '',
  title: '',
  description: '',
  bodyText: '',
  highlightsText: '',
  status: 'planning' as 'active' | 'completed' | 'planning',
  start_date: '',
  end_date: '',
  region: '',
  partner: '',
  budget: '',
  image: '',
  images: [] as string[],
  pdf_urls: ['', ''],
  category: categories[0],
  progress: 0,
  published: true,
})

const saving = ref(false)

const projectId = String(route.params.id)
const { data: existing, pending: loadingExisting, error: loadError } = useAdminData(
  projectId === 'new' ? 'admin-project-new' : `admin-project-${projectId}`,
  () => (projectId === 'new' ? Promise.resolve(null) : fetchById(Number(projectId))),
)

watch(existing, (row) => {
  if (!row) return
  Object.assign(form, {
    slug: row.slug,
    title: row.title,
    description: row.description,
    bodyText: arrayToLines(row.body),
    highlightsText: arrayToLines(row.highlights),
    status: row.status,
    start_date: row.start_date,
    end_date: row.end_date,
    region: row.region,
    partner: row.partner,
    budget: row.budget,
    image: row.image,
    images: [...(row.images ?? [])],
    pdf_urls: [
      row.pdf_urls?.[0] ?? row.pdf_url ?? '',
      row.pdf_urls?.[1] ?? '',
    ],
    category: row.category,
    progress: row.progress,
    published: row.published,
  })
}, { immediate: true })

watch(() => form.title, (title) => {
  if (isNew.value && title) {
    form.slug = slugify(title)
  }
})

async function save() {
  saving.value = true
  try {
    const pdfUrls = form.pdf_urls.map(url => url.trim()).filter(Boolean)
    const payload = {
      slug: form.slug.trim(),
      title: form.title.trim(),
      description: form.description.trim(),
      body: linesToArray(form.bodyText),
      highlights: linesToArray(form.highlightsText),
      status: form.status,
      start_date: form.start_date,
      end_date: form.end_date,
      region: form.region.trim(),
      partner: form.partner.trim(),
      budget: form.budget.trim(),
      image: form.image.trim(),
      images: form.images.filter(Boolean),
      pdf_url: pdfUrls[0] ?? '',
      pdf_urls: pdfUrls,
      category: form.category,
      progress: Number(form.progress),
      published: form.published,
    }

    if (isNew.value) {
      await create(payload)
      toast.add({ title: 'Project created', color: 'success' })
    }
    else {
      await update(Number(route.params.id), payload)
      toast.add({ title: 'Project updated', color: 'success' })
    }
    await navigateTo('/admin/projects')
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
    <div class="mb-6 flex items-center gap-3">
      <NuxtLink to="/admin/projects" class="text-sm text-neutral-500 hover:text-neutral-900">
        ← Projects
      </NuxtLink>
    </div>

    <h1 class="text-2xl font-semibold text-neutral-900">{{ pageTitle }}</h1>

    <p v-if="!isNew && loadingExisting" class="mt-4 text-sm text-neutral-500">
      Loading…
    </p>
    <div
      v-else-if="!isNew && loadError"
      class="mt-4 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      {{ loadError.message }}
    </div>

    <form v-else class="mt-8 space-y-5" @submit.prevent="save">
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Title *</label>
        <UInput v-model="form.title" required class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Slug *</label>
        <UInput v-model="form.slug" required class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Description *</label>
        <UTextarea v-model="form.description" required :rows="3" class="w-full" />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Category</label>
          <select v-model="form.category" class="w-full border border-neutral-200 px-3 py-2 text-sm">
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Status</label>
          <select v-model="form.status" class="w-full border border-neutral-200 px-3 py-2 text-sm">
            <option v-for="s in statuses" :key="s.value" :value="s.value">{{ s.label }}</option>
          </select>
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Start date *</label>
          <UInput v-model="form.start_date" type="date" required class="w-full" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">End date *</label>
          <UInput v-model="form.end_date" type="date" required class="w-full" />
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Region</label>
          <UInput v-model="form.region" class="w-full" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Partner</label>
          <UInput v-model="form.partner" class="w-full" />
        </div>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Budget</label>
          <UInput v-model="form.budget" class="w-full" />
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Progress (%)</label>
          <UInput v-model.number="form.progress" type="number" min="0" max="100" class="w-full" />
        </div>
      </div>
      <AdminImageUpload v-model="form.image" folder="projects" label="Main image" />
      <AdminGalleryUpload v-model="form.images" folder="projects" label="Gallery (extra images)" />
      <div class="grid gap-5 sm:grid-cols-2">
        <AdminFileUpload v-model="form.pdf_urls[0]" label="Project PDF 1" />
        <AdminFileUpload v-model="form.pdf_urls[1]" label="Project PDF 2" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Body (one paragraph per line)</label>
        <UTextarea v-model="form.bodyText" :rows="5" class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Highlights (one per line)</label>
        <UTextarea v-model="form.highlightsText" :rows="4" class="w-full" />
      </div>
      <label class="flex items-center gap-2 text-sm text-neutral-700">
        <input v-model="form.published" type="checkbox" class="rounded">
        Published (visible on site)
      </label>
      <div class="flex gap-3 pt-2">
        <UButton type="submit" color="neutral" :loading="saving">
          Save
        </UButton>
        <UButton to="/admin/projects" variant="outline" color="neutral">
          Cancel
        </UButton>
      </div>
    </form>
  </div>
</template>
