import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { BOOKS, bookById } from '@/data/books'
import { translate } from './i18n'
import { isScheduledDay } from './plans'
import {
  clearUserData,
  ensureLocalUser,
  loadAllCollections,
  loadProfile,
  loadSettings,
  persistCollection,
  persistProfile,
  persistSettings,
  seedIfNeeded,
} from './storage'
import type {
  CollectionMap,
  CollectionName,
  Plan,
  Profile,
  Settings,
  Study,
} from './types'
import { todayISO, uid } from './utils'

interface AppContextValue {
  userId: string
  profile: Profile
  settings: Settings
  data: CollectionMap
  t: (key: string, vars?: Record<string, string | number>) => string
  dir: 'ltr' | 'rtl'
  updateProfile: (patch: Partial<Profile>) => void
  updateSettings: (patch: Partial<Settings>) => void
  save: <K extends CollectionName>(collection: K, item: CollectionMap[K][number]) => void
  remove: (collection: CollectionName, id: string) => void
  replace: <K extends CollectionName>(collection: K, items: CollectionMap[K]) => void
  logReading: (bookId: string, chapter: number, source: 'plan' | 'reader' | 'study' | 'quiet') => void
  addPlan: (plan: Plan) => void
  updatePlan: (id: string, patch: Partial<Plan>) => void
  deletePlan: (id: string) => void
  setPlanStatus: (id: string, status: Plan['status']) => void
  togglePlanChapter: (planId: string, bookId: string, chapter: number, complete: boolean) => void
  exportData: () => void
  importData: (payload: unknown) => boolean
  resetWorkspace: () => void
  createStudy: (study: Study) => void
  activePlan: Plan | undefined
  todaysAssignedPlan: Plan | undefined
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const userId = useMemo(() => ensureLocalUser(), [])
  const [profile, setProfile] = useState<Profile>(() => loadProfile(userId))
  const [settings, setSettings] = useState<Settings>(() => loadSettings(userId))
  const [data, setData] = useState<CollectionMap>(() => seedIfNeeded(userId, loadAllCollections(userId)))

