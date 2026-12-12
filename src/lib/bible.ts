import { useEffect, useState } from 'react'
import type { TranslationId } from './types'
import { bookById } from '@/data/books'

export interface BibleBook {
  id: string
  name: string
  nameAr: string
  chapters: string[][]
}

export interface BibleData {
  translation: TranslationId
  language: 'en' | 'ar'
  name: string
  licence: string
  books: BibleBook[]
}

const memory: Partial<Record<TranslationId, BibleData>> = {}
const inflight: Partial<Record<TranslationId, Promise<BibleData>>> = {}

const DB_NAME = 'abide-bible'
const STORE = 'translations'

function openDB(): Promise<IDBDatabase | null> {
  return new Promise(resolve => {
    if (typeof indexedDB === 'undefined') return resolve(null)
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE)
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => resolve(null)
  })
}

async function idbGet(id: TranslationId): Promise<BibleData | null> {
  const db = await openDB()
  if (!db) return null
  return new Promise(resolve => {
    const tx = db.transaction(STORE, 'readonly')
    const req = tx.objectStore(STORE).get(id)
    req.onsuccess = () => resolve((req.result as BibleData) ?? null)
    req.onerror = () => resolve(null)
  })
}

async function idbPut(id: TranslationId, data: BibleData) {
  const db = await openDB()
  if (!db) return
  return new Promise<void>(resolve => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(data, id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => resolve()
  })
}

export async function loadBible(translation: TranslationId): Promise<BibleData> {
  if (memory[translation]) return memory[translation]!
  if (inflight[translation]) return inflight[translation]!

  inflight[translation] = (async () => {
    const cached = await idbGet(translation)
    if (cached && cached.books?.length) {
      memory[translation] = cached
      return cached
    }
    const res = await fetch(`${import.meta.env.BASE_URL}bible/${translation}.json`)
    if (!res.ok) throw new Error(`Could not load Bible text (${res.status})`)
    const data = (await res.json()) as BibleData
    memory[translation] = data
    void idbPut(translation, data)
    return data
  })()

  try {
    return await inflight[translation]!
  } finally {
    delete inflight[translation]
  }
}

export function getCachedBible(translation: TranslationId): BibleData | undefined {
  return memory[translation]
}

export function getChapter(data: BibleData, bookId: string, chapter: number): string[] {
  const book = data.books.find(b => b.id === bookId)
  if (!book) return []
  return book.chapters[chapter - 1] ?? []
}

export function useBible(translation: TranslationId) {
  const [data, setData] = useState<BibleData | undefined>(() => getCachedBible(translation))
  const [loading, setLoading] = useState(!data)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const cached = getCachedBible(translation)
    if (cached) {
      setData(cached)
      setLoading(false)
      setError(null)
      return
    }
    setLoading(true)
    loadBible(translation)
      .then(result => {
        if (cancelled) return
        setData(result)
        setError(null)
      })
      .catch(err => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Unable to load Scripture')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [translation])

  return { data, loading, error, retry: () => loadBible(translation).then(setData) }
}

export interface BibleSearchHit {
  bookId: string
  bookName: string
  chapter: number
  verse: number
  text: string
}

export function searchBible(data: BibleData, query: string, limit = 60): BibleSearchHit[] {
  const q = query.trim().toLowerCase()
  if (q.length < 2) return []
  const hits: BibleSearchHit[] = []
  for (const book of data.books) {
    for (let c = 0; c < book.chapters.length; c++) {
      const verses = book.chapters[c]
      for (let v = 0; v < verses.length; v++) {
        const text = verses[v]
        if (text && text.toLowerCase().includes(q)) {
          hits.push({ bookId: book.id, bookName: book.name, chapter: c + 1, verse: v + 1, text })
          if (hits.length >= limit) return hits
        }
      }
    }
  }
  return hits
}

export function verseReference(bookId: string, chapter: number, verse?: number, lang: 'en' | 'ar' = 'en') {
  const meta = bookById(bookId)
  const name = meta ? (lang === 'ar' ? meta.nameAr : meta.name) : bookId
  return verse ? `${name} ${chapter}:${verse}` : `${name} ${chapter}`
}

const LAST_READ_KEY = 'abide.v1.lastRead'

export function getLastRead(): { bookId: string; chapter: number } {
  try {
    const raw = localStorage.getItem(LAST_READ_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed?.bookId && parsed?.chapter) return parsed
    }
  } catch {
    /* noop */
  }
  return { bookId: 'Luke', chapter: 1 }
}

export function setLastRead(bookId: string, chapter: number) {
  try {
    localStorage.setItem(LAST_READ_KEY, JSON.stringify({ bookId, chapter }))
  } catch {
    /* noop */
  }
}
