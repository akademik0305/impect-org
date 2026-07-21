import { createHash, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'
import { createError, deleteCookie, getCookie, readBody, setCookie } from 'h3'
import type { AdminSession } from '~/types/admin'

const SESSION_COOKIE = 'impect_admin_session'

type LoginBody = {
  email?: string
  password?: string
}

function getAuthConfig() {
  const config = useRuntimeConfig()
  const email = config.adminEmail || process.env.NUXT_ADMIN_EMAIL || process.env.ADMIN_EMAIL
  const password = config.adminPassword || process.env.NUXT_ADMIN_PASSWORD || process.env.ADMIN_PASSWORD
  const secret = config.sessionSecret || process.env.NUXT_SESSION_SECRET || process.env.SESSION_SECRET

  if (!email || !password || !secret) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Admin auth is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET on the server.',
    })
  }

  return { email, password, secret }
}

function createSessionToken(email: string, secret: string) {
  return createHash('sha256').update(`${email}:${secret}`).digest('hex')
}

function safeEquals(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)
  if (leftBuffer.length !== rightBuffer.length) return false
  return timingSafeEqual(leftBuffer, rightBuffer)
}

export function readAdminSession(event: H3Event): AdminSession | null {
  const { email, secret } = getAuthConfig()
  const token = getCookie(event, SESSION_COOKIE)
  if (!token) return null

  const expected = createSessionToken(email, secret)
  if (!safeEquals(token, expected)) {
    return null
  }

  return {
    authenticated: true,
    email,
  }
}

export function requireAdminSession(event: H3Event): AdminSession {
  const session = readAdminSession(event)
  if (!session) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  }
  return session
}

export async function loginAdmin(event: H3Event): Promise<AdminSession> {
  const body = await readBody<LoginBody>(event)
  const { email, password, secret } = getAuthConfig()
  const incomingEmail = body.email?.trim().toLowerCase() ?? ''
  const incomingPassword = body.password ?? ''

  if (incomingEmail !== email.trim().toLowerCase() || incomingPassword !== password) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid email or password' })
  }

  setCookie(event, SESSION_COOKIE, createSessionToken(email, secret), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 12,
  })

  return {
    authenticated: true,
    email,
  }
}

export function logoutAdmin(event: H3Event) {
  deleteCookie(event, SESSION_COOKIE, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  })
}
