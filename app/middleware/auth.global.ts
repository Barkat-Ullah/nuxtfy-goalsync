const USER_GUEST_REDIRECT_ROUTES = new Set(['/', '/login', '/register'])

const USER_PROTECTED_PREFIXES = [
  '/dashboard',
  '/mission',
  '/goals',
  '/budget',
  '/customers',
  '/analytics',
  '/priming',
  '/vision-board',
  '/community',
  '/messages',
  '/nudges',
  '/profile'
]

const ADMIN_PROTECTED_PREFIXES = [
  '/admin/users',
  '/admin/reports',
  '/admin/subscriptions',
  '/admin/approvals'
]

function matchesPrefix(path: string, prefixes: string[]): boolean {
  return prefixes.some(prefix => path === prefix || path.startsWith(`${prefix}/`))
}

function isOnboardingRoute(path: string): boolean {
  return path === '/onboarding' || path.startsWith('/onboarding/')
}

export default defineNuxtRouteMiddleware(async (to) => {
  const { fetchSession } = useAuth()
  const session = await fetchSession(import.meta.server)
  const path = to.path

  const isUserProtected = matchesPrefix(path, USER_PROTECTED_PREFIXES)
  const isAdminProtected = matchesPrefix(path, ADMIN_PROTECTED_PREFIXES)
  const isAdminEntry = path === '/admin'
  const isOnboarding = isOnboardingRoute(path)

  // 1. No token or expired token: protected routes redirect to the matching login
  if (!session.authenticated || !session.user) {
    const expiredQuery = session.expired ? { reason: 'expired' } : {}

    if (isAdminProtected) {
      return navigateTo({ path: '/admin', query: expiredQuery }, { replace: true })
    }

    if (isUserProtected || isOnboarding) {
      return navigateTo({ path: '/login', query: expiredQuery }, { replace: true })
    }

    return
  }

  const { role, approved, onboardingStep } = session.user

  // 2. Signed in as USER
  if (role === 'USER') {
    // Not yet approved: only onboarding pages are reachable
    if (!approved) {
      if (isOnboarding) {
        return
      }
      const nextStep = onboardingStep && onboardingStep !== 'approved'
        ? `/onboarding/${onboardingStep}`
        : '/onboarding/profile'
      return navigateTo(nextStep, { replace: true })
    }

    // Approved USER: /, /login, /register redirect to /dashboard
    if (USER_GUEST_REDIRECT_ROUTES.has(path)) {
      return navigateTo('/dashboard', { replace: true })
    }

    // Wrong role (admin entry or admin protected): redirect to USER dashboard
    if (isAdminEntry || isAdminProtected) {
      return navigateTo('/dashboard', { replace: true })
    }

    // Completed onboarding: keep /onboarding/approved reachable, redirect earlier steps to /dashboard
    if (isOnboarding && path !== '/onboarding/approved') {
      return navigateTo('/dashboard', { replace: true })
    }

    return
  }

  // 3. Signed in as ADMIN
  if (role === 'ADMIN') {
    // Admin entry redirects straight to /admin/users
    if (isAdminEntry) {
      return navigateTo('/admin/users', { replace: true })
    }

    // Wrong role (public, auth, onboarding, or user protected): redirect to ADMIN dashboard
    if (!isAdminProtected) {
      return navigateTo('/admin/users', { replace: true })
    }
  }
})
