import { createError, getRouterParam } from 'h3'
import { sendUploadFile } from '~/server/utils/uploadServe'

export default defineEventHandler((event) => {
  const pathParam = getRouterParam(event, 'path')
  const relativePath = Array.isArray(pathParam) ? pathParam.join('/') : String(pathParam || '')
  if (!relativePath) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid path' })
  }

  return sendUploadFile(event, relativePath)
})
