import type { H3Event } from 'h3'
import type { UserRecord } from './userStore'

export const SESSION_COOKIE = 'personhub_session'
const SESSION_MAX_AGE = 60 * 60 * 24 * 30

export async function currentUser(event: H3Event): Promise<UserRecord | null> {
  const token = getCookie(event, SESSION_COOKIE)
  if (!token) return null
  return readSessionUser(token)
}

export async function requireUser(event: H3Event): Promise<UserRecord> {
  const user = await currentUser(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '请先登录' })
  }
  return user
}

export function setSessionCookie(event: H3Event, token: string): void {
  setCookie(event, SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
    secure: process.env.NODE_ENV === 'production'
  })
}

export function clearSessionCookie(event: H3Event): void {
  deleteCookie(event, SESSION_COOKIE, { path: '/' })
}
