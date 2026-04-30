import express from 'express'
import cors from 'cors'
import path from 'path'
import mediaRouter from './routes/media'
import milestonesRouter from './routes/milestones'
import entriesRouter from './routes/entries'

const app = express()
const PORT = process.env.PORT ?? 3001

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve uploaded files
const uploadsDir = path.join(__dirname, '../../uploads')
app.use('/uploads', express.static(uploadsDir))

// API routes
app.use('/api/media', mediaRouter)
app.use('/api/milestones', milestonesRouter)
app.use('/api/entries', entriesRouter)

app.get('/api/health', (_req, res) => res.json({ ok: true, ts: new Date().toISOString() }))

app.listen(PORT, () => {
  console.log(`\n🌟 Wes World server running on http://localhost:${PORT}\n`)
})
