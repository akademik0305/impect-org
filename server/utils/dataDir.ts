import { join } from 'node:path'

/** Writable storage — /tmp on Vercel/serverless, server/data locally. */
export function getRuntimeDataDir() {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return join('/tmp', 'impect-data')
  }
  return join(process.cwd(), 'server', 'data')
}

/** Read-only bundled seed files shipped with the app. */
export function getBundledDataDir() {
  return join(process.cwd(), 'server', 'data')
}

/** Writable uploads — /tmp on Vercel/serverless, public/uploads locally. */
export function getUploadRootDir() {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return join('/tmp', 'impect-uploads')
  }
  return join(process.cwd(), 'public', 'uploads')
}

export function isServerlessRuntime() {
  return Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME)
}
