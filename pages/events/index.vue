<script setup lang="ts">
const { fetchAll } = usePublications()

const { data: events, pending } = await useAsyncData('events-list', () => fetchAll())

const categories = [
  'All',
  'Economy',
  'Technology',
  'Education',
  'Environment',
  'Health',
  'Agriculture',
  'Social policy',
  'Urban planning',
]

const types = [
  'All',
  'policy_contribution',
  'report',
  'policy_brief',
  'study',
  'analysis',
  'working_paper',
]

const typeLabels: Record<string, string> = {
  policy_contribution: 'Policy contribution',
  report: 'Report',
  policy_brief: 'Policy brief',
  study: 'Study',
  analysis: 'Analysis',
  working_paper: 'Working paper',
}

const selectedCategory = ref('All')
const selectedType = ref('All')
const searchQuery = ref('')

const filteredEvents = computed(() => {
  let list = events.value ?? []
  if (selectedCategory.value !== 'All') {
    list = list.filter((e) => e.category === selectedCategory.value)
  }
  if (selectedType.value !== 'All') {
    list = list.filter((e) => e.pubType === selectedType.value)
  }
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      (e) =>
        e.title.toLowerCase().includes(q)
        || e.abstract.toLowerCase().includes(q)
        || e.authors.some((a) => a.toLowerCase().includes(q))
        || e.tags.some((t) => t.toLowerCase().includes(q)),
    )
  }
  return [...list].sort((a, b) => a.date.localeCompare(b.date))
})

const featuredEvents = computed(() => (events.value ?? []).filter((e) => e.featured))

function eventTime(date: string) {
  return new Date(`${date}T12:00:00`).getTime()
}

const todayStart = computed(() => new Date(new Date().toDateString()).getTime())

const upcomingEvents = computed(() =>
  filteredEvents.value.filter((e) => eventTime(e.date) >= todayStart.value),
)

const pastEvents = computed(() =>
  filteredEvents.value.filter((e) => eventTime(e.date) < todayStart.value),
)

const allEventsSorted = computed(() =>
  [...filteredEvents.value].sort((a, b) => b.date.localeCompare(a.date)),
)

function formatDate(dateString: string) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function typeLabel(value: string) {
  return typeLabels[value] || value
}
</script>

<template>
  <div>
    <header class="border-b border-neutral-200/90 bg-transparent py-12 sm:py-16">
      <div class="container max-w-2xl">
        <h1 class="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          Events
        </h1>
        <p class="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
          Forums, seminars, and meetings — details on each event page.
        </p>
      </div>
    </header>

    <section v-if="featuredEvents.length" class="py-12 sm:py-16">
      <div class="container">
        <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Featured
        </h2>
        <div class="mt-6 grid gap-6 md:grid-cols-2">
          <NuxtLink
            v-for="event in featuredEvents"
            :key="event.id"
            :to="`/events/${event.slug}`"
            class="group border border-neutral-200/90 bg-white transition hover:border-neutral-900/30 hover:shadow-md"
          >
            <div class="aspect-[2/1] overflow-hidden md:aspect-[16/9]">
              <img
                :src="event.image"
                :alt="event.title"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                width="900"
                height="450"
              >
            </div>
            <div class="p-5">
              <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
                <span>{{ event.category }}</span>
                <span>{{ typeLabel(event.pubType) }}</span>
              </div>
              <h3 class="mt-2 text-lg font-medium text-neutral-900 group-hover:underline">
                {{ event.title }}
              </h3>
              <p class="mt-2 line-clamp-2 text-sm text-neutral-600">
                {{ event.abstract }}
              </p>
              <p class="mt-3 text-xs text-neutral-500">
                {{ formatDate(event.date) }}
                <span v-if="event.authors.length"> · {{ event.authors.join(', ') }}</span>
              </p>
              <span class="mt-4 inline-flex min-h-10 items-center justify-center bg-neutral-900 px-4 text-sm font-medium text-white transition group-hover:bg-neutral-800">
                Read more
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="border-t border-neutral-200/80 py-8">
      <div class="container">
        <div class="flex flex-col gap-3 lg:flex-row lg:flex-wrap">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search..."
            class="min-h-10 w-full border border-neutral-200 bg-white px-3 text-sm focus:border-neutral-900 focus:outline-none lg:max-w-xs"
          >
          <select
            v-model="selectedCategory"
            class="min-h-10 w-full border border-neutral-200 bg-white px-3 text-sm focus:border-neutral-900 focus:outline-none lg:w-48"
          >
            <option v-for="c in categories" :key="c" :value="c">
              {{ c }}
            </option>
          </select>
          <select
            v-model="selectedType"
            class="min-h-10 w-full border border-neutral-200 bg-white px-3 text-sm focus:border-neutral-900 focus:outline-none lg:w-48"
          >
            <option v-for="t in types" :key="t" :value="t">
              {{ t === 'All' ? 'All' : typeLabel(t) }}
            </option>
          </select>
        </div>
      </div>
    </section>

    <section class="py-12 sm:py-16">
      <div class="container">
        <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          {{ upcomingEvents.length ? 'Upcoming' : 'All events' }}
        </h2>
        <p v-if="pending" class="mt-6 text-sm text-neutral-500">
          Loading events…
        </p>
        <p v-else-if="!allEventsSorted.length" class="mt-6 text-sm text-neutral-500">
          No events yet.
        </p>
        <div v-else class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="event in (upcomingEvents.length ? upcomingEvents : allEventsSorted)"
            :key="event.id"
            :to="`/events/${event.slug}`"
            class="group flex flex-col border border-neutral-200/90 bg-white transition hover:border-neutral-900/30 hover:shadow-md"
          >
            <div class="aspect-[16/10] overflow-hidden">
              <img
                :src="event.image"
                :alt="event.title"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                width="640"
                height="400"
              >
            </div>
            <div class="flex flex-1 flex-col p-5">
              <div class="flex justify-between text-xs text-neutral-500">
                <span>{{ event.category }}</span>
                <span>{{ typeLabel(event.pubType) }}</span>
              </div>
              <h3 class="mt-2 text-base font-medium text-neutral-900 group-hover:underline">
                {{ event.title }}
              </h3>
              <p class="mt-2 line-clamp-2 flex-1 text-sm text-neutral-600">
                {{ event.abstract }}
              </p>
              <p class="mt-3 text-xs text-neutral-500">
                {{ formatDate(event.date) }}
              </p>
              <span class="mt-4 inline-flex min-h-10 items-center justify-center border border-neutral-900 px-4 text-sm font-medium text-neutral-900 transition group-hover:bg-neutral-900 group-hover:text-white">
                Read more
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section v-if="upcomingEvents.length && pastEvents.length" class="border-t border-neutral-200/80 py-12 sm:py-16">
      <div class="container">
        <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Past
        </h2>
        <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="event in pastEvents"
            :key="event.id"
            :to="`/events/${event.slug}`"
            class="group border border-neutral-200/60 bg-neutral-50/80 transition hover:border-neutral-900/30"
          >
            <div class="aspect-[16/10] overflow-hidden opacity-90">
              <img
                :src="event.image"
                :alt="event.title"
                class="h-full w-full object-cover grayscale"
                width="640"
                height="400"
              >
            </div>
            <div class="p-5">
              <h3 class="text-base font-medium text-neutral-800 group-hover:underline">
                {{ event.title }}
              </h3>
              <p class="mt-2 text-xs text-neutral-500">
                {{ formatDate(event.date) }}
              </p>
              <span class="mt-4 inline-block text-sm font-medium text-neutral-800 underline-offset-4 group-hover:underline">
                Materials
              </span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
