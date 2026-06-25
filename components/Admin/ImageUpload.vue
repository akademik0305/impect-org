<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  folder: 'projects' | 'publications'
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
</script>

<template>
  <div class="space-y-3">
    <label class="block text-xs font-medium text-neutral-600">
      {{ label ?? 'Rasm' }}
    </label>

    <div
      v-if="modelValue"
      class="overflow-hidden border border-neutral-200 bg-neutral-50"
    >
      <img
        :src="modelValue"
        alt="Preview"
        class="aspect-[16/10] w-full max-h-48 object-cover"
      >
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <input
        ref="fileInput"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        class="hidden"
        @change="onFileSelect"
      >
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        :loading="uploading"
        @click="openPicker"
      >
        Kompyuterdan yuklash
      </UButton>
      <span v-if="uploading" class="text-xs text-neutral-500">Yuklanmoqda…</span>
    </div>

    <div>
      <label class="mb-1 block text-xs text-neutral-500">yoki URL kiriting</label>
      <UInput
        :model-value="modelValue"
        placeholder="https://..."
        class="w-full"
        @update:model-value="emit('update:modelValue', $event)"
      />
    </div>
  </div>
</template>
