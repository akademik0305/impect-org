const BUCKET = 'media'

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const PDF_TYPES = ['application/pdf']

export function useMediaUpload() {
  const client = useSupabaseClient()

  async function uploadImage(file: File, folder: 'projects' | 'publications') {
    await ensureAuthSession()

    if (!IMAGE_TYPES.includes(file.type)) {
      throw new Error('Faqat JPG, PNG, WebP yoki GIF yuklash mumkin')
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Rasm hajmi 5 MB dan oshmasligi kerak')
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const path = `${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`

    const { error } = await client.storage.from(BUCKET).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
    })
    if (error) throw error

    const { data } = client.storage.from(BUCKET).getPublicUrl(path)
    return data.publicUrl
  }

  async function uploadPdf(file: File) {
    await ensureAuthSession()

    if (!PDF_TYPES.includes(file.type)) {
      throw new Error('Faqat PDF fayl yuklash mumkin')
    }
    if (file.size > 20 * 1024 * 1024) {
      throw new Error('PDF hajmi 20 MB dan oshmasligi kerak')
    }

    const path = `documents/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.pdf`

    const { error } = await client.storage.from(BUCKET).upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: 'application/pdf',
    })
    if (error) throw error

    const { data } = client.storage.from(BUCKET).getPublicUrl(path)
    return data.publicUrl
  }

  return { uploadImage, uploadPdf }
}
