import type { DashboardSummary } from '../../../shared/types/dashboard'

const SUMMARY: DashboardSummary = {
  quote: 'Every great business starts with one small sale.',
  bibleVerse: {
    reference: 'Proverbs 16:3',
    text: 'Commit to the Lord whatever you do, and he will establish your plans.'
  },
  activities: [
    {
      id: 'act_1',
      kind: 'session',
      title: 'Completed session with Emma Wilson',
      timeAgo: '2 Hours Ago',
      to: '/mission'
    },
    {
      id: 'act_2',
      kind: 'community',
      title: 'New message from Community',
      timeAgo: '2 Hours Ago',
      badgeCount: 1,
      to: '/messages'
    },
    {
      id: 'act_3',
      kind: 'target',
      title: 'Achieved daily sales target',
      timeAgo: '2 Hours Ago',
      to: '/analytics'
    },
    {
      id: 'act_4',
      kind: 'target',
      title: 'Achieved daily sales target',
      timeAgo: '4 Hours Ago',
      to: '/analytics'
    }
  ]
}

export default defineEventHandler(() => SUMMARY)
