import type { PublicUser } from '~/types/user'
import { mockProfiles } from '~/data/mockProfiles'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const PASSWORD_MIN = 8
export const PASSWORD_MAX = 72
const SESSION_TTL = 1000 * 60 * 60 * 24 * 30
const PBKDF2_ITERATIONS = 100_000

const RESERVED_USERNAMES = new Set([
  ...Object.keys(mockProfiles),
  'admin',
  'api',
  'auth',
  'login',
  'register',
  'account',
  'studio',
  'u',
  'me',
  'preview'
])

export interface UserRecord {
  id: string
  email: string
  username: string
  name: string
  passwordHash: string
  passwordSalt: string
  createdAt: string
  updatedAt: string
}

interface SessionRecord {
  userId: string
  expiresAt: number
}

export function normalizeEmail(value: unknown): string {
  if (typeof value !== 'string') return ''
  const email = value.trim().toLowerCase()
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) return ''
  return email
}

export function validatePassword(value: unknown): string {
  if (typeof value !== 'string') return ''
  if (value.length < PASSWORD_MIN || value.length > PASSWORD_MAX) return ''
  return value
}

export function isReservedUsername(username: string): boolean {
  return RESERVED_USERNAMES.has(username)
}

function storage() {
  return useStorage('users')
}

function userKey(id: string) {
  return `user:id:${id}`
}

function emailKey(email: string) {
  return `user:email:${email}`
}

function usernameKey(username: string) {
  return `user:name:${username}`
}

function sessionKey(token: string) {
  return `session:${token}`
}

function randomBytes(size: number): Uint8Array {
  const bytes = new Uint8Array(size)
  crypto.getRandomValues(bytes)
  return bytes
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  return bytes
}

async function deriveHash(password: string, salt: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    key,
    256
  )
  return new Uint8Array(bits)
}

function safeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i]
  return diff === 0
}

async function hashPassword(password: string): Promise<{ hash: string; salt: string }> {
  const salt = randomBytes(16)
  const hash = await deriveHash(password, salt)
  return { hash: bytesToBase64(hash), salt: bytesToBase64(salt) }
}

export async function verifyPassword(user: UserRecord, password: string): Promise<boolean> {
  try {
    const salt = base64ToBytes(user.passwordSalt)
    const expected = base64ToBytes(user.passwordHash)
    const actual = await deriveHash(password, salt)
    return safeEqual(expected, actual)
  } catch {
    return false
  }
}

export function toPublicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    email: user.email,
    username: user.username,
    name: user.name,
    createdAt: user.createdAt
  }
}

export async function readUserById(id: string): Promise<UserRecord | null> {
  if (!id) return null
  const user = await storage().getItem<UserRecord>(userKey(id))
  return user && typeof user === 'object' ? user : null
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const id = await storage().getItem<string>(emailKey(email))
  return id ? readUserById(id) : null
}

export async function findUserByUsername(username: string): Promise<UserRecord | null> {
  const id = await storage().getItem<string>(usernameKey(username))
  return id ? readUserById(id) : null
}

export async function createUser(input: {
  email: string
  username: string
  name: string
  password: string
}): Promise<UserRecord> {
  const now = new Date().toISOString()
  const { hash, salt } = await hashPassword(input.password)
  const user: UserRecord = {
    id: bytesToHex(randomBytes(12)),
    email: input.email,
    username: input.username,
    name: input.name,
    passwordHash: hash,
    passwordSalt: salt,
    createdAt: now,
    updatedAt: now
  }

  await storage().setItem(userKey(user.id), user)
  await storage().setItem(emailKey(user.email), user.id)
  await storage().setItem(usernameKey(user.username), user.id)
  return user
}

export async function updateUserPassword(user: UserRecord, password: string): Promise<UserRecord> {
  const { hash, salt } = await hashPassword(password)
  const next: UserRecord = {
    ...user,
    passwordHash: hash,
    passwordSalt: salt,
    updatedAt: new Date().toISOString()
  }
  await storage().setItem(userKey(next.id), next)
  return next
}

export async function createSession(userId: string): Promise<string> {
  const token = bytesToHex(randomBytes(24))
  const record: SessionRecord = {
    userId,
    expiresAt: Date.now() + SESSION_TTL
  }
  await storage().setItem(sessionKey(token), record)
  return token
}

export async function readSessionUser(token: string): Promise<UserRecord | null> {
  if (!token) return null
  const session = await storage().getItem<SessionRecord>(sessionKey(token))
  if (!session || typeof session !== 'object') return null
  if (!session.expiresAt || session.expiresAt < Date.now()) {
    await storage().removeItem(sessionKey(token))
    return null
  }
  return readUserById(session.userId)
}

export async function destroySession(token: string): Promise<void> {
  if (!token) return
  await storage().removeItem(sessionKey(token))
}
