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
  return new Date(value).toLocaleDateString('en-GB', {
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

useHead({
  title: `${event.value.title} · Impect`,
  meta: [{ name: 'description', content: event.value.abstract }],
})
</script>

<template>
  <article v-if="event" class="page-detail min-h-[60vh]">
    <header class="border-b border-neutral-200/80 bg-transparent py-10 sm:py-14">
      <div class="container max-w-3xl">
        <p class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-neutral-500">
          {{ typeLabels[event.pubType] || event.pubType }} · {{ event.category }}
        </p>
        <h1 class="mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl md:text-4xl">
          {{ event.title }}
        </h1>
        <p class="mt-4 text-base leading-relaxed text-neutral-600">
          {{ event.abstract }}
        </p>
        <ul class="mt-6 space-y-2 text-sm text-neutral-600">
          <li>{{ formatDate(event.date) }}</li>
          <li v-if="event.authors.length">
            {{ event.authors.join(' · ') }}
          </li>
        </ul>
        <div v-if="event.tags.length" class="mt-4 flex flex-wrap gap-2">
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
      <figure class="overflow-hidden border border-neutral-200/90">
        <img
          :src="event.image"
          :alt="event.title"
          class="aspect-[16/9] w-full object-cover"
          width="1200"
          height="675"
        >
      </figure>

      <div class="mt-10 space-y-6 text-base leading-relaxed text-neutral-700">
        <p v-for="(para, i) in event.body" :key="i">
          {{ para }}
        </p>
      </div>

      <div
        v-if="relatedEvents.length"
        class="mt-12 border-t border-neutral-200 pt-8"
      >
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Related events
        </h2>
        <ul class="mt-4 space-y-3">
          <li v-for="item in relatedEvents" :key="item.slug">
            <NuxtLink
              :to="`/events/${item.slug}`"
              class="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              {{ item.title }}
            </NuxtLink>
          </li>
        </ul>
      </div>

      <div class="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <NuxtLink to="/events" class="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline">
          ← All events
        </NuxtLink>
        <a
          v-if="event.downloadUrl && event.downloadUrl !== '#'"
          :href="event.downloadUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-10 items-center justify-center bg-neutral-900 px-6 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Open link
        </a>
      </div>
    </div>
  </article>
</template>
