import { createReadStream, existsSync } from 'node:fs'
import { join, normalize } from 'node:path'
import { createError, getRouterParam, sendStream, setHeader } from 'h3'
import { getUploadRootDir } from '~/server/utils/dataDir'

const MIME_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
}

function resolveUploadFile(relativePath: string) {
  const candidates = [
    join(getUploadRootDir(), relativePath),
    join(process.cwd(), 'public', 'uploads', relativePath),
  ]

  const roots = [
    normalize(getUploadRootDir()),
    normalize(join(process.cwd(), 'public', 'uploads')),
  ]

  for (const candidate of candidates) {
    const filePath = normalize(candidate)
    if (!roots.some((root) => filePath.startsWith(root))) {
      continue
    }
    if (existsSync(filePath)) {
      return filePath
    }
  }

  return null
}

export default defineEventHandler((event) => {
  const pathParam = getRouterParam(event, 'path')
  const relativePath = Array.isArray(pathParam) ? pathParam.join('/') : String(pathParam || '')
  if (!relativePath || relativePath.includes('..')) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid path' })
  }

  const filePath = resolveUploadFile(relativePath)
  if (!filePath) {
    throw createError({ statusCode: 404, statusMessage: 'File not found' })
  }

  const ext = filePath.split('.').pop()?.toLowerCase() ?? ''
  setHeader(event, 'Content-Type', MIME_TYPES[ext] || 'application/octet-stream')
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')

  return sendStream(event, createReadStream(filePath))
})
