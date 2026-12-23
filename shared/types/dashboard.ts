export type DashboardActivityKind = 'session' | 'community' | 'target'

export interface DashboardActivityItem {
  id: string
  kind: DashboardActivityKind
  title: string
  timeAgo: string
  badgeCount?: number
  to?: string
}

export interface DashboardSummary {
  quote: string
  bibleVerse: {
    reference: string
    text: string
  }
  activities: DashboardActivityItem[]
}
