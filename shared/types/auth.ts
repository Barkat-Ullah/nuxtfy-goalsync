export type UserRole = 'USER' | 'ADMIN'

export type MockAuthPersonaId =
  | 'guest'
  | 'user_approved'
  | 'user_pending'
  | 'user_expired'
  | 'admin'

export interface AuthUser {
  id: string
  name: string
  firstName: string
  email: string
  role: UserRole
  approved: boolean
  onboardingStep?: 'profile' | 'photo' | 'subscription' | 'pending' | 'approved'
  title?: string
  avatarAlt: string
}

export interface AuthSession {
  authenticated: boolean
  expired: boolean
  persona: MockAuthPersonaId
  user: AuthUser | null
  expiresAt: string | null
}
