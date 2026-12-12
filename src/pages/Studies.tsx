import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  FileText,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { LUKE_STUDIES_ALL, lukeStudyById } from '@/content/luke'
import { EmptyState, PageHeader, ProgressLine, SectionHeading } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, formatShortDate } from '@/lib/utils'
import type { StudyStatus } from '@/lib/types'

type Filter = 'all' | 'draft' | 'complete'

export function Studies() {
  const { data, settings, t, remove } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [guidedQuery, setGuidedQuery] = useState('')

  const doneSessions = useMemo(
    () => new Set(data.studies.map(s => s.sessionId).filter((id): id is string => Boolean(id))),
    [data.studies],
  )
  const inProgressSessions = useMemo(
    () => new Set(data.studies.filter(s => s.status !== 'complete').map(s => s.sessionId).filter(Boolean)),
    [data.studies],
  )

  const personalStudies = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...data.studies]
      .filter(study => {
        if (filter === 'draft') return study.status === 'draft'
        if (filter === 'complete') return study.status === 'complete'
        return true
      })
      .filter(study => {
        if (!q) return true
        return (
          study.title.toLowerCase().includes(q) ||
          study.passage.toLowerCase().includes(q) ||
          study.observation.notes.toLowerCase().includes(q)
        )
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  }, [data.studies, filter, query])

  const guided = useMemo(() => {
    const q = guidedQuery.trim().toLowerCase()
    return LUKE_STUDIES_ALL.filter(study => {
      if (!q) return true
      return (
        study.title.toLowerCase().includes(q) ||
        study.reference.toLowerCase().includes(q) ||
        study.objective.toLowerCase().includes(q) ||
        (study.titleAr ?? '').includes(q)
      )
    })
  }, [guidedQuery])

  const guidedDone = LUKE_STUDIES_ALL.filter(s => doneSessions.has(s.id)).length
  const guidedProgress = Math.round((guidedDone / LUKE_STUDIES_ALL.length) * 100)

  const continueGuided = LUKE_STUDIES_ALL.find(s => !doneSessions.has(s.id)) ?? LUKE_STUDIES_ALL[0]
  const nextGuided = LUKE_STUDIES_ALL.find(s => !doneSessions.has(s.id))

  const filterLabel = (status: StudyStatus) =>
    status === 'complete' ? t('common.completed') : status === 'draft' ? t('common.draft') : t('common.inProgress')

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.study')}
        title={t('study.title')}
        description={t('study.subtitle')}
        actions={
          <button onClick={() => navigate('/study/new')} className="btn-primary">
            <Plus size={15} /> {t('study.newStudy')}
          </button>
        }
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="card p-5 md:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="eyebrow mb-1">{t('study.lukePlan')}</p>
              <h2 className="font-display text-xl text-ink">{t('study.guided')}</h2>
              <p className="mt-1 max-w-lg text-sm text-muted">{t('study.guidedDesc')}</p>
            </div>
            <Compass className="hidden shrink-0 text-sage sm:block" size={24} />
          </div>
          <div className="mt-4">
            <ProgressLine value={guidedProgress} label={`${guidedDone} / ${LUKE_STUDIES_ALL.length}`} />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={`/study/guide/${continueGuided.id}`} className="btn-primary">
              <BookOpen size={15} /> {doneSessions.size ? t('study.continueGuide') : t('study.beginGuide')}
            </Link>
            {nextGuided && (
              <span className="chip">
                {bi('Next', 'التالي')}: {nextGuided.reference}
              </span>
            )}
          </div>
        </div>
        <div className="card flex flex-col justify-between bg-forest p-5 text-ivory">
          <div>
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-soft/90">
              {t('study.method')}
            </p>
            <ol className="space-y-2 text-sm text-ivory/85">
              <li><span className="text-gold-soft">1.</span> {t('study.observation')} — {t('study.observationQ')}</li>
              <li><span className="text-gold-soft">2.</span> {t('study.interpretation')} — {t('study.interpretationQ')}</li>
              <li><span className="text-gold-soft">3.</span> {t('study.applicationTab')} — {t('study.applicationQ')}</li>
              <li><span className="text-gold-soft">4.</span> {t('study.theologyTab')} — {t('study.theologyQ')}</li>
            </ol>
          </div>
          <p className="mt-4 text-[0.68rem] leading-relaxed text-ivory/55">{t('study.privateNote')}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section>
          <SectionHeading
            title={t('study.myStudies')}
            action={
              <span className="text-xs text-muted">{data.studies.length}</span>
            }
          />
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {(['all', 'draft', 'complete'] as Filter[]).map(option => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={cn('chip', filter === option && 'chip-active')}
              >
                {option === 'all' ? t('study.filterAll') : option === 'draft' ? t('study.filterDraft') : t('study.filterComplete')}
              </button>
            ))}
            <div className="relative ms-auto w-full sm:w-44">
              <Search size={13} className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                className="input py-1.5 ps-8 text-xs"
                placeholder={t('common.search')}
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label={t('common.search')}
              />
            </div>
          </div>

          {personalStudies.length ? (
            <div className="space-y-2.5">
              {personalStudies.map(study => (
                <div key={study.id} className="card group p-4">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/study/${study.id}`} className="min-w-0 flex-1">
                      <p className="truncate font-medium text-ink group-hover:text-forest">{study.title}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {study.passage} · {formatShortDate(study.updatedAt, lang)}
                      </p>
                    </Link>
                    <span className="chip shrink-0">{filterLabel(study.status)}</span>
                  </div>
                  {study.observation.notes && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted" dir="auto">
                      {study.observation.notes}
                    </p>
                  )}
                  <div className="mt-3 flex items-center gap-2">
                    <Link to={`/study/${study.id}`} className="link-quiet text-xs">
                      {t('common.continue')} <ArrowRight size={12} className="inline" />
                    </Link>
                    <button
                      onClick={() => {
                        if (confirm(t('study.deleteConfirm'))) {
                          remove('studies', study.id)
                          toast(t('common.delete'))
                        }
                      }}
                      className="ms-auto text-muted transition-colors hover:text-danger"
                      aria-label={t('common.delete')}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<FileText size={19} />}
              title={query || filter !== 'all' ? t('study.noMatch') : t('study.noStudies')}
              description={t('study.noStudiesDesc')}
              action={
                <button onClick={() => navigate('/study/new')} className="btn-secondary">
                  <Plus size={14} /> {t('study.newStudy')}
                </button>
              }
            />
          )}
        </section>

        <section>
          <SectionHeading
            title={t('study.guided')}
            action={<span className="text-xs text-muted">{LUKE_STUDIES_ALL.length}</span>}
          />
          <div className="relative mb-3">
            <Search size={14} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              className="input ps-9 text-sm"
              placeholder={bi('Search the Luke studies…', 'ابحث في دراسات لوقا…')}
              value={guidedQuery}
              onChange={e => setGuidedQuery(e.target.value)}
              aria-label={bi('Search the Luke studies', 'ابحث في دراسات لوقا')}
            />
          </div>
          <div className="max-h-[42rem] space-y-1.5 overflow-y-auto pe-1">
            {guided.map(study => {
              const done = doneSessions.has(study.id)
              const started = inProgressSessions.has(study.id)
              const personal = data.studies.find(s => s.sessionId === study.id)
              return (
                <Link
                  key={study.id}
                  to={`/study/guide/${study.id}`}
                  className="flex items-start gap-3 rounded-xl border border-line/70 bg-surface/60 px-3.5 py-3 transition-colors hover:border-sage/50 hover:bg-surface"
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.65rem]',
                      done
                        ? 'border-sage/50 bg-sage/20 text-forest'
                        : started
                          ? 'border-gold/40 bg-gold-soft/40 text-ink'
                          : 'border-line text-muted',
                    )}
                  >
                    {done ? <Check size={12} /> : study.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink">{lang === 'ar' && study.titleAr ? study.titleAr : study.title}</p>
                    <p className="mt-0.5 text-[0.68rem] text-muted">{study.reference}</p>
                    <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-muted">{study.objective}</p>
                  </div>
                  {personal && (
                    <span className="mt-1 shrink-0 text-[0.6rem] text-sage" title={bi('Added to your studies', 'أُضيفت إلى دراساتك')}>
                      <Sparkles size={13} />
                    </span>
                  )}
                </Link>
              )
            })}
            {guided.length === 0 && (
              <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
                {t('common.empty')}
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
