import type { AuthSession, AuthUser, MockAuthPersonaId } from '../types/auth'

export const MOCK_SESSION_COOKIE_NAME = 'goalshare_session'

export const MOCK_USERS: Record<Exclude<MockAuthPersonaId, 'guest'>, AuthUser> = {
  user_approved: {
    id: 'usr_01',
    name: 'Zahirul Piash',
    firstName: 'Zahirul',
    email: 'zahirul.piash@goalshare.app',
    role: 'USER',
    approved: true,
    onboardingStep: 'approved',
    title: 'Sales Professional',
    avatarAlt: 'Zahirul Piash'
  },
  user_pending: {
    id: 'usr_02',
    name: 'Marcus Bell',
    firstName: 'Marcus',
    email: 'marcus.bell@goalshare.app',
    role: 'USER',
    approved: false,
    onboardingStep: 'profile',
    title: 'Independent Consultant',
    avatarAlt: 'Marcus Bell'
  },
  user_expired: {
    id: 'usr_03',
    name: 'Hannah Reyes',
    firstName: 'Hannah',
    email: 'hannah.reyes@goalshare.app',
    role: 'USER',
    approved: true,
    onboardingStep: 'approved',
    title: 'Account Executive',
    avatarAlt: 'Hannah Reyes'
  },
  admin: {
    id: 'adm_01',
    name: 'Claire Dawson',
    firstName: 'Claire',
    email: 'admin@goalshare.app',
    role: 'ADMIN',
    approved: true,
    title: 'Operations Admin',
    avatarAlt: 'Claire Dawson'
  }
}

export function isValidMockPersona(value: unknown): value is MockAuthPersonaId {
  return (
    value === 'guest'
    || value === 'user_approved'
    || value === 'user_pending'
    || value === 'user_expired'
    || value === 'admin'
  )
}

export function resolveMockSession(rawToken: string | undefined | null): AuthSession {
  if (!rawToken || !isValidMockPersona(rawToken) || rawToken === 'guest') {
    return {
      authenticated: false,
      expired: false,
      persona: 'guest',
      user: null,
      expiresAt: null
    }
  }

  if (rawToken === 'user_expired') {
    return {
      authenticated: false,
      expired: true,
      persona: 'user_expired',
      user: null,
      expiresAt: new Date(Date.now() - 3600_000).toISOString()
    }
  }

  return {
    authenticated: true,
    expired: false,
    persona: rawToken,
    user: MOCK_USERS[rawToken],
    expiresAt: new Date(Date.now() + 86_400_000).toISOString()
  }
}
