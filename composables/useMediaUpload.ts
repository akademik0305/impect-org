const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const PDF_TYPES = ['application/pdf']

export function useMediaUpload() {
  async function uploadImage(file: File, folder: 'projects' | 'publications' | 'team') {
    await ensureAuthSession()

    if (!IMAGE_TYPES.includes(file.type)) {
      throw new Error('Faqat JPG, PNG, WebP yoki GIF yuklash mumkin')
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Rasm hajmi 5 MB dan oshmasligi kerak')
    }

    const form = new FormData()
    form.append('file', file)
    form.append('folder', folder)

    const { url } = await $fetch<{ url: string }>('/api/upload', {
      method: 'POST',
      body: form,
      credentials: 'include',
    })
    return url
  }

  async function uploadPdf(file: File) {
    await ensureAuthSession()

    if (!PDF_TYPES.includes(file.type)) {
      throw new Error('Faqat PDF fayl yuklash mumkin')
    }
    if (file.size > 20 * 1024 * 1024) {
      throw new Error('PDF hajmi 20 MB dan oshmasligi kerak')
    }

    const form = new FormData()
    form.append('file', file)
    form.append('folder', 'documents')

    const { url } = await $fetch<{ url: string }>('/api/upload', {
      method: 'POST',
      body: form,
      credentials: 'include',
    })
    return url
  }

  return { uploadImage, uploadPdf }
}
