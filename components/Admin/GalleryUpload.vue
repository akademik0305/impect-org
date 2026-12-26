<script setup lang="ts">
const props = defineProps<{
  modelValue: string[]
  folder: 'projects' | 'publications' | 'team'
  label?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const { uploadImage } = useMediaUpload()
const toast = useToast()
const uploading = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)

async function onFileSelect(event: Event) {
  const input = event.target as HTMLInputElement
  const files = Array.from(input.files ?? [])
  if (!files.length) return

  uploading.value = true
  const added: string[] = []
  try {
    // One by one, so a bad file does not drop the ones already uploaded
    for (const file of files) {
      try {
        added.push(await uploadImage(file, props.folder))
      }
      catch (e: unknown) {
        toast.add({
          title: `${file.name}: yuklash xatosi`,
          description: e instanceof Error ? e.message : 'Noma\'lum xato',
          color: 'error',
        })
      }
    }
    if (added.length) {
      emit('update:modelValue', [...props.modelValue, ...added])
      toast.add({ title: `${added.length} ta rasm yuklandi`, color: 'success' })
    }
  }
  finally {
    uploading.value = false
    input.value = ''
  }
}

function remove(index: number) {
  emit('update:modelValue', props.modelValue.filter((_, i) => i !== index))
}

function move(index: number, step: -1 | 1) {
  const target = index + step
  if (target < 0 || target >= props.modelValue.length) return
  const next = [...props.modelValue]
  ;[next[index], next[target]] = [next[target], next[index]]
  emit('update:modelValue', next)
}
</script>

<template>
  <div>
    <label class="mb-2 block text-xs font-medium text-neutral-600">
      {{ label ?? 'Gallery' }}
    </label>

    <div class="border border-neutral-200 bg-white p-3">
      <ul v-if="modelValue.length" class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <li
          v-for="(url, i) in modelValue"
          :key="url"
          class="border border-neutral-200 bg-neutral-50"
        >
          <img :src="url" :alt="`Gallery image ${i + 1}`" class="aspect-[4/3] w-full object-cover">
          <div class="flex items-center justify-between gap-1 p-1">
            <div class="flex gap-1">
              <UButton
                type="button" size="xs" color="neutral" variant="ghost"
                label="←" :disabled="i === 0" aria-label="Chapga surish"
                @click="move(i, -1)"
              />
              <UButton
                type="button" size="xs" color="neutral" variant="ghost"
                label="→" :disabled="i === modelValue.length - 1" aria-label="O'ngga surish"
                @click="move(i, 1)"
              />
            </div>
            <UButton
              type="button" size="xs" color="error" variant="ghost"
              label="O'chirish"
              @click="remove(i)"
            />
          </div>
        </li>
      </ul>
      <div
        v-else
        class="flex h-24 items-center justify-center border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-500"
      >
        Qo'shimcha rasmlar yo'q
      </div>

      <input
        ref="fileInput"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/gif"
        class="hidden"
        @change="onFileSelect"
      >

      <div class="mt-3">
        <UButton
          type="button" size="sm" color="neutral" variant="outline"
          :loading="uploading"
          @click="fileInput?.click()"
        >
          Rasmlar qo'shish
        </UButton>
        <span class="ml-2 text-xs text-neutral-500">Bir nechtasini birdaniga tanlash mumkin</span>
      </div>
    </div>
  </div>
</template>
