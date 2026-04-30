import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { readDb, writeDb } from '../data/db'

const router = Router()

router.get('/', (req: Request, res: Response) => {
  const { eraId } = req.query
  const db = readDb()
  let items = db.milestones
  if (eraId) items = items.filter(m => m.eraId === eraId)
  items = items.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  res.json(items)
})

router.post('/', (req: Request, res: Response) => {
  const { eraId, title, description = '', date, emoji = '⭐' } = req.body
  if (!eraId || !title || !date) {
    res.status(400).json({ error: 'eraId, title, and date are required' })
    return
  }
  const record = {
    id: uuidv4(),
    eraId,
    title,
    description,
    date,
    emoji,
    createdAt: new Date().toISOString(),
  }
  const db = readDb()
  db.milestones.push(record)
  writeDb(db)
  res.status(201).json(record)
})

router.delete('/:id', (req: Request, res: Response) => {
  const db = readDb()
  if (!db.milestones.find(m => m.id === req.params.id)) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  db.milestones = db.milestones.filter(m => m.id !== req.params.id)
  writeDb(db)
  res.json({ ok: true })
})

export default router
