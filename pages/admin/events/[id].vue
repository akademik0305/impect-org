<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const route = useRoute()
const toast = useToast()
const { fetchById, create, update } = usePublications()

const isNew = computed(() => route.params.id === 'new')
const pageTitle = computed(() => (isNew.value ? 'New event' : 'Edit event'))

const categories = [
  'Economy',
  'Technology',
  'Environment',
  'Education',
  'Health',
  'Agriculture',
  'Social policy',
  'Urban planning',
]

const pubTypes = [
  { value: 'policy_contribution', label: 'Policy contribution' },
  { value: 'report', label: 'Report' },
  { value: 'policy_brief', label: 'Policy brief' },
  { value: 'study', label: 'Study' },
  { value: 'analysis', label: 'Analysis' },
  { value: 'working_paper', label: 'Working paper' },
]

const form = reactive({
  slug: '',
  title: '',
  authorsText: '',
  abstract: '',
  bodyText: '',
  category: categories[0],
  date: '',
  featured: false,
  image: '',
  images: [] as string[],
  pub_type: 'report',
  pdf_urls: ['', ''],
  tagsText: '',
  published: true,
})

const saving = ref(false)

const eventId = String(route.params.id)
const { data: existing, pending: loadingExisting, error: loadError } = useAdminData(
  eventId === 'new' ? 'admin-event-new' : `admin-event-${eventId}`,
  () => (eventId === 'new' ? Promise.resolve(null) : fetchById(Number(eventId))),
)

watch(existing, (row) => {
  if (!row) return
  Object.assign(form, {
    slug: row.slug,
    title: row.title,
    authorsText: arrayToLines(row.authors),
    abstract: row.abstract,
    bodyText: arrayToLines(row.body),
    category: row.category,
    date: row.date,
    featured: row.featured,
    image: row.image,
    images: [...(row.images ?? [])],
    pub_type: row.pub_type,
    pdf_urls: [
      row.pdf_urls?.[0] ?? (row.download_url && row.download_url !== '#' ? row.download_url : '') ?? '',
      row.pdf_urls?.[1] ?? '',
    ],
    tagsText: arrayToLines(row.tags),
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
      authors: linesToArray(form.authorsText),
      abstract: form.abstract.trim(),
      body: linesToArray(form.bodyText),
      category: form.category,
      date: form.date,
      featured: form.featured,
      image: form.image.trim(),
      images: form.images.filter(Boolean),
      pub_type: form.pub_type,
      download_url: pdfUrls[0] ?? '',
      pdf_urls: pdfUrls,
      tags: linesToArray(form.tagsText),
      published: form.published,
    }

    if (isNew.value) {
      await create(payload)
      toast.add({ title: 'Event created', color: 'success' })
    }
    else {
      await update(Number(route.params.id), payload)
      toast.add({ title: 'Event updated', color: 'success' })
    }
    await navigateTo('/admin/events')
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
      <NuxtLink to="/admin/events" class="text-sm text-neutral-500 hover:text-neutral-900">
        ← Events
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
        <label class="mb-1 block text-xs font-medium text-neutral-600">Authors (one per line)</label>
        <UTextarea v-model="form.authorsText" :rows="2" class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Abstract *</label>
        <UTextarea v-model="form.abstract" required :rows="3" class="w-full" />
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Category</label>
          <select v-model="form.category" class="w-full border border-neutral-200 px-3 py-2 text-sm">
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-xs font-medium text-neutral-600">Type</label>
          <select v-model="form.pub_type" class="w-full border border-neutral-200 px-3 py-2 text-sm">
            <option v-for="t in pubTypes" :key="t.value" :value="t.value">{{ t.label }}</option>
          </select>
        </div>
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Date *</label>
        <UInput v-model="form.date" type="date" required class="w-full" />
      </div>
      <AdminImageUpload v-model="form.image" folder="publications" label="Main image" />
      <AdminGalleryUpload v-model="form.images" folder="publications" label="Gallery (extra images)" />
      <div class="grid gap-5 sm:grid-cols-2">
        <AdminFileUpload v-model="form.pdf_urls[0]" label="Event PDF 1" />
        <AdminFileUpload v-model="form.pdf_urls[1]" label="Event PDF 2" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Body (one paragraph per line)</label>
        <UTextarea v-model="form.bodyText" :rows="5" class="w-full" />
      </div>
      <div>
        <label class="mb-1 block text-xs font-medium text-neutral-600">Tags (one per line)</label>
        <UTextarea v-model="form.tagsText" :rows="3" class="w-full" />
      </div>
      <div class="flex flex-wrap gap-6">
        <label class="flex items-center gap-2 text-sm text-neutral-700">
          <input v-model="form.featured" type="checkbox" class="rounded">
          Featured
        </label>
        <label class="flex items-center gap-2 text-sm text-neutral-700">
          <input v-model="form.published" type="checkbox" class="rounded">
          Published (visible on site)
        </label>
      </div>
      <div class="flex gap-3 pt-2">
        <UButton type="submit" color="neutral" :loading="saving">
          Save
        </UButton>
        <UButton to="/admin/events" variant="outline" color="neutral">
          Cancel
        </UButton>
      </div>
    </form>
  </div>
</template>
