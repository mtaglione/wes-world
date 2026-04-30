import axios from 'axios'
import type { EraId, MediaItem, Milestone, JournalEntry } from '../types'

const api = axios.create({ baseURL: '/api' })

// Media
export const getMedia = (eraId: EraId, type?: string) =>
  api.get<MediaItem[]>('/media', { params: { eraId, type } }).then(r => r.data)

export const uploadMedia = (eraId: EraId, file: File, caption: string, date: string, type: string) => {
  const form = new FormData()
  form.append('file', file)
  form.append('eraId', eraId)
  form.append('caption', caption)
  form.append('date', date)
  form.append('type', type)
  return api.post<MediaItem>('/media', form).then(r => r.data)
}

export const deleteMedia = (id: string) => api.delete(`/media/${id}`)

// Milestones
export const getMilestones = (eraId: EraId) =>
  api.get<Milestone[]>('/milestones', { params: { eraId } }).then(r => r.data)

export const createMilestone = (data: Omit<Milestone, 'id' | 'createdAt'>) =>
  api.post<Milestone>('/milestones', data).then(r => r.data)

export const deleteMilestone = (id: string) => api.delete(`/milestones/${id}`)

// Journal
export const getEntries = (eraId: EraId) =>
  api.get<JournalEntry[]>('/entries', { params: { eraId } }).then(r => r.data)

export const createEntry = (data: Omit<JournalEntry, 'id' | 'createdAt'>) =>
  api.post<JournalEntry>('/entries', data).then(r => r.data)

export const deleteEntry = (id: string) => api.delete(`/entries/${id}`)
