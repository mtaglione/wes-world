import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Milestone, EraId } from '../../types'
import { createMilestone, deleteMilestone } from '../../api'

interface MilestoneListProps {
  milestones: Milestone[]
  eraId: EraId
  accentColor: string
  onRefresh: () => void
}

const EMOJIS = ['⭐', '🎉', '💜', '🌟', '🥇', '🎨', '🐾', '👣', '💫', '🏆', '❤️', '🎵', '📚', '🌈', '🦋']

export function MilestoneList({ milestones, eraId, accentColor, onRefresh }: MilestoneListProps) {
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ title: '', description: '', date: '', emoji: '⭐' })
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title || !form.date) return
    setSaving(true)
    await createMilestone({ ...form, eraId })
    setForm({ title: '', description: '', date: '', emoji: '⭐' })
    setAdding(false)
    setSaving(false)
    onRefresh()
  }

  const sorted = [...milestones].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  return (
    <div>
      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        {sorted.length > 0 && (
          <div
            className="absolute left-6 top-0 bottom-0 w-0.5"
            style={{ backgroundColor: accentColor + '44' }}
          />
        )}

        <div className="space-y-6">
          {sorted.length === 0 && !adding && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🏆</div>
              <div className="text-gray-400 font-body text-lg">No milestones yet — celebrate the moments!</div>
            </div>
          )}

          {sorted.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="flex gap-6 group"
            >
              {/* Dot */}
              <div
                className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 shadow-md"
                style={{ backgroundColor: accentColor + '22', border: `2px solid ${accentColor}` }}
              >
                {m.emoji}
              </div>

              {/* Content */}
              <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-body font-bold text-gray-800 text-lg leading-tight">{m.title}</h3>
                    <p className="text-sm font-body mt-0.5" style={{ color: accentColor }}>
                      {new Date(m.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    {m.description && (
                      <p className="text-gray-500 font-body text-sm mt-2 leading-relaxed">{m.description}</p>
                    )}
                  </div>
                  <button
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-300 hover:text-red-400 text-sm ml-4 flex-shrink-0"
                    onClick={async () => { await deleteMilestone(m.id); onRefresh() }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add form */}
      {adding && (
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="mt-8 bg-white rounded-3xl p-6 shadow-lg border border-gray-100"
        >
          <h3 className="font-display text-xl mb-4" style={{ color: accentColor }}>Add Milestone</h3>

          {/* Emoji picker */}
          <div className="flex flex-wrap gap-2 mb-4">
            {EMOJIS.map(e => (
              <button
                type="button"
                key={e}
                className="text-xl p-1.5 rounded-lg transition-colors"
                style={{ background: form.emoji === e ? accentColor + '33' : 'transparent', transform: form.emoji === e ? 'scale(1.3)' : 'scale(1)' }}
                onClick={() => setForm(f => ({ ...f, emoji: e }))}
              >
                {e}
              </button>
            ))}
          </div>

          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none focus:ring-2 mb-3"
            style={{ '--tw-ring-color': accentColor } as React.CSSProperties}
            placeholder="Milestone title *"
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            required
          />
          <input
            type="date"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none focus:ring-2 mb-3"
            value={form.date}
            onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            required
          />
          <textarea
            className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none focus:ring-2 mb-4 resize-none"
            placeholder="Description (optional)"
            rows={3}
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
          />
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-xl font-body font-semibold text-white transition-opacity"
              style={{ backgroundColor: accentColor, opacity: saving ? 0.6 : 1 }}
            >
              {saving ? 'Saving…' : 'Save Milestone'}
            </button>
            <button
              type="button"
              className="px-6 py-3 rounded-xl font-body text-gray-500 border border-gray-200 hover:bg-gray-50"
              onClick={() => setAdding(false)}
            >
              Cancel
            </button>
          </div>
        </motion.form>
      )}

      {!adding && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 w-full py-4 rounded-2xl border-2 border-dashed font-body font-semibold transition-colors"
          style={{ borderColor: accentColor + '88', color: accentColor }}
          onClick={() => setAdding(true)}
        >
          + Add Milestone
        </motion.button>
      )}
    </div>
  )
}
