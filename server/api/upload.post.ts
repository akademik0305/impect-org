import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { createError, readMultipartFormData } from 'h3'
import { requireAdminSession } from '~/server/utils/adminAuth'
import { getUploadRootDir, isServerlessRuntime } from '~/server/utils/dataDir'

const IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
const PDF_TYPES = new Set(['application/pdf'])

function ensureTypeAllowed(fileType: string, folder: string, size: number) {
  if (folder === 'documents') {
    if (!PDF_TYPES.has(fileType)) {
      throw createError({ statusCode: 400, statusMessage: 'Faqat PDF fayl yuklash mumkin' })
    }
    if (size > 20 * 1024 * 1024) {
      throw createError({ statusCode: 400, statusMessage: 'PDF hajmi 20 MB dan oshmasligi kerak' })
    }
    return
  }

  if (!IMAGE_TYPES.has(fileType)) {
    throw createError({ statusCode: 400, statusMessage: 'Faqat JPG, PNG, WebP yoki GIF yuklash mumkin' })
  }
  if (size > 5 * 1024 * 1024) {
    throw createError({ statusCode: 400, statusMessage: 'Rasm hajmi 5 MB dan oshmasligi kerak' })
  }
}

function detectExtension(filename: string, type: string) {
  const explicitExt = filename.split('.').pop()?.toLowerCase()
  if (explicitExt) return explicitExt

  if (type === 'image/jpeg') return 'jpg'
  if (type === 'image/png') return 'png'
  if (type === 'image/webp') return 'webp'
  if (type === 'image/gif') return 'gif'
  return 'pdf'
}

export default defineEventHandler(async (event) => {
  requireAdminSession(event)
  const form = await readMultipartFormData(event)
  const file = form?.find((part) => part.name === 'file' && part.filename && part.data)
  const folderPart = form?.find((part) => part.name === 'folder')
  const folder = folderPart?.data ? folderPart.data.toString('utf8') : ''

  if (!file || !folder) {
    throw createError({ statusCode: 400, statusMessage: 'File va folder majburiy' })
  }

  if (!['projects', 'publications', 'documents'].includes(folder)) {
    throw createError({ statusCode: 400, statusMessage: 'Noto‘g‘ri upload papkasi' })
  }

  const mimeType = file.type || 'application/octet-stream'
  ensureTypeAllowed(mimeType, folder, file.data.length)

  const ext = detectExtension(file.filename || '', mimeType)
  const filename = `${Date.now()}-${randomUUID().slice(0, 8)}.${ext}`
  const absoluteDir = join(getUploadRootDir(), folder)

  await mkdir(absoluteDir, { recursive: true })
  await writeFile(join(absoluteDir, filename), file.data)

  const url = isServerlessRuntime()
    ? `/api/uploads/${folder}/${filename}`
    : `/${join('uploads', folder, filename).replace(/\\/g, '/')}`

  return { url }
})
