import { Router, Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { readDb, writeDb } from '../data/db'

const router = Router()

router.get('/', (req: Request, res: Response) => {
  const { eraId } = req.query
  const db = readDb()
  let items = db.entries
  if (eraId) items = items.filter(e => e.eraId === eraId)
  items = items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  res.json(items)
})

router.post('/', (req: Request, res: Response) => {
  const { eraId, title = '', content, date } = req.body
  if (!eraId || !content || !date) {
    res.status(400).json({ error: 'eraId, content, and date are required' })
    return
  }
  const record = {
    id: uuidv4(),
    eraId,
    title,
    content,
    date,
    createdAt: new Date().toISOString(),
  }
  const db = readDb()
  db.entries.push(record)
  writeDb(db)
  res.status(201).json(record)
})

router.delete('/:id', (req: Request, res: Response) => {
  const db = readDb()
  if (!db.entries.find(e => e.id === req.params.id)) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  db.entries = db.entries.filter(e => e.id !== req.params.id)
  writeDb(db)
  res.json({ ok: true })
})

export default router
