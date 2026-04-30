import { Router, Request, Response } from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { v4 as uuidv4 } from 'uuid'
import { readDb, writeDb } from '../data/db'

const router = Router()

const UPLOADS_DIR = path.join(__dirname, '../../../uploads')
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true })

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `${uuidv4()}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
})

router.get('/', (req: Request, res: Response) => {
  const { eraId, type } = req.query
  const db = readDb()
  let items = db.media
  if (eraId) items = items.filter(m => m.eraId === eraId)
  if (type) items = items.filter(m => m.type === type)
  items = items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  res.json(items)
})

router.post('/', upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' })
    return
  }
  const { eraId, caption = '', date, type = 'photo' } = req.body
  if (!eraId || !date) {
    res.status(400).json({ error: 'eraId and date are required' })
    return
  }
  const record = {
    id: uuidv4(),
    eraId,
    type: type as 'photo' | 'video' | 'artwork',
    filename: req.file.filename,
    originalName: req.file.originalname,
    caption,
    date,
    createdAt: new Date().toISOString(),
  }
  const db = readDb()
  db.media.push(record)
  writeDb(db)
  res.status(201).json(record)
})

router.delete('/:id', (req: Request, res: Response) => {
  const db = readDb()
  const item = db.media.find(m => m.id === req.params.id)
  if (!item) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  // Delete file from disk
  const filePath = path.join(UPLOADS_DIR, item.filename)
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
  db.media = db.media.filter(m => m.id !== req.params.id)
  writeDb(db)
  res.json({ ok: true })
})

export default router
