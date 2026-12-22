import type { NavGroup, NavItem } from '#shared/types/navigation'

export const USER_PRIMARY_NAV: NavGroup[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      { label: 'Dashboard', shortLabel: 'Home', to: '/dashboard', icon: 'i-lucide-house', exact: true },
      { label: 'Mission', shortLabel: 'Mission', to: '/mission', icon: 'i-lucide-target' },
      { label: 'Budget', shortLabel: 'Budget', to: '/budget', icon: 'i-lucide-wallet' },
      { label: 'Analytics', shortLabel: 'Analytics', to: '/analytics', icon: 'i-lucide-bar-chart-3' }
    ]
  },
  {
    id: 'mindset',
    label: 'Focus & Mindset',
    items: [
      { label: 'Priming', to: '/priming', icon: 'i-lucide-play-circle' },
      { label: 'Vision Board', to: '/vision-board', icon: 'i-lucide-layout-grid' },
      { label: 'Nudges', to: '/nudges', icon: 'i-lucide-sparkles' }
    ]
  },
  {
    id: 'network',
    label: 'Network',
    items: [
      { label: 'Community', to: '/community', icon: 'i-lucide-users' },
      { label: 'Messages', to: '/messages', icon: 'i-lucide-message-square' }
    ]
  }
]

export const USER_MOBILE_TABS_LEFT: NavItem[] = [
  { label: 'Home', to: '/dashboard', icon: 'i-lucide-house', exact: true },
  { label: 'Mission', to: '/mission', icon: 'i-lucide-target' }
]

export const USER_MOBILE_TABS_RIGHT: NavItem[] = [
  { label: 'Analytics', to: '/analytics', icon: 'i-lucide-bar-chart-3' },
  { label: 'Profile', to: '/profile', icon: 'i-lucide-user' }
]

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { label: 'User Management', to: '/admin/users', icon: 'i-lucide-users' },
  { label: 'Reports & Analytics', to: '/admin/reports', icon: 'i-lucide-bar-chart-2' },
  { label: 'Subscription', to: '/admin/subscriptions', icon: 'i-lucide-credit-card' },
  { label: 'Approvals', to: '/admin/approvals', icon: 'i-lucide-shield-check' }
]

export const PUBLIC_NAV_ITEMS: NavItem[] = [
  { label: 'Features', to: '/#features', icon: 'i-lucide-layers' },
  { label: 'How it works', to: '/#how-it-works', icon: 'i-lucide-compass' },
  { label: 'Trial', to: '/#trial', icon: 'i-lucide-sparkles' }
]

export function useNavigation() {
  const route = useRoute()

  function isRouteActive(item: Pick<NavItem, 'to' | 'exact'>): boolean {
    if (item.to.includes('#')) {
      return false
    }
    if (item.exact) {
      return route.path === item.to
    }
    return route.path === item.to || route.path.startsWith(`${item.to}/`)
  }

  return {
    userNavGroups: USER_PRIMARY_NAV,
    mobileTabsLeft: USER_MOBILE_TABS_LEFT,
    mobileTabsRight: USER_MOBILE_TABS_RIGHT,
    adminNavItems: ADMIN_NAV_ITEMS,
    publicNavItems: PUBLIC_NAV_ITEMS,
    isRouteActive
  }
}
