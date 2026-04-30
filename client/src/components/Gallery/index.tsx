import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { MediaItem, EraId } from '../../types'

interface GalleryProps {
  items: MediaItem[]
  eraId: EraId
  accentColor: string
}

export function Gallery({ items, accentColor }: GalleryProps) {
  const [lightbox, setLightbox] = useState<MediaItem | null>(null)

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="text-6xl mb-4">📷</div>
        <div className="text-gray-400 font-body text-lg">No media yet — add some memories!</div>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map(item => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-md bg-gray-100 aspect-square"
            onClick={() => setLightbox(item)}
          >
            {item.type === 'video' ? (
              <div className="w-full h-full flex items-center justify-center bg-gray-800">
                <video src={`/uploads/${item.filename}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur flex items-center justify-center">
                    <span className="text-2xl">▶</span>
                  </div>
                </div>
              </div>
            ) : (
              <img
                src={`/uploads/${item.filename}`}
                alt={item.caption ?? item.originalName}
                className="w-full h-full object-cover"
              />
            )}

            {/* Type badge */}
            <div className="absolute top-2 left-2">
              <span className="text-xs px-2 py-0.5 rounded-full bg-black/40 text-white backdrop-blur">
                {item.type === 'artwork' ? '🎨' : item.type === 'video' ? '🎬' : '📷'}
                {' '}{item.type}
              </span>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-end">
              {item.caption && (
                <div className="w-full p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-white text-xs font-body truncate">{item.caption}</p>
                  <p className="text-white/60 text-xs">{new Date(item.date).toLocaleDateString()}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={e => e.stopPropagation()}
            >
              {lightbox.type === 'video' ? (
                <video
                  src={`/uploads/${lightbox.filename}`}
                  controls
                  autoPlay
                  className="w-full max-h-[80vh] rounded-2xl object-contain"
                />
              ) : (
                <img
                  src={`/uploads/${lightbox.filename}`}
                  alt={lightbox.caption ?? lightbox.originalName}
                  className="w-full max-h-[80vh] rounded-2xl object-contain"
                />
              )}
              {(lightbox.caption || lightbox.date) && (
                <div className="mt-3 text-center">
                  {lightbox.caption && (
                    <p className="text-white font-body text-lg">{lightbox.caption}</p>
                  )}
                  <p className="text-white/50 text-sm mt-1">{new Date(lightbox.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              )}
              <button
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white text-xl transition-colors flex items-center justify-center"
                onClick={() => setLightbox(null)}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