  const dir = settings.lang === 'ar' ? 'rtl' : 'ltr'
  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(settings.lang, key, vars),
    [settings.lang],
  )

  useEffect(() => {
    const root = document.documentElement
    root.lang = settings.lang
    root.dir = dir
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark.matches)
      root.dataset.theme = dark ? 'dark' : 'light'
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', dark ? '#111612' : '#f6f1e6')
    }
    apply()
    prefersDark.addEventListener?.('change', apply)
    return () => prefersDark.removeEventListener?.('change', apply)
  }, [settings.lang, settings.theme, dir])

  useEffect(() => {
    document.title =
      settings.lang === 'ar' ? 'ABIDE — اثبت في الأصل. انمُ في المسيح.' : 'ABIDE — Stay Rooted. Grow in Christ.'
  }, [settings.lang])

  const updateProfile = useCallback(
    (patch: Partial<Profile>) => {
      setProfile(prev => {
        const next = { ...prev, ...patch }
        persistProfile(next)
        return next
      })
    },
    [],
  )

  const updateSettings = useCallback(
    (patch: Partial<Settings>) => {
      setSettings(prev => {
        const next = { ...prev, ...patch }
        persistSettings(userId, next)
        return next
      })
    },
    [userId],
  )

  const save = useCallback(
    <K extends CollectionName>(collection: K, item: CollectionMap[K][number]) => {
      setData(prev => {
        const items = prev[collection] as Array<{ id: string }>
        const exists = items.some(x => x.id === (item as { id: string }).id)
        const nextItems = exists
          ? items.map(x => (x.id === (item as { id: string }).id ? item : x))
          : [item, ...items]
        const next = { ...prev, [collection]: nextItems } as CollectionMap
        persistCollection(userId, collection, next[collection])
        return next
      })
    },
    [userId],
  )

  const remove = useCallback(
    (collection: CollectionName, id: string) => {
      setData(prev => {
        const nextItems = (prev[collection] as Array<{ id: string }>).filter(x => x.id !== id)
        const next = { ...prev, [collection]: nextItems } as CollectionMap
        persistCollection(userId, collection, next[collection])
        return next
      })
    },
    [userId],
  )

  const replace = useCallback(
    <K extends CollectionName>(collection: K, items: CollectionMap[K]) => {
      setData(prev => {
        const next = { ...prev, [collection]: items } as CollectionMap
        persistCollection(userId, collection, items)
        return next
      })
    },
    [userId],
  )

  const logReading = useCallback(
    (bookId: string, chapter: number, source: 'plan' | 'reader' | 'study' | 'quiet') => {
      const date = todayISO()
      setData(prev => {
        const exists = prev.readingLog.some(
          e => e.bookId === bookId && e.chapter === chapter && e.date === date,
        )
        if (exists) return prev
        const book = bookById(bookId)
        const event = {
          id: uid('read'),
          bookId,
          chapter,
          reference: `${book?.name ?? bookId} ${chapter}`,
          date,
          source,
          createdAt: new Date().toISOString(),
        }
        const next = { ...prev, readingLog: [event, ...prev.readingLog] }
        persistCollection(userId, 'readingLog', next.readingLog)
        return next
      })
    },
    [userId],
  )

  const addPlan = useCallback(
    (plan: Plan) => {
      setData(prev => {
        const next = { ...prev, plans: [plan, ...prev.plans] }
        persistCollection(userId, 'plans', next.plans)
        return next
      })
    },
    [userId],
  )

  const updatePlan = useCallback(
    (id: string, patch: Partial<Plan>) => {
      setData(prev => {
        const plans = prev.plans.map(p =>
          p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p,
        )
        persistCollection(userId, 'plans', plans)
        return { ...prev, plans }
      })
    },
    [userId],
  )

  const deletePlan = useCallback(
    (id: string) => {
      setData(prev => {
        const plans = prev.plans.filter(p => p.id !== id)
        persistCollection(userId, 'plans', plans)
        return { ...prev, plans }
      })
    },
    [userId],
  )

  const setPlanStatus = useCallback(
    (id: string, status: Plan['status']) => {
      updatePlan(id, { status })
    },
    [updatePlan],
  )

  const togglePlanChapter = useCallback(
    (planId: string, bookId: string, chapter: number, complete: boolean) => {
      const key = `${bookId}:${chapter}`
      setData(prev => {
        const plan = prev.plans.find(p => p.id === planId)
        if (!plan) return prev
        const completed = new Set(plan.completedChapters)
        if (complete) completed.add(key)
        else completed.delete(key)
        const total = plan.items.reduce((sum, i) => sum + i.chapters.length, 0)
        const plans = prev.plans.map(p =>
          p.id === planId
            ? {
                ...p,
                completedChapters: Array.from(completed),
                status: completed.size >= total ? ('completed' as const) : p.status === 'completed' ? ('active' as const) : p.status,
                updatedAt: new Date().toISOString(),
              }
            : p,
        )
        persistCollection(userId, 'plans', plans)
        let readingLog = prev.readingLog
        if (complete) {
          const book = bookById(bookId)
          const date = todayISO()
          const exists = readingLog.some(e => e.bookId === bookId && e.chapter === chapter && e.date === date)
          if (!exists) {
            readingLog = [
              {
                id: uid('read'),
                bookId,
                chapter,
                reference: `${book?.name ?? bookId} ${chapter}`,
                date,
                source: 'plan',
                createdAt: new Date().toISOString(),
              },
              ...readingLog,
            ]
            persistCollection(userId, 'readingLog', readingLog)
          }
        }
        return { ...prev, plans, readingLog }
      })
    },
    [userId],
  )

  const createStudy = useCallback(
    (study: Study) => {
      save('studies', study)
    },
    [save],
  )

  const exportData = useCallback(() => {
    const payload = {
      app: 'ABIDE',
      version: 1,
      exportedAt: new Date().toISOString(),
      profile,
      settings,
      data,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `abide-backup-${todayISO()}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }, [profile, settings, data])

  const importData = useCallback(
    (payload: unknown) => {
      try {
        const p = payload as {
          profile?: Profile
          settings?: Settings
          data?: Partial<CollectionMap>
        }
        if (!p || typeof p !== 'object' || !p.data) return false
        const validNames: CollectionName[] = [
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
        const nextData = { ...data }
        validNames.forEach(name => {
          const incoming = p.data?.[name]
          if (Array.isArray(incoming)) {
            ;(nextData as Record<string, unknown>)[name] = incoming
            persistCollection(userId, name, incoming as never)
          }
        })
        if (p.profile && p.profile.id) {
          const nextProfile = { ...profile, ...p.profile, id: userId }
          setProfile(nextProfile)
          persistProfile(nextProfile)
        }
        if (p.settings) {
          const nextSettings = { ...settings, ...p.settings }
          setSettings(nextSettings)
          persistSettings(userId, nextSettings)
        }
        setData(nextData)
        return true
      } catch (err) {
        console.error('ABIDE: import failed', err)
        return false
      }
    },
    [data, profile, settings, userId],
  )

  const resetWorkspace = useCallback(() => {
    clearUserData(userId)
    window.location.reload()
  }, [userId])

  const activePlan = useMemo(() => {
    const active = data.plans.filter(p => p.status === 'active')
    return active[0] ?? data.plans.find(p => p.status === 'paused')
  }, [data.plans])

  const todaysAssignedPlan = useMemo(() => {
    const active = data.plans.find(p => p.status === 'active')
    if (!active) return undefined
    return isScheduledDay(active) ? active : undefined
  }, [data.plans])

  const value: AppContextValue = {
    userId,
    profile,
    settings,
    data,
    t,
    dir,
    updateProfile,
    updateSettings,
    save,
    remove,
    replace,
    logReading,
    addPlan,
    updatePlan,
    deletePlan,
    setPlanStatus,
    togglePlanChapter,
    exportData,
    importData,
    resetWorkspace,
    createStudy,
    activePlan,
    todaysAssignedPlan,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export { BOOKS }
