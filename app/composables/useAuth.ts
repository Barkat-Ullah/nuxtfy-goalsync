import type { AuthSession, MockAuthPersonaId } from '#shared/types/auth'

const EMPTY_SESSION: AuthSession = {
  authenticated: false,
  expired: false,
  persona: 'guest',
  user: null,
  expiresAt: null
}

export function useAuth() {
  const session = useState<AuthSession>('goalshare:auth-session', () => ({ ...EMPTY_SESSION }))
  const initialized = useState<boolean>('goalshare:auth-initialized', () => false)
  const switching = useState<boolean>('goalshare:auth-switching', () => false)

  async function fetchSession(force = false) {
    if (initialized.value && !force) {
      return session.value
    }

    try {
      const headers = import.meta.server ? useRequestHeaders(['cookie']) : undefined
      const data = await $fetch<AuthSession>('/api/mock-auth/session', { headers })
      session.value = data
      initialized.value = true
    } catch {
      session.value = { ...EMPTY_SESSION }
      initialized.value = true
    }

    return session.value
  }

  async function switchPersona(persona: MockAuthPersonaId, targetPath?: string) {
    if (switching.value) return
    switching.value = true

    try {
      const data = await $fetch<AuthSession>('/api/mock-auth/switch', {
        method: 'POST',
        body: { persona }
      })
      session.value = data
      initialized.value = true

      if (targetPath) {
        await navigateTo(targetPath, { replace: true })
        return
      }

      if (persona === 'user_approved') {
        await navigateTo('/dashboard', { replace: true })
      } else if (persona === 'user_pending') {
        await navigateTo('/onboarding/profile', { replace: true })
      } else if (persona === 'admin') {
        await navigateTo('/admin/users', { replace: true })
      } else if (persona === 'user_expired') {
        await navigateTo('/login?reason=expired', { replace: true })
      } else {
        await navigateTo('/', { replace: true })
      }
    } finally {
      switching.value = false
    }
  }

  async function logout(redirectTo = '/login') {
    if (switching.value) return
    switching.value = true

    try {
      const data = await $fetch<AuthSession>('/api/mock-auth/logout', {
        method: 'POST'
      })
      session.value = data
      initialized.value = true
      await navigateTo(redirectTo, { replace: true })
    } finally {
      switching.value = false
    }
  }

  const user = computed(() => session.value.user)
  const isAuthenticated = computed(() => session.value.authenticated && !!session.value.user)
  const isAdmin = computed(() => isAuthenticated.value && session.value.user?.role === 'ADMIN')
  const isUser = computed(() => isAuthenticated.value && session.value.user?.role === 'USER')
  const isApproved = computed(() => Boolean(session.value.user?.approved))

  return {
    session,
    user,
    isAuthenticated,
    isAdmin,
    isUser,
    isApproved,
    switching,
    fetchSession,
    switchPersona,
    logout
  }
}
