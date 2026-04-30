export type EraId = 'road-trip' | 'dog-era' | 'baby-wes'

export interface Era {
  id: EraId
  name: string
  tagline: string
  dateRange: string
  description: string
  characterType: 'car' | 'dog-rider' | 'baby'
  accentColor: string
  bgGradient: string
}

export type MediaType = 'photo' | 'video' | 'artwork'

export interface MediaItem {
  id: string
  eraId: EraId
  type: MediaType
  filename: string
  originalName: string
  caption?: string
  date: string
  createdAt: string
}

export interface Milestone {
  id: string
  eraId: EraId
  title: string
  description?: string
  date: string
  emoji: string
  createdAt: string
}

export interface JournalEntry {
  id: string
  eraId: EraId
  title?: string
  content: string
  date: string
  createdAt: string
}

export const ERAS: Era[] = [
  {
    id: 'road-trip',
    name: 'The Road Trip Era',
    tagline: 'Where it all began',
    dateRange: 'Before everything',
    description:
      'Two people, open roads, and the beginning of something beautiful. The adventures that started it all.',
    characterType: 'car',
    accentColor: '#F59E0B',
    bgGradient: 'from-amber-300 via-orange-200 to-yellow-100',
  },
  {
    id: 'dog-era',
    name: 'The Dog Era',
    tagline: 'The pack grew by one',
    dateRange: 'When the family grew furrier',
    description:
      'A four-legged addition who immediately became the center of everything. Walks, cuddles, and unconditional love.',
    characterType: 'dog-rider',
    accentColor: '#22C55E',
    bgGradient: 'from-green-300 via-emerald-200 to-teal-100',
  },
  {
    id: 'baby-wes',
    name: 'The Wes Era',
    tagline: 'Feb 28, 2026 — early & perfect',
    dateRange: 'February 28, 2026 →',
    description:
      'At 30 weeks — 10 weeks early — Wesley arrived and changed absolutely everything. This is his world.',
    characterType: 'baby',
    accentColor: '#A855F7',
    bgGradient: 'from-purple-200 via-pink-100 to-yellow-50',
  },
]
