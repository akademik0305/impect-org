<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  label?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { uploadPdf } = useMediaUpload()
const toast = useToast()
const uploading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

const fileName = computed(() => props.modelValue.split('/').pop() ?? '')

async function onFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  uploading.value = true
  try {
    const url = await uploadPdf(file)
    emit('update:modelValue', url)
    toast.add({ title: 'PDF yuklandi', color: 'success' })
  }
  catch (e: unknown) {
    toast.add({
      title: 'Yuklash xatosi',
      description: e instanceof Error ? e.message : 'Noma\'lum xato',
      color: 'error',
    })
  }
  finally {
    uploading.value = false
    input.value = ''
  }
}

function openPicker() {
  fileInput.value?.click()
}

function clear() {
  emit('update:modelValue', '')
}
</script>

<template>
  <div>
    <label class="mb-2 block text-xs font-medium text-neutral-600">
      {{ label ?? 'PDF fayl' }}
    </label>

    <div class="border border-neutral-200 bg-white p-3">
      <a
        v-if="modelValue"
        :href="modelValue"
        target="_blank"
        rel="noopener noreferrer"
        class="flex items-center gap-3 border border-neutral-200 bg-neutral-50 p-3 transition hover:border-neutral-900/30"
      >
        <span class="shrink-0 bg-neutral-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
          PDF
        </span>
        <span class="truncate text-sm text-neutral-700">{{ fileName }}</span>
      </a>
      <div
        v-else
        class="flex h-16 items-center justify-center border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-500"
      >
        PDF tanlanmagan
      </div>

      <input
        ref="fileInput"
        type="file"
        accept="application/pdf"
        class="hidden"
        @change="onFileSelect"
      >

      <div class="mt-3 flex flex-wrap items-center gap-2">
        <UButton
          type="button"
          size="sm"
          color="neutral"
          variant="outline"
          :loading="uploading"
          @click="openPicker"
        >
          {{ modelValue ? 'Almashtirish' : 'PDF yuklash' }}
        </UButton>
        <UButton
          v-if="modelValue && !uploading"
          type="button"
          size="sm"
          color="neutral"
          variant="ghost"
          @click="clear"
        >
          O'chirish
        </UButton>
      </div>
    </div>
  </div>
</template>
