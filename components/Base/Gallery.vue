<script setup lang="ts">
const props = defineProps<{
  image?: string
  images?: string[]
  title: string
}>()

// Main image first, then the extra gallery images, without duplicates
const allImages = computed(() => [
  ...new Set([props.image, ...(props.images ?? [])].filter((src): src is string => Boolean(src))),
])
const hasGallery = computed(() => allImages.value.length > 1)

const lightboxIndex = ref<number | null>(null)

function openLightbox(index: number) {
  lightboxIndex.value = index
}

function closeLightbox() {
  lightboxIndex.value = null
}

function stepLightbox(step: number) {
  if (lightboxIndex.value === null) return
  const total = allImages.value.length
  lightboxIndex.value = (lightboxIndex.value + step + total) % total
}

function onKeydown(e: KeyboardEvent) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowRight') stepLightbox(1)
  else if (e.key === 'ArrowLeft') stepLightbox(-1)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div v-if="allImages.length">
    <figure
      class="overflow-hidden border border-neutral-200/90"
      :class="{ 'cursor-zoom-in': hasGallery }"
      @click="hasGallery && openLightbox(0)"
    >
      <img
        :src="allImages[0]"
        :alt="title"
        class="aspect-[16/9] w-full object-cover"
        width="1200"
        height="675"
      >
    </figure>

    <ul v-if="hasGallery" class="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4" aria-label="Gallery">
      <li v-for="(src, i) in allImages" :key="src">
        <button
          type="button"
          class="block w-full cursor-pointer overflow-hidden border border-neutral-200/90 transition hover:opacity-80 focus-visible:outline-2 focus-visible:outline-neutral-900"
          :aria-label="`Open image ${i + 1} of ${allImages.length}`"
          @click="openLightbox(i)"
        >
          <img
            :src="src"
            :alt="`${title}, image ${i + 1}`"
            class="aspect-[4/3] w-full object-cover"
            loading="lazy"
          >
        </button>
      </li>
    </ul>

    <Teleport to="body">
      <div
        v-if="lightboxIndex !== null"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
        role="dialog"
        aria-modal="true"
        :aria-label="`${title} gallery`"
        @click.self="closeLightbox"
      >
        <img
          :src="allImages[lightboxIndex]"
          :alt="`${title}, image ${lightboxIndex + 1}`"
          class="max-h-[85vh] max-w-full object-contain"
        >
        <button
          type="button"
          class="absolute right-3 top-3 flex h-11 w-11 cursor-pointer items-center justify-center text-3xl text-white/80 hover:text-white"
          aria-label="Close"
          @click="closeLightbox"
        >
          ×
        </button>
        <button
          type="button"
          class="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-4xl text-white/80 hover:text-white"
          aria-label="Previous image"
          @click="stepLightbox(-1)"
        >
          ‹
        </button>
        <button
          type="button"
          class="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center text-4xl text-white/80 hover:text-white"
          aria-label="Next image"
          @click="stepLightbox(1)"
        >
          ›
        </button>
        <p class="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
          {{ lightboxIndex + 1 }} / {{ allImages.length }}
        </p>
      </div>
    </Teleport>
  </div>
</template>
