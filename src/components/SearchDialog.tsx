import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Bookmark, FileText, GraduationCap, Library, NotebookPen, Search, Sparkles, X } from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { loadBible, searchBible, type BibleData } from '@/lib/bible'
import { COURSES } from '@/content/academy'
import { LIBRARY_RESOURCES } from '@/content/library'
import { WORD_STUDIES } from '@/content/words'
import { cn } from '@/lib/utils'

interface Hit {
  id: string
  group: string
  title: string
  snippet: string
  href: string
  icon: 'bible' | 'note' | 'study' | 'journal' | 'prayer' | 'bookmark' | 'word' | 'library' | 'course'
}

const iconFor = (kind: Hit['icon']) => {
  const size = 15
  switch (kind) {
    case 'bible': return <BookOpen size={size} />
    case 'note': return <NotebookPen size={size} />
    case 'study': return <FileText size={size} />
    case 'journal': return <NotebookPen size={size} />
    case 'prayer': return <Sparkles size={size} />
    case 'bookmark': return <Bookmark size={size} />
    case 'word': return <BookOpen size={size} />
    case 'library': return <Library size={size} />
    default: return <GraduationCap size={size} />
  }
}

export function SearchDialog({
  open,
  onClose,
  initialQuery = '',
}: {
  open: boolean
  onClose: () => void
  initialQuery?: string
}) {
  const { data, settings, t } = useApp()
  const [query, setQuery] = useState(initialQuery)
  const [bible, setBible] = useState<BibleData | null>(null)
  const [loadingBible, setLoadingBible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery(initialQuery)
      setTimeout(() => inputRef.current?.focus(), 50)
      if (!bible && !loadingBible) {
        setLoadingBible(true)
        loadBible('web')
          .then(setBible)
          .catch(() => undefined)
          .finally(() => setLoadingBible(false))
      }
    }
  }, [open, initialQuery, bible, loadingBible])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const q = query.trim().toLowerCase()

  const hits = useMemo(() => {
    if (q.length < 2) return []
    const results: Hit[] = []
    const has = (text: string | undefined) => (text ? text.toLowerCase().includes(q) : false)
    const limit = 8

    data.notes.forEach(n => {
      if (has(n.body) || has(n.reference)) {
        results.push({
          id: n.id, group: t('common.notes'), title: n.reference,
          snippet: n.body.slice(0, 140), href: `/read?book=${n.bookId}&chapter=${n.chapter}&note=${n.id}`, icon: 'note',
        })
      }
    })
    data.studies.forEach(s => {
      if (has(s.title) || has(s.passage) || has(s.observation.notes)) {
        results.push({
          id: s.id, group: t('nav.study'), title: s.title, snippet: s.passage, href: `/study/${s.id}`, icon: 'study',
        })
      }
    })
    data.journal.forEach(j => {
      if (has(j.title) || has(j.body) || has(j.reference)) {
        results.push({
          id: j.id, group: t('nav.journal'), title: j.title || j.kind, snippet: j.body.slice(0, 140), href: `/journal?entry=${j.id}`, icon: 'journal',
        })
      }
    })
    data.prayers.forEach(p => {
      if (has(p.title) || has(p.detail)) {
        results.push({
          id: p.id, group: t('nav.prayer'), title: p.title, snippet: p.detail.slice(0, 140), href: `/prayer?entry=${p.id}`, icon: 'prayer',
        })
      }
    })
    data.bookmarks.forEach(b => {
      if (has(b.reference) || has(b.label)) {
        results.push({
          id: b.id, group: t('dashboard.savedVerses'), title: b.reference, snippet: b.label ?? '',
          href: `/read?book=${b.bookId}&chapter=${b.chapter}&verse=${b.verse}`, icon: 'bookmark',
        })
      }
    })
    WORD_STUDIES.forEach(w => {
      if (has(w.word) || has(w.transliteration) || has(w.strongs) || has(w.gloss)) {
        results.push({
          id: w.id, group: t('nav.words'), title: `${w.transliteration} (${w.strongs})`, snippet: w.gloss, href: `/words?q=${encodeURIComponent(w.strongs)}`, icon: 'word',
        })
      }
    })
    LIBRARY_RESOURCES.forEach(r => {
      if (has(r.title) || has(r.description) || has(r.provider)) {
        results.push({
          id: r.id, group: t('nav.library'), title: r.title, snippet: `${r.provider} · ${r.type}`, href: r.url, icon: 'library',
        })
      }
    })
    COURSES.forEach(c => {
      c.lessons.forEach(l => {
        if (has(l.title) || has(l.objective)) {
          results.push({
            id: l.id, group: t('nav.academy'), title: l.title, snippet: c.title, href: `/academy/${c.id}/${l.id}`, icon: 'course',
          })
        }
      })
    })

    const grouped: Hit[] = []
    const counts: Record<string, number> = {}
    for (const hit of results) {
      counts[hit.group] = (counts[hit.group] ?? 0) + 1
      if (counts[hit.group] <= limit) grouped.push(hit)
    }

    if (bible) {
      searchBible(bible, q, 12).forEach(b => {
        grouped.push({
          id: `${b.bookId}-${b.chapter}-${b.verse}`,
          group: t('search.bible'),
          title: `${b.bookName} ${b.chapter}:${b.verse}`,
          snippet: b.text,
          href: `/read?book=${b.bookId}&chapter=${b.chapter}&verse=${b.verse}&translation=${settings.translation}`,
          icon: 'bible',
        })
      })
    }
    return grouped
  }, [q, data, bible, settings.translation, t])

  if (!open) return null

  const go = (href: string) => {
    onClose()
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer')
    } else {
      navigate(href)
    }
  }

  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center px-3 pt-[8vh] sm:pt-[12vh]">
      <div className="absolute inset-0 bg-ink/35 backdrop-blur-[2px] animate-fade-in" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('search.title')}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-lift animate-fade-up"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={18} className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none"
            aria-label={t('search.placeholder')}
          />
          <button onClick={onClose} className="icon-btn h-8 w-8" aria-label={t('common.close')}>
            <X size={16} />
          </button>
        </div>
        <div className="max-h-[58vh] overflow-y-auto p-2">
          {q.length < 2 ? (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-lg text-ink">{t('search.title')}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Search your notes, studies, journal, prayers, saved verses, word studies, library, academy, and Scripture.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {['Luke 15', 'abide', 'grace', 'prayer', 'covenant'].map(term => (
                  <button key={term} onClick={() => setQuery(term)} className="chip hover:border-gold/50 hover:text-ink">
                    {term}
                  </button>
                ))}
              </div>
              {!bible && loadingBible && <p className="mt-6 text-xs text-muted">Preparing Scripture search…</p>}
            </div>
          ) : hits.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-lg text-ink">{t('search.noResults')}</p>
              <p className="mt-2 text-sm text-muted">{t('search.noResultsDesc')}</p>
            </div>
          ) : (
            <div>
              {hits.map((hit, i) => (
                <button
                  key={`${hit.id}-${i}`}
                  onClick={() => go(hit.href)}
                  className={cn(
                    'group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-start transition-colors hover:bg-parchment/70',
                  )}
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-parchment text-forest">
                    {iconFor(hit.icon)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate text-sm font-medium text-ink group-hover:text-forest">{hit.title}</span>
                      <span className="shrink-0 text-[0.62rem] uppercase tracking-[0.1em] text-gold">{hit.group}</span>
                    </span>
                    <span className="mt-0.5 line-clamp-1 block text-xs text-muted" dir="auto">{hit.snippet}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[0.65rem] text-muted">
          <span>{settings.lang === 'ar' ? 'اكتب للبحث في كل مساحتك' : 'Searches everything in your workspace'}</span>
          <kbd className="rounded border border-line bg-parchment px-1.5 py-0.5 font-sans">Esc</kbd>
        </div>
      </div>
    </div>
  )
}
