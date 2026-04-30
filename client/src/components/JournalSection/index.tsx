import { useState } from 'react'
import { motion } from 'framer-motion'
import type { JournalEntry, EraId } from '../../types'
import { createEntry, deleteEntry } from '../../api'

interface JournalSectionProps {
  entries: JournalEntry[]
  eraId: EraId
  accentColor: string
  onRefresh: () => void
}

export function JournalSection({ entries, eraId, accentColor, onRefresh }: JournalSectionProps) {
  const [writing, setWriting] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [form, setForm] = useState({ title: '', content: '', date: new Date().toISOString().split('T')[0] })
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.content || !form.date) return
    setSaving(true)
    await createEntry({ ...form, eraId })
    setForm({ title: '', content: '', date: new Date().toISOString().split('T')[0] })
    setWriting(false)
    setSaving(false)
    onRefresh()
  }

  const sorted = [...entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div>
      {sorted.length === 0 && !writing && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📖</div>
          <div className="text-gray-400 font-body text-lg">No journal entries yet — write your first memory!</div>
        </div>
      )}

      <div className="space-y-4">
        {sorted.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group"
          >
            {/* Header */}
            <button
              className="w-full text-left p-5 flex items-center justify-between hover:bg-gray-50 transition-colors"
              onClick={() => setExpanded(expanded === entry.id ? null : entry.id)}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                  style={{ backgroundColor: accentColor + '22' }}
                >
                  📝
                </div>
                <div>
                  <h3 className="font-body font-bold text-gray-800">
                    {entry.title || 'Journal Entry'}
                  </h3>
                  <p className="text-sm font-body" style={{ color: accentColor }}>
                    {new Date(entry.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-400 text-sm p-1"
                  onClick={async e => { e.stopPropagation(); await deleteEntry(entry.id); onRefresh() }}
                >
                  ✕
                </button>
                <span className="text-gray-400 transition-transform duration-200" style={{ transform: expanded === entry.id ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                  ▾
                </span>
              </div>
            </button>

            {/* Content */}
            {expanded === entry.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="px-5 pb-5"
              >
                <div
                  className="font-body text-gray-700 leading-relaxed text-base whitespace-pre-wrap pt-2 border-t border-gray-100"
                >
                  {entry.content}
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Write form */}
      {writing && (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="mt-6 bg-white rounded-3xl p-6 shadow-lg border border-gray-100"
        >
          <h3 className="font-display text-xl mb-4" style={{ color: accentColor }}>New Entry</h3>
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none mb-3"
            placeholder="Title (optional)"
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
          />
          <input
            type="date"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none mb-3"
            value={form.date}
            onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            required
          />
          <textarea
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none mb-4 resize-none leading-relaxed"
            placeholder="Write your memory here… What happened? How did it feel? What do you want to remember forever?"
            rows={8}
            value={form.content}
            onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
            required
          />
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-xl font-body font-semibold text-white transition-opacity"
              style={{ backgroundColor: accentColor, opacity: saving ? 0.6 : 1 }}
            >
              {saving ? 'Saving…' : 'Save Entry'}
            </button>
            <button
              type="button"
              className="px-6 py-3 rounded-xl font-body text-gray-500 border border-gray-200 hover:bg-gray-50"
              onClick={() => setWriting(false)}
            >
              Cancel
            </button>
          </div>
        </motion.form>
      )}

      {!writing && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 w-full py-4 rounded-2xl border-2 border-dashed font-body font-semibold transition-colors"
          style={{ borderColor: accentColor + '88', color: accentColor }}
          onClick={() => setWriting(true)}
        >
          + Write a Memory
        </motion.button>
      )}
    </div>
  )
}
