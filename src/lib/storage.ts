import type {
  AssistantThread,
  Bookmark,
  CollectionMap,
  CollectionName,
  Highlight,
  JournalEntry,
  LearningProgress,
  Note,
  Plan,
  PrayerRequest,
  Profile,
  QuietSession,
  ReadingEvent,
  SavedResource,
  Settings,
  Study,
  TeachingPlan,
  WordNote,
} from './types'
import { todayISO, uid } from './utils'

const NS = 'abide.v1'

function key(part: string) {
  return `${NS}.${part}`
}

export function readJSON<T>(storageKey: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key(storageKey))
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeJSON(storageKey: string, value: unknown) {
  try {
    localStorage.setItem(key(storageKey), JSON.stringify(value))
    return true
  } catch (err) {
    console.error('ABIDE: could not persist data', err)
    return false
  }
}

export function removeKey(storageKey: string) {
  try {
    localStorage.removeItem(key(storageKey))
  } catch {
    /* noop */
  }
}

export function ensureLocalUser(): string {
  const existing = readJSON<string>(`session.userId`, '')
  if (existing) return existing
  const id = `local_${uid('u')}`
  writeJSON('session.userId', id)
  return id
}

export function defaultSettings(): Settings {
  return {
    theme: 'light',
    lang: 'en',
    translation: 'web',
    quietMinutes: 20,
    reminderEnabled: false,
    reminderTime: '07:00',
    bibleFontSize: 'md',
    weeklyRhythmGoal: 5,
    reduceMotion: false,
  }
}

export function defaultProfile(userId: string): Profile {
  return {
    id: userId,
    name: '',
    createdAt: new Date().toISOString(),
    goals: [],
    onboardingComplete: false,
  }
}

export const emptyCollections: CollectionMap = {
  notes: [],
  highlights: [],
  bookmarks: [],
  readingLog: [],
  plans: [],
  studies: [],
  journal: [],
  prayers: [],
  quiet: [],
  learning: [],
  teaching: [],
  wordNotes: [],
  savedResources: [],
  assistantThreads: [],
}

const collectionDefaults: { [K in CollectionName]: CollectionMap[K] } = {
  notes: [] as Note[],
  highlights: [] as Highlight[],
  bookmarks: [] as Bookmark[],
  readingLog: [] as ReadingEvent[],
  plans: [] as Plan[],
  studies: [] as Study[],
  journal: [] as JournalEntry[],
  prayers: [] as PrayerRequest[],
  quiet: [] as QuietSession[],
  learning: [] as LearningProgress[],
  teaching: [] as TeachingPlan[],
  wordNotes: [] as WordNote[],
  savedResources: [] as SavedResource[],
  assistantThreads: [] as AssistantThread[],
}

export function createLukePlan(): Plan {
  const now = new Date().toISOString()
  return {
    id: uid('plan'),
    title: 'The Gospel of Luke',
    description:
      'Walk slowly through Luke — the life, teaching, death, and resurrection of Jesus — one chapter at a time. Begin with Luke 1:1–4 and the guided study in ABIDE.',
    items: [{ bookId: 'Luke', chapters: Array.from({ length: 24 }, (_, i) => i + 1) }],
    startDate: todayISO(),
    status: 'active',
    completedChapters: [],
    chaptersPerDay: 1,
    pace: 'daily',
    createdAt: now,
    updatedAt: now,
    kind: 'luke',
  }
}

export function loadCollection<K extends CollectionName>(userId: string, name: K): CollectionMap[K] {
  return readJSON<CollectionMap[K]>(`data.${userId}.${name}`, collectionDefaults[name])
}

export function loadAllCollections(userId: string): CollectionMap {
  const result = {} as CollectionMap
  ;(Object.keys(collectionDefaults) as CollectionName[]).forEach(name => {
    ;(result as unknown as Record<string, unknown>)[name] = loadCollection(userId, name)
  })
  return result
}

export function persistCollection<K extends CollectionName>(userId: string, name: K, items: CollectionMap[K]) {
  return writeJSON(`data.${userId}.${name}`, items)
}

export function loadProfile(userId: string): Profile {
  const profile = readJSON<Profile | null>(`profile.${userId}`, null)
  return profile ?? defaultProfile(userId)
}

export function persistProfile(profile: Profile) {
  writeJSON(`profile.${profile.id}`, profile)
}

export function loadSettings(userId: string): Settings {
  return { ...defaultSettings(), ...readJSON<Partial<Settings>>(`settings.${userId}`, {}) }
}

export function persistSettings(userId: string, settings: Settings) {
  writeJSON(`settings.${userId}`, settings)
}

export function clearUserData(userId: string) {
  const names: CollectionName[] = [
    'notes',
    'highlights',
    'bookmarks',
    'readingLog',
    'plans',
    'studies',
    'journal',
    'prayers',
    'quiet',
    'learning',
    'teaching',
    'wordNotes',
    'savedResources',
    'assistantThreads',
  ]
  names.forEach(name => removeKey(`data.${userId}.${name}`))
  removeKey(`profile.${userId}`)
  removeKey(`settings.${userId}`)
  removeKey(`seeded.${userId}`)
}

export function seedIfNeeded(userId: string, data: CollectionMap) {
  const seeded = readJSON<boolean>(`seeded.${userId}`, false)
  if (seeded) return data
  if (data.plans.length === 0) {
    data = { ...data, plans: [createLukePlan()] }
    persistCollection(userId, 'plans', data.plans)
  }
  writeJSON(`seeded.${userId}`, true)
  return data
}
