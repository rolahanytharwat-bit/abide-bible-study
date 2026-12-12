import { useMemo, useState } from 'react'
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ExternalLink,
  Filter,
  Headphones,
  Library,
  MonitorPlay,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { LIBRARY_RESOURCES, LIBRARY_TOPICS, type LibraryResource } from '@/content/library'
import { PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, uid } from '@/lib/utils'

const typeIcon = (type: LibraryResource['type']) => {
  switch (type) {
    case 'video': return <MonitorPlay size={14} />
    case 'podcast': return <Headphones size={14} />
    case 'bible': return <BookOpen size={14} />
    case 'course': return <Sparkles size={14} />
    default: return <Library size={14} />
  }
}

const typeLabel = (type: LibraryResource['type'], ar: boolean) => {
  const map: Record<LibraryResource['type'], [string, string]> = {
    video: ['Video', 'فيديو'],
    course: ['Course', 'دورة'],
    reference: ['Reference', 'مرجع'],
    article: ['Article', 'مقال'],
    bible: ['Bible', 'كتاب مقدس'],
    podcast: ['Podcast', 'بودكاست'],
    book: ['Book', 'كتاب'],
  }
  return map[type][ar ? 1 : 0]
}

export function LibraryPage() {
  const { data, settings, t, save, remove } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState<'all' | 'ar' | 'en'>('all')
  const [type, setType] = useState<'all' | LibraryResource['type']>('all')
  const [topic, setTopic] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const savedIds = useMemo(() => new Set(data.savedResources.map(item => item.resourceId)), [data.savedResources])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return LIBRARY_RESOURCES.filter(resource => {
      if (savedOnly && !savedIds.has(resource.id)) return false
      if (language !== 'all' && resource.language !== language) return false
      if (type !== 'all' && resource.type !== type) return false
      if (topic !== 'all' && !resource.topics.includes(topic)) return false
      if (!q) return true
      return (
        resource.title.toLowerCase().includes(q) ||
        (resource.titleAr ?? '').includes(q) ||
        resource.provider.toLowerCase().includes(q) ||
        resource.description.toLowerCase().includes(q)
      )
    })
  }, [query, language, type, topic, savedOnly, savedIds])

  const toggleSave = (resource: LibraryResource) => {
    const existing = data.savedResources.find(item => item.resourceId === resource.id)
    if (existing) {
      remove('savedResources', existing.id)
      toast(bi('Removed from saved resources', 'أُزيل من المصادر المحفوظة'))
    } else {
      save('savedResources', { id: uid('resource'), resourceId: resource.id, savedAt: new Date().toISOString() })
      toast(t('library.save'))
    }
  }

  const clearFilters = () => {
    setQuery('')
    setLanguage('all')
    setType('all')
    setTopic('all')
    setSavedOnly(false)
  }

  const filtersActive = query || language !== 'all' || type !== 'all' || topic !== 'all' || savedOnly
  const types: LibraryResource['type'][] = ['video', 'course', 'reference', 'article', 'bible', 'podcast', 'book']

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.library')}
        title={t('library.title')}
        description={t('library.subtitle')}
        actions={
          <button onClick={() => setSavedOnly(prev => !prev)} className={cn('btn-secondary', savedOnly && 'border-gold/50 bg-gold-soft/40')}>
            <Bookmark size={15} /> {t('library.saved')} ({savedIds.size})
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="input ps-9"
            placeholder={t('library.searchPlaceholder')}
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label={t('library.searchPlaceholder')}
          />
        </div>
        <button onClick={() => setFiltersOpen(prev => !prev)} className="btn-secondary sm:hidden">
          <Filter size={14} /> {t('common.filter')}
        </button>
        <div className={cn('flex flex-wrap gap-1.5', !filtersOpen && 'hidden sm:flex')}>
          <select className="input w-auto py-2 text-xs" value={language} onChange={e => setLanguage(e.target.value as typeof language)} aria-label={t('library.language')}>
            <option value="all">{bi('All languages', 'كل اللغات')}</option>
            <option value="ar">{t('library.arabic')}</option>
            <option value="en">{t('library.english')}</option>
          </select>
          <select className="input w-auto py-2 text-xs" value={type} onChange={e => setType(e.target.value as typeof type)} aria-label={t('library.type')}>
            <option value="all">{bi('All types', 'كل الأنواع')}</option>
            {types.map(value => (
              <option key={value} value={value}>{typeLabel(value, lang === 'ar')}</option>
            ))}
          </select>
          {filtersActive && (
            <button onClick={clearFilters} className="btn-ghost btn-sm">
              <X size={13} /> {t('common.reset')}
            </button>
          )}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-1.5">
        <button onClick={() => setTopic('all')} className={cn('chip', topic === 'all' && 'chip-active')}>
          {t('common.all')}
        </button>
        {LIBRARY_TOPICS.map(item => (
          <button
            key={item.id}
            onClick={() => setTopic(item.id)}
            className={cn('chip', topic === item.id && 'chip-active')}
          >
            {lang === 'ar' ? item.nameAr : item.name}
          </button>
        ))}
      </div>

      {results.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {results.map(resource => {
            const saved = savedIds.has(resource.id)
            return (
              <article key={resource.id} className="card flex flex-col p-5">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <span className="chip">
                    {typeIcon(resource.type)} {typeLabel(resource.type, lang === 'ar')}
                  </span>
                  <button
                    onClick={() => toggleSave(resource)}
                    className={cn('icon-btn h-7 w-7', saved && 'text-forest')}
                    aria-label={saved ? bi('Remove saved resource', 'أزل المصدر المحفوظ') : t('library.save')}
                    aria-pressed={saved}
                  >
                    {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                  </button>
                </div>
                <h2 className="font-display text-lg leading-snug text-ink">
                  {lang === 'ar' && resource.titleAr ? resource.titleAr : resource.title}
                </h2>
                <p className="mt-0.5 text-[0.68rem] uppercase tracking-[0.08em] text-gold">{resource.provider}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{resource.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  <span className={cn('chip text-[0.6rem]', resource.language === 'ar' && 'border-gold/30')}>
                    {resource.language === 'ar' ? t('library.arabic') : t('library.english')}
                  </span>
                  <span className="chip text-[0.6rem]">{resource.cost}</span>
                </div>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-sm mt-4 w-full"
                >
                  {t('common.open')} <ExternalLink size={12} />
                </a>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line px-6 py-14 text-center">
          <p className="font-display text-lg text-ink">{t('library.noResults')}</p>
          <button onClick={clearFilters} className="btn-secondary mt-4">{t('common.reset')}</button>
        </div>
      )}

      <p className="mt-6 border-t border-line/70 pt-4 text-center text-[0.68rem] leading-relaxed text-muted">
        {t('library.attribution')}
      </p>
    </div>
  )
}
