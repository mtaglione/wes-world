import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ERAS } from '../types'
import type { MediaItem, Milestone, JournalEntry, EraId, MediaType } from '../types'
import { getMedia, getMilestones, getEntries } from '../api'
import { Gallery } from '../components/Gallery'
import { MilestoneList } from '../components/MilestoneList'
import { JournalSection } from '../components/JournalSection'
import { UploadModal } from '../components/UploadModal'

type Tab = 'photos' | 'videos' | 'artwork' | 'milestones' | 'journal'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'photos', label: 'Photos', icon: '📷' },
  { id: 'videos', label: 'Videos', icon: '🎬' },
  { id: 'artwork', label: 'Artwork', icon: '🎨' },
  { id: 'milestones', label: 'Milestones', icon: '⭐' },
  { id: 'journal', label: 'Journal', icon: '📖' },
]

const ERA_HERO_CHARS: Record<string, string> = {
  'road-trip': '🚗',
  'dog-era': '🐾',
  'baby-wes': '⭐',
}

const ERA_PATTERNS: Record<string, string> = {
  'road-trip': `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='2' fill='%23ffffff' opacity='0.15'/%3E%3C/svg%3E")`,
  'dog-era': `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='10' y='40' font-size='20' opacity='0.15'%3E🐾%3C/text%3E%3C/svg%3E")`,
  'baby-wes': `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='10' y='40' font-size='20' opacity='0.15'%3E⭐%3C/text%3E%3C/svg%3E")`,
}

export function EraPage() {
  const { eraId } = useParams<{ eraId: string }>()
  const navigate = useNavigate()
  const era = ERAS.find(e => e.id === eraId)

  const [tab, setTab] = useState<Tab>('photos')
  const [media, setMedia] = useState<MediaItem[]>([])
  const [milestones, setMilestones] = useState<Milestone[]>([])
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchAll = useCallback(async () => {
    if (!eraId) return
    setLoading(true)
    const [m, ms, e] = await Promise.all([
      getMedia(eraId as EraId),
      getMilestones(eraId as EraId),
      getEntries(eraId as EraId),
    ])
    setMedia(m)
    setMilestones(ms)
    setEntries(e)
    setLoading(false)
  }, [eraId])

  useEffect(() => { fetchAll() }, [fetchAll])

  if (!era) {
    return (
      <div className="min-h-screen flex items-center justify-center font-body">
        <div className="text-center">
          <div className="text-6xl mb-4">🌟</div>
          <p className="text-gray-500 text-xl mb-4">Era not found</p>
          <button className="text-purple-500 underline" onClick={() => navigate('/')}>Back to the journey</button>
        </div>
      </div>
    )
  }

  const mediaByType = (type: MediaType) => media.filter(m => m.type === type)

  const tabContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center py-20">
          <div className="text-4xl" style={{ animation: 'characterFloat 1s ease-in-out infinite' }}>
            {ERA_HERO_CHARS[era.id]}
          </div>
        </div>
      )
    }

    switch (tab) {
      case 'photos':
        return <Gallery items={mediaByType('photo')} eraId={era.id} accentColor={era.accentColor} />
      case 'videos':
        return <Gallery items={mediaByType('video')} eraId={era.id} accentColor={era.accentColor} />
      case 'artwork':
        return <Gallery items={mediaByType('artwork')} eraId={era.id} accentColor={era.accentColor} />
      case 'milestones':
        return (
          <MilestoneList
            milestones={milestones}
            eraId={era.id}
            accentColor={era.accentColor}
            onRefresh={fetchAll}
          />
        )
      case 'journal':
        return (
          <JournalSection
            entries={entries}
            eraId={era.id}
            accentColor={era.accentColor}
            onRefresh={fetchAll}
          />
        )
    }
  }

  const showUploadButton = ['photos', 'videos', 'artwork'].includes(tab)

  return (
    <div className="min-h-screen font-body" style={{ backgroundColor: '#FAFAFA' }}>
      {/* Hero banner */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${era.bgGradient}`}
        style={{ backgroundImage: ERA_PATTERNS[era.id] }}
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-5xl mx-auto px-6 py-16">
          {/* Back button */}
          <button
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors font-body text-sm mb-8 group"
            onClick={() => navigate('/')}
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to the journey
          </button>

          <div className="flex items-center gap-6">
            {/* Big emoji character */}
            <div
              className="text-7xl md:text-9xl flex-shrink-0 drop-shadow-xl"
              style={{ animation: 'characterFloat 3s ease-in-out infinite' }}
            >
              {ERA_HERO_CHARS[era.id]}
            </div>
            <div>
              <div className="font-display text-4xl md:text-5xl text-white drop-shadow-lg leading-tight">
                {era.name}
              </div>
              <div className="text-white/80 font-body text-lg mt-2">{era.tagline}</div>
              <div className="text-white/60 font-body text-sm mt-1">{era.dateRange}</div>
              <p className="text-white/80 font-body text-base mt-4 max-w-xl leading-relaxed">
                {era.description}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mt-10">
            {[
              { label: 'Photos', count: mediaByType('photo').length, icon: '📷' },
              { label: 'Videos', count: mediaByType('video').length, icon: '🎬' },
              { label: 'Artwork', count: mediaByType('artwork').length, icon: '🎨' },
              { label: 'Milestones', count: milestones.length, icon: '⭐' },
              { label: 'Memories', count: entries.length, icon: '📖' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-2xl mb-0.5">{s.icon}</div>
                <div className="text-white font-body font-bold text-xl">{s.count}</div>
                <div className="text-white/60 font-body text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex overflow-x-auto scrollbar-hide gap-1">
            {TABS.map(t => (
              <button
                key={t.id}
                className="flex items-center gap-2 px-5 py-4 font-body text-sm font-semibold whitespace-nowrap transition-all border-b-2"
                style={{
                  color: tab === t.id ? era.accentColor : '#9CA3AF',
                  borderBottomColor: tab === t.id ? era.accentColor : 'transparent',
                }}
                onClick={() => setTab(t.id)}
              >
                <span>{t.icon}</span>
                {t.label}
                {t.id === 'photos' && media.length > 0 && (
                  <span className="text-xs rounded-full px-2 py-0.5 font-semibold text-white" style={{ backgroundColor: era.accentColor }}>
                    {mediaByType('photo').length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-2xl text-gray-800">
            {TABS.find(t => t.id === tab)?.icon} {TABS.find(t => t.id === tab)?.label}
          </h2>
          {showUploadButton && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-body text-sm font-semibold text-white shadow-md"
              style={{ backgroundColor: era.accentColor }}
              onClick={() => setUploading(true)}
            >
              + Add {tab === 'artwork' ? 'Artwork' : tab === 'videos' ? 'Video' : 'Photo'}
            </motion.button>
          )}
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {tabContent()}
        </motion.div>
      </div>

      {/* Upload modal */}
      {uploading && (
        <UploadModal
          eraId={era.id}
          accentColor={era.accentColor}
          onClose={() => setUploading(false)}
          onSuccess={fetchAll}
        />
      )}
    </div>
  )
}
