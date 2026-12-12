import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Bookmark,
  Compass,
  FileText,
  GraduationCap,
  HandHeart,
  Library,
  Languages,
  Loader2,
  NotebookPen,
  Search as SearchIcon,
  Sparkles,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { loadBible, searchBible, type BibleData } from '@/lib/bible'
import { WORD_STUDIES } from '@/content/words'
import { LIBRARY_RESOURCES } from '@/content/library'
import { COURSES } from '@/content/academy'
import { PageHeader } from '@/components/ui/Primitives'
import { cn, excerpt } from '@/lib/utils'

type Scope = 'all' | 'bible' | 'personal' | 'content'
type ResultKind = 'bible' | 'note' | 'study' | 'journal' | 'prayer' | 'bookmark' | 'quiet' | 'teaching' | 'word' | 'library' | 'course'

interface Result {
  id: string
  kind: ResultKind
  group: string
  title: string
  snippet: string
  href: string
}

const iconFor = (kind: ResultKind) => {
  const size = 14
  switch (kind) {
    case 'bible': return <BookOpen size={size} />
    case 'note': return <FileText size={size} />
    case 'study': return <Compass size={size} />
    case 'journal': return <NotebookPen size={size} />
    case 'prayer': return <HandHeart size={size} />
    case 'bookmark': return <Bookmark size={size} />
    case 'quiet': return <Sparkles size={size} />
    case 'teaching': return <FileText size={size} />
    case 'word': return <Languages size={size} />
    case 'library': return <Library size={size} />
    default: return <GraduationCap size={size} />
  }
}

