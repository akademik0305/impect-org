import { getRequestURL } from 'h3'
import { relativePathFromRequest, sendUploadFile } from '~/server/utils/uploadServe'

/**
 * Serve runtime uploads before the SPA HTML fallback.
 * Needed because new files live in /uploads (outside .output/public).
 */
export default defineEventHandler((event) => {
  if (event.method !== 'GET' && event.method !== 'HEAD') return

  const relativePath = relativePathFromRequest(getRequestURL(event).pathname)
  if (!relativePath) return

  return sendUploadFile(event, relativePath)
})
