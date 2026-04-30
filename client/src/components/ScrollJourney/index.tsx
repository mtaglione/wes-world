import { useEffect, useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Character } from './Character'
import { RoadTripBackground, DogEraBackground, WesEraBackground } from './EraBackgrounds'
import { ERAS } from '../../types'

const ERA_WIDTH = typeof window !== 'undefined' ? window.innerWidth : 1440

function getEraIndex(scrollX: number): number {
  const threshold = ERA_WIDTH * 0.5
  if (scrollX < threshold) return 0
  if (scrollX < ERA_WIDTH + threshold) return 1
  return 2
}

function getScrollProgress(scrollX: number): number {
  return scrollX / (ERA_WIDTH * 2)
}

export function ScrollJourney() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollX, setScrollX] = useState(0)
  const [eraIndex, setEraIndex] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)
  const navigate = useNavigate()

  const handleScroll = useCallback(() => {
    const el = containerRef.current
    if (!el) return
    const x = el.scrollLeft
    setScrollX(x)
    setEraIndex(getEraIndex(x))
    if (x > 40) setHasScrolled(true)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const currentEra = ERAS[eraIndex]
  const progress = getScrollProgress(scrollX)

  const backgrounds = [RoadTripBackground, DogEraBackground, WesEraBackground]

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black font-body select-none">
      {/* Fixed character + UI layer */}
      <div className="fixed inset-0 z-20 pointer-events-none">
        {/* Character — bottom left area */}
        <div className="absolute bottom-20 left-16 pointer-events-none">
          <Character type={currentEra.characterType} />
        </div>

        {/* Era title badge */}
        <motion.div
          key={currentEra.id}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-1/2 -translate-x-1/2"
        >
          <div
            className="px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-sm border border-white/30 text-center"
            style={{ backgroundColor: currentEra.accentColor + 'CC' }}
          >
            <div className="font-display text-white text-xl drop-shadow">{currentEra.name}</div>
            <div className="text-white/80 text-xs font-body mt-0.5">{currentEra.dateRange}</div>
          </div>
        </motion.div>

        {/* Progress dots */}
        <div className="absolute top-8 right-8 flex flex-col gap-3">
          {ERAS.map((era, i) => (
            <motion.button
              key={era.id}
              className="w-4 h-4 rounded-full border-2 border-white/60 transition-all duration-300 pointer-events-auto cursor-pointer"
              style={{ backgroundColor: i === eraIndex ? era.accentColor : 'transparent' }}
              whileHover={{ scale: 1.3 }}
              onClick={() => {
                if (containerRef.current) {
                  containerRef.current.scrollTo({ left: i * ERA_WIDTH, behavior: 'smooth' })
                }
              }}
              title={era.name}
            />
          ))}
        </div>

        {/* Scroll hint */}
        {!hasScrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute bottom-8 right-8 text-white/70 text-sm font-body flex items-center gap-2"
          >
            <span>scroll to explore</span>
            <span style={{ animation: 'scrollHint 1.2s ease-in-out infinite', display: 'inline-block' }}>→</span>
          </motion.div>
        )}

        {/* Title card — top left */}
        <div className="absolute top-6 left-6">
          <div className="font-display text-white text-2xl drop-shadow-lg" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            🌟 Wes World
          </div>
        </div>
      </div>

      {/* Horizontal scroll container */}
      <div
        ref={containerRef}
        className="w-screen h-screen overflow-x-scroll overflow-y-hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="flex h-full" style={{ width: `${ERA_WIDTH * 3}px` }}>
          {ERAS.map((era, i) => {
            const BgComponent = backgrounds[i]
            // How "active" is this era: 0=invisible edge, 1=fully centered
            const eraScrollX = scrollX - i * ERA_WIDTH
            const localProgress = Math.max(0, Math.min(1, 1 - Math.abs(eraScrollX) / ERA_WIDTH))

            return (
              <div
                key={era.id}
                className="relative flex-shrink-0 h-full overflow-hidden"
                style={{ width: `${ERA_WIDTH}px` }}
              >
                {/* Background */}
                <BgComponent />

                {/* Era label on the ground */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                  <div
                    className="text-center font-body text-white/60 text-xs"
                    style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
                  >
                    Era {i + 1} of {ERAS.length}
                  </div>
                </div>

                {/* Portal / entrance — clickable landmark */}
                <motion.div
                  className="absolute z-10 cursor-pointer pointer-events-auto"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    animation: 'portalFloat 3s ease-in-out infinite',
                  }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/era/${era.id}`)}
                >
                  <div
                    className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60"
                    style={{
                      background: `linear-gradient(135deg, ${era.accentColor}BB, ${era.accentColor}77)`,
                      backdropFilter: 'blur(8px)',
                      animation: 'portalGlow 2.5s ease-in-out infinite',
                      minWidth: '300px',
                    }}
                  >
                    <div className="px-10 py-8 text-center">
                      <div className="text-5xl mb-3">
                        {era.characterType === 'car' ? '🚗' : era.characterType === 'dog-rider' ? '🐾' : '⭐'}
                      </div>
                      <div className="font-display text-white text-2xl mb-1 drop-shadow">
                        {era.name}
                      </div>
                      <div className="text-white/80 font-body text-sm mb-3">
                        {era.tagline}
                      </div>
                      <div className="text-white/60 font-body text-xs mb-4 max-w-xs">
                        {era.description}
                      </div>
                      <div className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-colors text-white font-body text-sm font-semibold px-5 py-2 rounded-full border border-white/40">
                        Enter ✨
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Parallax far bg overlay — creates depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at center, transparent 30%, ${era.accentColor}22 100%)`,
                  }}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Ground continuity strip */}
      <div className="fixed bottom-0 left-0 right-0 h-1 z-30 pointer-events-none"
        style={{ background: `linear-gradient(90deg, #8B7355, #4CAF50, #A855F7)`, backgroundSize: '300vw 100%', backgroundPositionX: `${-scrollX / 3}px` }} />

      {/* Global CSS for scrollbar hiding */}
      <style>{`
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  )
}
