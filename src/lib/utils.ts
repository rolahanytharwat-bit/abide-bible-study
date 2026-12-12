import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function uid(prefix = 'id') {
  const random = Math.random().toString(36).slice(2, 9)
  return `${prefix}_${Date.now().toString(36)}_${random}`
}

export function todayISO(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function nowISO() {
  return new Date().toISOString()
}

export function parseISO(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function formatDate(date: string | Date, lang: 'en' | 'ar' = 'en', opts: Intl.DateTimeFormatOptions = {}) {
  const d = typeof date === 'string' ? parseISO(date.slice(0, 10)) : date
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...opts,
  }).format(d)
}

export function formatShortDate(date: string | Date, lang: 'en' | 'ar' = 'en') {
  const d = typeof date === 'string' ? parseISO(date.slice(0, 10)) : date
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en-US', { day: 'numeric', month: 'short' }).format(d)
}

export function formatWeekday(date: string | Date, lang: 'en' | 'ar' = 'en') {
  const d = typeof date === 'string' ? parseISO(date.slice(0, 10)) : date
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en-US', { weekday: 'long' }).format(d)
}

export function relativeDays(date: string, lang: 'en' | 'ar' = 'en') {
  const a = parseISO(date.slice(0, 10)).getTime()
  const b = parseISO(todayISO()).getTime()
  const days = Math.round((b - a) / 86400000)
  if (lang === 'ar') {
    if (days === 0) return 'اليوم'
    if (days === 1) return 'أمس'
    if (days < 30) return `قبل ${days} أيام`
    return formatShortDate(date, lang)
  }
  if (days === 0) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)} wk ago`
  return formatShortDate(date, lang)
}

export function daysAgoISO(n: number) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return todayISO(d)
}

export function range(n: number, start = 0) {
  return Array.from({ length: n }, (_, i) => i + start)
}

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

export function bookChapterKey(bookId: string, chapter: number) {
  return `${bookId}:${chapter}`
}

export function makeReference(bookName: string, chapter: number, verseStart?: number, verseEnd?: number) {
  if (!verseStart) return `${bookName} ${chapter}`
  if (!verseEnd || verseEnd === verseStart) return `${bookName} ${chapter}:${verseStart}`
  return `${bookName} ${chapter}:${verseStart}–${verseEnd}`
}

export function downloadFile(filename: string, content: string, type = 'application/json') {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, '').trim()
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map(p => p[0]?.toUpperCase()).join('') || 'A'
}

export function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0
}

export function excerpt(text: string, length = 140) {
  const clean = text.replace(/\s+/g, ' ').trim()
  return clean.length > length ? `${clean.slice(0, length).trimEnd()}…` : clean
}

export function isSameDay(a: string, b: string) {
  return a.slice(0, 10) === b.slice(0, 10)
}

export function startOfWeek(d = new Date()) {
  const copy = new Date(d)
  const day = (copy.getDay() + 6) % 7 // Monday = 0
  copy.setDate(copy.getDate() - day)
  copy.setHours(0, 0, 0, 0)
  return copy
}

export function thisWeekDates() {
  const start = startOfWeek()
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return todayISO(d)
  })
}

export function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}
