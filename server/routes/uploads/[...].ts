import { getRequestURL } from 'h3'
import { relativePathFromRequest, sendUploadFile } from '~/server/utils/uploadServe'

export default defineEventHandler((event) => {
  const relativePath = relativePathFromRequest(getRequestURL(event).pathname)
  if (!relativePath) {
    return
  }

  return sendUploadFile(event, relativePath)
})
