import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join, normalize } from 'node:path'
import { createError, getRouterParam, setHeader } from 'h3'
import { getUploadRootDir, isServerlessRuntime } from '~/server/utils/dataDir'

const MIME_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
}

export default defineEventHandler(async (event) => {
  if (!isServerlessRuntime()) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const pathParam = getRouterParam(event, 'path')
  if (!pathParam) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  const uploadRoot = normalize(getUploadRootDir())
  const filePath = normalize(join(uploadRoot, pathParam))
  if (!filePath.startsWith(uploadRoot)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid path' })
  }

  if (!existsSync(filePath)) {
    throw createError({ statusCode: 404, statusMessage: 'File not found' })
  }

  const ext = filePath.split('.').pop()?.toLowerCase() ?? ''
  setHeader(event, 'Content-Type', MIME_TYPES[ext] || 'application/octet-stream')
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')

  return readFile(filePath)
})
