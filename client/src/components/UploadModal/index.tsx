import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import type { EraId, MediaType } from '../../types'
import { uploadMedia } from '../../api'

interface UploadModalProps {
  eraId: EraId
  accentColor: string
  onClose: () => void
  onSuccess: () => void
}

export function UploadModal({ eraId, accentColor, onClose, onSuccess }: UploadModalProps) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [type, setType] = useState<MediaType>('photo')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  const onDrop = useCallback((accepted: File[]) => {
    const f = accepted[0]
    if (!f) return
    setFile(f)
    setError('')
    // Auto-detect type
    if (f.type.startsWith('video/')) setType('video')
    else setType(prev => prev === 'video' ? 'photo' : prev)
    // Preview
    const url = URL.createObjectURL(f)
    setPreview(url)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'],
      'video/*': ['.mp4', '.mov', '.avi', '.webm'],
    },
    maxFiles: 1,
    maxSize: 100 * 1024 * 1024, // 100MB
  })

  async function handleUpload() {
    if (!file) return
    setUploading(true)
    setError('')
    try {
      await uploadMedia(eraId, file, caption, date, type)
      onSuccess()
      onClose()
    } catch {
      setError('Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  const types: { value: MediaType; label: string; icon: string }[] = [
    { value: 'photo', label: 'Photo', icon: '📷' },
    { value: 'video', label: 'Video', icon: '🎬' },
    { value: 'artwork', label: 'Artwork', icon: '🎨' },
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={e => { if (e.target === e.currentTarget) onClose() }}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
        >
          {/* Header */}
          <div className="px-6 py-5 flex items-center justify-between" style={{ backgroundColor: accentColor + '11' }}>
            <h2 className="font-display text-2xl" style={{ color: accentColor }}>Add a Memory</h2>
            <button
              className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors"
              onClick={onClose}
            >
              ✕
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Type selector */}
            <div className="flex gap-2">
              {types.map(t => (
                <button
                  key={t.value}
                  className="flex-1 py-2.5 rounded-xl font-body text-sm font-semibold transition-all"
                  style={{
                    backgroundColor: type === t.value ? accentColor : 'transparent',
                    color: type === t.value ? 'white' : '#6B7280',
                    border: `2px solid ${type === t.value ? accentColor : '#E5E7EB'}`,
                  }}
                  onClick={() => setType(t.value)}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {/* Drop zone */}
            <div
              {...getRootProps()}
              className="rounded-2xl border-2 border-dashed cursor-pointer transition-all overflow-hidden"
              style={{ borderColor: isDragActive ? accentColor : '#D1D5DB' }}
            >
              <input {...getInputProps()} />
              {preview && file ? (
                <div className="relative">
                  {file.type.startsWith('video/') ? (
                    <video src={preview} className="w-full max-h-48 object-cover" />
                  ) : (
                    <img src={preview} alt="preview" className="w-full max-h-48 object-cover" />
                  )}
                  <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-body text-sm bg-black/40 px-3 py-1 rounded-full">
                      Click to change
                    </span>
                  </div>
                </div>
              ) : (
                <div className="py-10 text-center">
                  <div className="text-5xl mb-3">{isDragActive ? '✨' : '📁'}</div>
                  <p className="font-body text-gray-500 text-sm">
                    {isDragActive ? 'Drop it here!' : 'Drag & drop or click to select'}
                  </p>
                  <p className="font-body text-gray-400 text-xs mt-1">Photos, videos up to 100MB</p>
                </div>
              )}
            </div>

            {/* Caption */}
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none focus:border-gray-400 text-sm"
              placeholder="Caption (optional) — what's the story?"
              value={caption}
              onChange={e => setCaption(e.target.value)}
            />

            {/* Date */}
            <div>
              <label className="block font-body text-sm text-gray-500 mb-1.5">Date of memory</label>
              <input
                type="date"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 font-body text-gray-800 focus:outline-none focus:border-gray-400 text-sm"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="text-red-500 font-body text-sm">{error}</p>
            )}

            {/* Upload button */}
            <button
              className="w-full py-4 rounded-2xl font-body font-semibold text-white text-lg transition-all"
              style={{
                backgroundColor: file ? accentColor : '#D1D5DB',
                cursor: file ? 'pointer' : 'not-allowed',
                opacity: uploading ? 0.7 : 1,
              }}
              onClick={handleUpload}
              disabled={!file || uploading}
            >
              {uploading ? '✨ Uploading…' : '✨ Save Memory'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
