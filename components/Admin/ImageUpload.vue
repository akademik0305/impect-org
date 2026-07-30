<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  folder: 'projects' | 'publications' | 'team'
  label?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { uploadImage } = useMediaUpload()
const toast = useToast()
const uploading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

async function onFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  uploading.value = true
  try {
    const url = await uploadImage(file, props.folder)
    emit('update:modelValue', url)
    toast.add({ title: 'Rasm yuklandi', color: 'success' })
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
      {{ label ?? 'Rasm' }}
    </label>

    <div class="border border-neutral-200 bg-white p-3">
      <div
        v-if="modelValue"
        class="overflow-hidden border border-neutral-200 bg-neutral-50"
      >
        <img
          :src="modelValue"
          alt="Preview"
          class="aspect-[16/10] max-h-48 w-full object-cover"
        >
      </div>
      <div
        v-else
        class="flex h-32 items-center justify-center border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-500"
      >
        Rasm tanlanmagan
      </div>

      <input
        ref="fileInput"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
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
          {{ modelValue ? 'Almashtirish' : 'Kompyuterdan yuklash' }}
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
