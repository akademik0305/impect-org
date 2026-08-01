<script setup lang="ts">
definePageMeta({
  key: (route) => `event-${route.params.slug}`,
})

const route = useRoute()
const slug = String(route.params.slug || '')
const { fetchBySlug, fetchAll } = usePublications()

const { data: event } = await useAsyncData(`event-${slug}`, () => fetchBySlug(slug))

if (!event.value) {
  throw createError({ statusCode: 404, statusMessage: 'Event not found' })
}

const { data: allEvents } = await useAsyncData('events-related', () => fetchAll())

const typeLabels: Record<string, string> = {
  policy_contribution: 'Policy contribution',
  report: 'Report',
  policy_brief: 'Policy brief',
  study: 'Study',
  analysis: 'Analysis',
  working_paper: 'Working paper',
}

function formatDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const relatedEvents = computed(() =>
  (allEvents.value ?? [])
    .filter((item) => item.slug !== event.value!.slug && item.category === event.value!.category)
    .slice(0, 3),
)

const eventPdfUrls = computed(() => {
  const urls = event.value?.pdfUrls?.filter(Boolean) ?? []
  if (urls.length) return urls
  const legacy = event.value?.downloadUrl
  return legacy && legacy !== '#' ? [legacy] : []
})

useHead({
  title: `${event.value.title} · Impect`,
  meta: [{ name: 'description', content: event.value.abstract }],
})
</script>

<template>
  <article v-if="event" class="page-detail min-h-[60vh]">
    <header class="border-b border-neutral-200/80 bg-transparent py-10 sm:py-14">
      <div class="container max-w-3xl">
        <p class="section-eyebrow mb-3 text-neutral-500">
          Event
        </p>
        <div class="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          <span class="inline-block bg-neutral-100 px-2 py-1 font-medium text-neutral-800">
            {{ typeLabels[event.pubType] || event.pubType }}
          </span>
          <span aria-hidden="true">·</span>
          <span>{{ event.category }}</span>
          <span aria-hidden="true">·</span>
          <time :datetime="event.date">{{ formatDate(event.date) }}</time>
        </div>
        <h1 class="mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl md:text-4xl">
          {{ event.title }}
        </h1>
        <p class="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600">
          {{ event.abstract }}
        </p>
        <p v-if="event.authors?.length" class="mt-4 text-sm text-neutral-600">
          {{ event.authors.join(' · ') }}
        </p>
        <div v-if="event.tags?.length" class="mt-4 flex flex-wrap gap-2">
          <span
            v-for="tag in event.tags"
            :key="tag"
            class="border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs text-neutral-600"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </header>

    <div class="container max-w-3xl py-10 sm:py-12">
      <figure v-if="event.image" class="overflow-hidden border border-neutral-200/90">
        <img
          :src="event.image"
          :alt="event.title"
          class="aspect-[16/9] w-full object-cover"
          width="1200"
          height="675"
        >
      </figure>

      <div class="mt-10">
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          About this event
        </h2>
        <div v-if="event.body?.length" class="mt-4 space-y-6 text-base leading-relaxed text-neutral-700">
          <p v-for="(para, i) in event.body" :key="i">
            {{ para }}
          </p>
        </div>
        <a
          v-if="eventPdfUrls[0]"
          :href="eventPdfUrls[0]"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-6 inline-flex min-h-11 items-center justify-center bg-neutral-900 px-5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Download event PDF 1
        </a>
      </div>

      <div v-if="eventPdfUrls[1]" class="mt-10">
        <a
          :href="eventPdfUrls[1]"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center justify-center border border-neutral-900 px-5 text-sm font-medium text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
        >
          Download event PDF 2
        </a>
      </div>

      <section
        v-if="relatedEvents.length"
        class="mt-14 border-t border-neutral-200 pt-10"
      >
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Related events
        </h2>
        <ul class="mt-6 grid gap-4 sm:grid-cols-3">
          <li v-for="item in relatedEvents" :key="item.slug">
            <NuxtLink
              :to="`/events/${item.slug}`"
              class="group block border border-neutral-200/90 bg-white p-4 transition hover:border-neutral-900/30"
            >
              <p class="text-xs text-neutral-500">
                {{ typeLabels[item.pubType] || item.pubType }}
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
          to="/events"
          class="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
        >
          ← All events
        </NuxtLink>
        <NuxtLink
          to="/about#contact"
          class="inline-flex min-h-10 items-center justify-center border border-neutral-900 px-5 text-sm font-medium text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
        >
          Contact us
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.page-detail {
  min-height: 60vh;
}
</style>