export function SearchPage() {
  const { data, settings, t } = useApp()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<Scope>('all')
  const [bible, setBible] = useState<BibleData | null>(null)
  const [loadingBible, setLoadingBible] = useState(false)

  const q = query.trim().toLowerCase()

  useEffect(() => {
    if (q.length < 2 || scope === 'personal' || scope === 'content') return
    if (bible || loadingBible) return
    setLoadingBible(true)
    loadBible('web')
      .then(setBible)
      .catch(() => undefined)
      .finally(() => setLoadingBible(false))
  }, [q, scope, bible, loadingBible])

  const results = useMemo(() => {
    if (q.length < 2) return [] as Result[]
    const has = (text?: string) => (text ? text.toLowerCase().includes(q) : false)
    const hits: Result[] = []

    if (scope === 'all' || scope === 'bible') {
      if (bible) {
        searchBible(bible, q, 30).forEach(hit => {
          hits.push({
            id: `bible-${hit.bookId}-${hit.chapter}-${hit.verse}`,
            kind: 'bible',
            group: t('search.bible'),
            title: `${hit.bookName} ${hit.chapter}:${hit.verse}`,
            snippet: hit.text,
            href: `/read?book=${hit.bookId}&chapter=${hit.chapter}&verse=${hit.verse}`,
          })
        })
      }
    }

    if (scope === 'all' || scope === 'personal') {
      data.notes.forEach(note => {
        if (has(note.body) || has(note.reference) || note.tags.some(has)) {
          hits.push({
            id: `note-${note.id}`,
            kind: 'note',
            group: t('common.notes'),
            title: note.reference,
            snippet: excerpt(note.body, 160),
            href: `/read?book=${note.bookId}&chapter=${note.chapter}${note.verseStart ? `&verse=${note.verseStart}` : ''}`,
          })
        }
      })
      data.studies.forEach(study => {
        const haystack = [
          study.title,
          study.passage,
          ...Object.values(study.observation),
          ...Object.values(study.interpretation),
          ...Object.values(study.application),
          ...Object.values(study.theology),
          ...study.tags,
        ].join(' ')
        if (has(haystack)) {
          hits.push({
            id: `study-${study.id}`,
            kind: 'study',
            group: t('study.myStudies'),
            title: study.title || study.passage,
            snippet: excerpt(study.observation.notes || study.interpretation.meaning || study.passage, 160),
            href: `/study/${study.id}`,
          })
        }
      })
      data.journal.forEach(entry => {
        if (has(entry.title) || has(entry.body) || has(entry.reference) || entry.tags.some(has)) {
          hits.push({
            id: `journal-${entry.id}`,
            kind: 'journal',
            group: t('journal.title'),
            title: entry.title,
            snippet: excerpt(entry.body, 160),
            href: '/journal',
          })
        }
      })
      data.prayers.forEach(prayer => {
        if (has(prayer.title) || has(prayer.detail) || prayer.tags.some(has)) {
          hits.push({
            id: `prayer-${prayer.id}`,
            kind: 'prayer',
            group: t('prayer.title'),
            title: prayer.title,
            snippet: excerpt(prayer.detail || prayer.answeredNote || prayer.updates.map(u => u.text).join(' '), 160),
            href: '/prayer',
          })
        }
      })
      data.quiet.forEach(session => {
        if (has(session.reflection) || has(session.prayer) || has(session.application) || has(session.passage)) {
          hits.push({
            id: `quiet-${session.id}`,
            kind: 'quiet',
            group: t('quiet.title'),
            title: session.passage,
            snippet: excerpt(session.reflection || session.prayer || session.application, 160),
            href: '/quiet',
          })
        }
      })
      data.teaching.forEach(plan => {
        if (has(plan.title) || has(plan.objective) || has(plan.passage) || has(plan.questions)) {
          hits.push({
            id: `teach-${plan.id}`,
            kind: 'teaching',
            group: t('ministry.myPlans'),
            title: plan.title,
            snippet: excerpt(plan.objective || plan.passage, 160),
            href: `/ministry/${plan.id}`,
          })
        }
      })
      data.bookmarks.forEach(bookmark => {
        if (has(bookmark.reference) || has(bookmark.label)) {
          hits.push({
            id: `bm-${bookmark.id}`,
            kind: 'bookmark',
            group: t('dashboard.savedVerses'),
            title: bookmark.reference,
            snippet: bookmark.label ?? '',
            href: `/read?book=${bookmark.bookId}&chapter=${bookmark.chapter}&verse=${bookmark.verse}`,
          })
        }
      })
    }

    if (scope === 'all' || scope === 'content') {
      WORD_STUDIES.forEach(word => {
        if (has(word.word) || has(word.transliteration) || has(word.strongs) || has(word.gloss) || has(word.context)) {
          hits.push({
            id: `word-${word.id}`,
            kind: 'word',
            group: t('nav.words'),
            title: `${word.transliteration} · ${word.strongs}`,
            snippet: word.gloss,
            href: '/words',
          })
        }
      })
      LIBRARY_RESOURCES.forEach(resource => {
        if (has(resource.title) || has(resource.titleAr) || has(resource.provider) || has(resource.description)) {
          hits.push({
            id: `lib-${resource.id}`,
            kind: 'library',
            group: t('nav.library'),
            title: lang === 'ar' && resource.titleAr ? resource.titleAr : resource.title,
            snippet: excerpt(resource.description, 160),
            href: '/library',
          })
        }
      })
      COURSES.forEach(course => {
        const lessonText = course.lessons.map(lesson => `${lesson.title} ${lesson.objective}`).join(' ')
        if (has(course.title) || has(course.titleAr) || has(course.description) || has(lessonText)) {
          hits.push({
            id: `course-${course.id}`,
            kind: 'course',
            group: t('nav.academy'),
            title: lang === 'ar' && course.titleAr ? course.titleAr : course.title,
            snippet: excerpt(course.description, 160),
            href: `/academy/${course.id}`,
          })
        }
      })
    }

    return hits
  }, [q, scope, bible, data, lang, t])

  const grouped = useMemo(() => {
    const map = new Map<string, Result[]>()
    results.forEach(result => {
      const list = map.get(result.group) ?? []
      list.push(result)
      map.set(result.group, list)
    })
    return Array.from(map.entries())
  }, [results])

  const scopes: { id: Scope; label: string }[] = [
    { id: 'all', label: t('search.all') },
    { id: 'bible', label: t('search.bible') },
    { id: 'personal', label: bi('My notes & records', 'ملاحظاتي وسجلاتي') },
    { id: 'content', label: bi('Library & learning', 'المكتبة والتعلّم') },
  ]

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.search')}
        title={t('search.title')}
        description={t('search.placeholder')}
      />

      <div className="relative mb-4">
        <SearchIcon size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" />
        <input
          className="input py-3.5 ps-11 text-base"
          autoFocus
          placeholder={t('search.placeholder')}
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label={t('search.placeholder')}
        />
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        <span className="me-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted">{t('search.scope')}</span>
        {scopes.map(item => (
          <button
            key={item.id}
            onClick={() => setScope(item.id)}
            className={cn('chip', scope === item.id && 'chip-active')}
          >
            {item.label}
          </button>
        ))}
      </div>

      {q.length < 2 ? (
        <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
          <SearchIcon size={22} className="mx-auto text-muted" />
          <p className="mt-3 text-sm text-muted">{t('search.placeholder')}</p>
          <p className="mt-1 text-[0.68rem] text-muted/70">⌘K / Ctrl+K</p>
        </div>
      ) : results.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
          {loadingBible ? (
            <Loader2 size={20} className="mx-auto animate-spin text-sage" />
          ) : (
            <SearchIcon size={22} className="mx-auto text-muted" />
          )}
          <p className="mt-3 font-display text-lg text-ink">{t('search.noResults')}</p>
          <p className="mt-1 text-sm text-muted">{t('search.noResultsDesc')}</p>
          {(scope === 'all' || scope === 'bible') && !bible && (
            <p className="mt-2 text-[0.68rem] text-muted">{t('search.bibleHint')}</p>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-xs text-muted">{results.length} {t('search.results')}</p>
          {grouped.map(([group, items]) => (
            <section key={group}>
              <h2 className="mb-2 flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold">
                {group}
                <span className="text-muted/60">{items.length}</span>
              </h2>
              <div className="space-y-1.5">
                {items.map(item => (
                  <Link
                    key={item.id}
                    to={item.href}
                    className="flex items-start gap-3 rounded-xl border border-line/70 bg-surface/60 px-3.5 py-3 transition-colors hover:border-sage/50 hover:bg-surface"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-parchment text-forest">
                      {iconFor(item.kind)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-ink">{item.title}</span>
                      {item.snippet && (
                        <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted" dir="auto">
                          {item.snippet}
                        </span>
                      )}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
