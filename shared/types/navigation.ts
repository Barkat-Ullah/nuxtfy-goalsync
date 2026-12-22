export interface NavItem {
  label: string
  shortLabel?: string
  to: string
  icon: string
  badge?: string | number
  exact?: boolean
}

export interface NavGroup {
  id: string
  label?: string
  items: NavItem[]
}
