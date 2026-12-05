import type { PublicUser } from '~/types/user'

interface SessionResponse {
  user: PublicUser | null
}

interface AuthResponse {
  user: PublicUser
}

export function useAuth() {
  const user = useState<PublicUser | null>('personhub.auth.user', () => null)
  const loaded = useState<boolean>('personhub.auth.loaded', () => false)

  async function ensureSession(force = false): Promise<PublicUser | null> {
    if (loaded.value && !force) return user.value
    const requestFetch = useRequestFetch()
    try {
      const res = await requestFetch<SessionResponse>('/api/auth/session')
      user.value = res?.user ?? null
    } catch {
      user.value = null
    }
    loaded.value = true
    return user.value
  }

  async function login(email: string, password: string): Promise<PublicUser> {
    const res = await $fetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    })
    user.value = res.user
    loaded.value = true
    return res.user
  }

  async function register(input: {
    email: string
    username: string
    password: string
    name?: string
  }): Promise<PublicUser> {
    const res = await $fetch<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: input
    })
    user.value = res.user
    loaded.value = true
    return res.user
  }

  async function logout(): Promise<void> {
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
    } finally {
      user.value = null
      loaded.value = true
    }
  }

  async function changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await $fetch('/api/auth/password', {
      method: 'POST',
      body: { currentPassword, newPassword }
    })
  }

  return {
    user,
    loaded,
    ensureSession,
    login,
    register,
    logout,
    changePassword
  }
}

export function authErrorMessage(error: unknown, fallback = '操作失败，请稍后重试'): string {
  const err = error as { data?: { statusMessage?: string; message?: string }; statusMessage?: string }
  return err?.data?.statusMessage || err?.data?.message || err?.statusMessage || fallback
}
