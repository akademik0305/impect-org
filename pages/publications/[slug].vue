<script setup lang="ts">
definePageMeta({
  key: (route) => `publication-${route.params.slug}`,
})

const route = useRoute()
const slug = String(route.params.slug || '')
const { fetchBySlug, fetchAll } = usePublications()

const { data: publication } = await useAsyncData(`publication-${slug}`, () => fetchBySlug(slug))

if (!publication.value) {
  throw createError({ statusCode: 404, statusMessage: 'Publication not found' })
}

const { data: allPublications } = await useAsyncData('publications-related', () => fetchAll())

const pubTypeLabels: Record<string, string> = {
  policy_contribution: 'Policy contribution',
  report: 'Report',
  policy_brief: 'Policy brief',
  study: 'Study',
  analysis: 'Analysis',
  working_paper: 'Working paper',
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const relatedPublications = computed(() =>
  (allPublications.value ?? [])
    .filter((p) => p.slug !== publication.value!.slug && p.category === publication.value!.category)
    .slice(0, 3),
)

useHead({
  title: `${publication.value.title} · Impect`,
  meta: [{ name: 'description', content: publication.value.abstract }],
})
</script>

<template>
  <article v-if="publication" class="page-detail min-h-[60vh]">
    <header class="border-b border-neutral-200/80 bg-transparent py-10 sm:py-14">
      <div class="container max-w-3xl">
        <p class="section-eyebrow mb-3 text-neutral-500">
          Publication
        </p>
        <div class="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          <span class="inline-block bg-neutral-100 px-2 py-1 font-medium text-neutral-800">
            {{ pubTypeLabels[publication.pubType] || publication.pubType }}
          </span>
          <span aria-hidden="true">·</span>
          <span>{{ publication.category }}</span>
          <span aria-hidden="true">·</span>
          <time :datetime="publication.date">{{ formatDate(publication.date) }}</time>
        </div>
        <h1 class="mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl md:text-4xl">
          {{ publication.title }}
        </h1>
        <p class="mt-4 text-sm text-neutral-600 sm:text-base">
          {{ publication.authors.join(' · ') }}
        </p>
        <div class="mt-6 flex flex-wrap gap-2">
          <span
            v-for="tag in publication.tags"
            :key="tag"
            class="border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs text-neutral-600"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </header>

    <div class="container max-w-3xl py-10 sm:py-12">
      <figure class="overflow-hidden border border-neutral-200/90">
        <img
          :src="publication.image"
          :alt="publication.title"
          class="aspect-[16/9] w-full object-cover"
          width="1200"
          height="675"
        >
      </figure>

      <p class="mt-10 text-lg leading-relaxed text-neutral-700">
        {{ publication.abstract }}
      </p>

      <div class="mt-10">
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Full text
        </h2>
        <div class="mt-4 space-y-6 text-base leading-relaxed text-neutral-700">
          <p
            v-for="(para, i) in publication.body"
            :key="i"
          >
            {{ para }}
          </p>
        </div>
      </div>

      <section
        v-if="relatedPublications.length"
        class="mt-14 border-t border-neutral-200 pt-10"
      >
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Related publications
        </h2>
        <ul class="mt-6 grid gap-4 sm:grid-cols-3">
          <li
            v-for="item in relatedPublications"
            :key="item.slug"
          >
            <NuxtLink
              :to="`/publications/${item.slug}`"
              class="group block border border-neutral-200/90 bg-white p-4 transition hover:border-neutral-900/30"
            >
              <p class="text-xs text-neutral-500">
                {{ item.category }}
              </p>
              <p class="mt-2 text-sm font-medium leading-snug text-neutral-900 group-hover:underline">
                {{ item.title }}
              </p>
            </NuxtLink>
          </li>
        </ul>
      </section>

      <div class="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <NuxtLink
          to="/publications"
          class="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
        >
          ← All publications
        </NuxtLink>
        <a
          v-if="publication.downloadUrl"
          :href="publication.downloadUrl"
          class="inline-flex min-h-10 items-center justify-center border border-neutral-900 px-5 text-sm font-medium text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
        >
          Download PDF
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.page-detail {
  min-height: 60vh;
}
</style>
