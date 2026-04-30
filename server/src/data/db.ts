import fs from 'fs'
import path from 'path'

const DB_PATH = path.join(__dirname, '../../data/db.json')

export interface MediaRecord {
  id: string
  eraId: string
  type: 'photo' | 'video' | 'artwork'
  filename: string
  originalName: string
  caption: string
  date: string
  createdAt: string
}

export interface MilestoneRecord {
  id: string
  eraId: string
  title: string
  description: string
  date: string
  emoji: string
  createdAt: string
}

export interface EntryRecord {
  id: string
  eraId: string
  title: string
  content: string
  date: string
  createdAt: string
}

interface DB {
  media: MediaRecord[]
  milestones: MilestoneRecord[]
  entries: EntryRecord[]
}

function ensureDb(): void {
  const dir = path.dirname(DB_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  if (!fs.existsSync(DB_PATH)) {
    const initial: DB = { media: [], milestones: [], entries: [] }
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2))
  }
}

export function readDb(): DB {
  ensureDb()
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
}

export function writeDb(db: DB): void {
  ensureDb()
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2))
}
