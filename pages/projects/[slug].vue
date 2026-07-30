<script setup lang="ts">
definePageMeta({
  key: (route) => `project-${route.params.slug}`,
})

const route = useRoute()
const slug = String(route.params.slug || '')
const { fetchBySlug, fetchAll } = useProjects()

const { data: project } = await useAsyncData(`project-${slug}`, () => fetchBySlug(slug))

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const { data: allProjects } = await useAsyncData('projects-related', () => fetchAll())

const statusLabel: Record<string, string> = {
  active: 'Active',
  completed: 'Completed',
  planning: 'Planning',
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const relatedProjects = computed(() =>
  (allProjects.value ?? [])
    .filter((p) => p.slug !== project.value!.slug && p.category === project.value!.category)
    .slice(0, 3),
)

const projectPdfUrls = computed(() => {
  const urls = project.value?.pdfUrls?.filter(Boolean) ?? []
  if (urls.length) return urls
  return project.value?.pdfUrl ? [project.value.pdfUrl] : []
})

useHead({
  title: `${project.value.title} · Impect`,
  meta: [{ name: 'description', content: project.value.description }],
})
</script>

<template>
  <article v-if="project" class="page-detail min-h-[60vh]">
    <header class="border-b border-neutral-200/80 bg-transparent py-10 sm:py-14">
      <div class="container max-w-3xl">
        <p class="section-eyebrow mb-3 text-neutral-500">
          Project
        </p>
        <div class="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          <span class="inline-block bg-neutral-100 px-2 py-1 font-medium text-neutral-800">
            {{ statusLabel[project.status] }}
          </span>
          <span aria-hidden="true">·</span>
          <span>{{ project.category }}</span>
          <span aria-hidden="true">·</span>
          <span>{{ project.partner }}</span>
        </div>
        <h1 class="mt-3 text-balance text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl md:text-4xl">
          {{ project.title }}
        </h1>
        <p class="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-neutral-600">
          {{ project.description }}
        </p>
      </div>
    </header>

    <div class="container max-w-3xl py-10 sm:py-12">
      <figure class="overflow-hidden border border-neutral-200/90">
        <img
          :src="project.image"
          :alt="project.title"
          class="aspect-[16/9] w-full object-cover"
          width="1200"
          height="675"
        >
      </figure>

      <dl class="mt-10 grid gap-4 border border-neutral-200/90 bg-white p-5 text-sm sm:grid-cols-2">
        <div>
          <dt class="text-neutral-500">
            Duration
          </dt>
          <dd class="mt-1 font-medium text-neutral-900">
            {{ formatDate(project.startDate) }} — {{ formatDate(project.endDate) }}
          </dd>
        </div>
        <div>
          <dt class="text-neutral-500">
            Region
          </dt>
          <dd class="mt-1 font-medium text-neutral-900">
            {{ project.region }}
          </dd>
        </div>
        <div>
          <dt class="text-neutral-500">
            Budget
          </dt>
          <dd class="mt-1 font-medium text-neutral-900">
            {{ project.budget }}
          </dd>
        </div>
        <div>
          <dt class="text-neutral-500">
            Partner
          </dt>
          <dd class="mt-1 font-medium text-neutral-900">
            {{ project.partner }}
          </dd>
        </div>
      </dl>

      <div class="mt-8">
        <div class="mb-2 flex items-center justify-between text-sm">
          <span class="font-medium text-neutral-900">Progress</span>
          <span class="text-neutral-600">{{ project.progress }}%</span>
        </div>
        <div class="h-1.5 w-full overflow-hidden bg-neutral-100">
          <div
            class="h-full bg-neutral-900 transition-all"
            :style="{ width: `${project.progress}%` }"
          />
        </div>
      </div>

      <div class="mt-10">
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          About this project
        </h2>
        <div class="mt-4 space-y-6 text-base leading-relaxed text-neutral-700">
          <p
            v-for="(para, i) in project.body"
            :key="i"
          >
            {{ para }}
          </p>
        </div>
        <a
          v-if="projectPdfUrls[0]"
          :href="projectPdfUrls[0]"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-6 inline-flex min-h-11 items-center justify-center bg-neutral-900 px-5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Download project PDF 1
        </a>
      </div>

      <div class="mt-10">
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Key outcomes
        </h2>
        <ul class="mt-4 list-inside list-disc space-y-2 text-neutral-700">
          <li
            v-for="h in project.highlights"
            :key="h"
          >
            {{ h }}
          </li>
        </ul>
        <a
          v-if="projectPdfUrls[1]"
          :href="projectPdfUrls[1]"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-6 inline-flex min-h-11 items-center justify-center border border-neutral-900 px-5 text-sm font-medium text-neutral-900 transition hover:bg-neutral-900 hover:text-white"
        >
          Download project PDF 2
        </a>
      </div>

      <section
        v-if="relatedProjects.length"
        class="mt-14 border-t border-neutral-200 pt-10"
      >
        <h2 class="text-sm font-semibold uppercase tracking-widest text-neutral-500">
          Related projects
        </h2>
        <ul class="mt-6 grid gap-4 sm:grid-cols-3">
          <li
            v-for="item in relatedProjects"
            :key="item.slug"
          >
            <NuxtLink
              :to="`/projects/${item.slug}`"
              class="group block border border-neutral-200/90 bg-white p-4 transition hover:border-neutral-900/30"
            >
              <p class="text-xs text-neutral-500">
                {{ statusLabel[item.status] }}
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
          to="/projects"
          class="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
        >
          ← All projects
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
