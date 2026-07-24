import { createReadStream, existsSync } from 'node:fs'
import { join, normalize, relative, resolve, sep } from 'node:path'
import type { H3Event } from 'h3'
import { createError, sendStream, setHeader } from 'h3'
import { getUploadRootDir } from '~/server/utils/dataDir'

const MIME_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
}

function isInsideRoot(root: string, target: string) {
  const rel = relative(resolve(root), resolve(target))
  return rel === '' || (!rel.startsWith(`..${sep}`) && rel !== '..' && !rel.startsWith('..'))
}

function uploadSearchRoots() {
  return [
    getUploadRootDir(),
    join(process.cwd(), 'public', 'uploads'),
    join(process.cwd(), '.output', 'public', 'uploads'),
  ]
}

export function resolveUploadFile(relativePath: string) {
  const cleaned = relativePath.replace(/^\/+/, '').replace(/\\/g, '/')
  if (!cleaned || cleaned.includes('..')) return null

  for (const root of uploadSearchRoots()) {
    const filePath = normalize(join(root, cleaned))
    if (!isInsideRoot(root, filePath)) continue
    if (existsSync(filePath)) return filePath
  }

  return null
}

export function relativePathFromRequest(pathname: string) {
  const markers = ['/api/uploads/', '/uploads/']
  for (const marker of markers) {
    if (pathname.startsWith(marker)) {
      return pathname.slice(marker.length)
    }
  }
  return null
}

export function sendUploadFile(event: H3Event, relativePath: string) {
  const filePath = resolveUploadFile(relativePath)
  if (!filePath) {
    throw createError({ statusCode: 404, statusMessage: 'File not found' })
  }

  const ext = filePath.split('.').pop()?.toLowerCase() ?? ''
  setHeader(event, 'Content-Type', MIME_TYPES[ext] || 'application/octet-stream')
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')
  return sendStream(event, createReadStream(filePath))
}
