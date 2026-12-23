import type { VisionBoardItem } from '../../shared/types/vision-board'

const INITIAL_ITEMS: VisionBoardItem[] = [
  {
    id: 'vb_1',
    imageUrl: '/images/vision-car.png',
    title: 'Dream Classic Car',
    year: '2026',
    dateLabel: '12/01/26'
  },
  {
    id: 'vb_2',
    imageUrl: '/images/vision-arch.png',
    title: 'Desert Retreat & Clarity',
    year: '2026',
    dateLabel: '18/01/26'
  },
  {
    id: 'vb_3',
    imageUrl: '/images/vision-house.png',
    title: 'Waterfront Glass Home',
    year: '2026',
    dateLabel: '04/02/26'
  },
  {
    id: 'vb_4',
    imageUrl: '/images/vision-hiker.png',
    title: 'Outdoor Freedom & Health',
    year: '2026',
    dateLabel: '14/02/26'
  },
  {
    id: 'vb_5',
    imageUrl: '/images/vision-couple.png',
    title: 'Quality Time & Joy',
    year: '2025',
    dateLabel: '22/11/25'
  },
  {
    id: 'vb_6',
    imageUrl: '/images/vision-mountain.png',
    title: 'Peak Performance Summit',
    year: '2025',
    dateLabel: '09/12/25'
  }
]

export default defineEventHandler(() => ({
  items: INITIAL_ITEMS
}))
