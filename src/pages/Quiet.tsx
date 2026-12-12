import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  Check,
  Clock3,
  Feather,
  Pause,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  Timer,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { BOOKS, bookById } from '@/data/books'
import { QUIET_SEGMENTS, QUIET_STRUCTURES } from '@/content/prompts'
import { EmptyState, PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, formatDate, formatShortDate, todayISO, uid } from '@/lib/utils'
import type { QuietSession } from '@/lib/types'

const segmentKey: Record<string, string> = {
  prepare: 'quiet.preparation',
  read: 'quiet.read',
  observe: 'quiet.observe',
  reflect: 'quiet.reflect',
  prayer: 'quiet.prayer',
  apply: 'quiet.apply',
  closing: 'quiet.closing',
}

export function Quiet() {
  const { data, settings, updateSettings, t, save, remove, logReading } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)
  const today = todayISO()
  const existing = useMemo(() => data.quiet.find(q => q.date === today), [data.quiet, today])

  const preferred = [5, 10, 20, 30].reduce((best, value) =>
    Math.abs(value - settings.quietMinutes) < Math.abs(best - settings.quietMinutes) ? value : best,
  )

  const [duration, setDuration] = useState(preferred)
  const [active, setActive] = useState(false)
  const [passage, setPassage] = useState(existing?.passage ?? 'Luke 1')
  const [bookId, setBookId] = useState(existing?.bookId ?? 'Luke')
  const [chapter, setChapter] = useState(existing?.chapter ?? 1)
  const [doneSegments, setDoneSegments] = useState<string[]>(
    existing ? existing.segments.filter(s => s.done).map(s => s.id) : [],
  )
  const [reflection, setReflection] = useState(existing?.reflection ?? '')
  const [prayer, setPrayer] = useState(existing?.prayer ?? '')
  const [application, setApplication] = useState(existing?.application ?? '')
  const [gratitude, setGratitude] = useState(existing?.gratitude ?? '')
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setElapsed(prev => prev + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])

  const structure = QUIET_STRUCTURES[duration] ?? QUIET_STRUCTURES[20]
  const segments = QUIET_SEGMENTS.filter(segment => structure.includes(segment.id))
  const requiredIds = segments.filter(segment => segment.required).map(segment => segment.id)
  const canFinish = requiredIds.every(id => doneSegments.includes(id))
  const minutes = Math.max(1, Math.round(elapsed / 60))
  const displayMinutes = elapsed ? minutes : duration
  const seconds = elapsed % 60

  const begin = () => {
    setActive(true)
    setRunning(true)
    startedRef.current = true
    if (!passage) setPassage(`${bookById(bookId)?.name ?? bookId} ${chapter}`)
  }

  const toggleSegment = (id: string) => {
    setDoneSegments(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]))
  }

  const saveSession = () => {
    const id = existing?.id ?? uid('quiet')
    const session: QuietSession = {
      id,
      date: today,
      passage,
      bookId,
      chapter,
      segments: structure.map(segmentId => ({ id: segmentId, done: doneSegments.includes(segmentId) })),
      reflection,
      prayer,
      application,
      gratitude,
      minutes: Math.max(1, elapsed ? Math.round(elapsed / 60) : Math.max(1, Math.round(duration / 2))),
      createdAt: existing?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    save('quiet', session)
    logReading(bookId, chapter, 'quiet')
    toast(t('quiet.saved'))
    setRunning(false)
    setActive(false)
  }

  const recent = useMemo(
    () => [...data.quiet].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6),
    [data.quiet],
  )
  const weekMinutes = data.quiet
    .filter(session => {
      const date = new Date(`${session.date}T12:00:00`)
      return Date.now() - date.getTime() < 7 * 86400000
    })
    .reduce((sum, session) => sum + session.minutes, 0)

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.quiet')}
        title={t('quiet.title')}
        description={t('quiet.subtitle')}
        actions={
          existing ? (
            <span className="chip border-sage/40 bg-sage/15 text-forest">
              <Check size={12} /> {t('common.today')}
            </span>
          ) : (
            <button onClick={begin} className="btn-primary">
              <Feather size={15} /> {t('quiet.begin')}
            </button>
          )
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-5">
          {!active ? (
            <section className="card overflow-hidden">
              <div className="border-b border-line/70 bg-parchment/30 px-5 py-4 sm:px-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow mb-1">{existing ? t('quiet.resume') : t('quiet.begin')}</p>
                    <h2 className="font-display text-2xl text-ink">
                      {existing ? existing.passage : bi('A quiet space, unhurried', 'مساحة هادئة بلا عجلة')}
                    </h2>
                    <p className="mt-1 text-xs text-muted">
                      {existing ? formatDate(existing.date, lang) : t('quiet.noSessionDesc')}
                    </p>
                  </div>
                  <Feather className="text-sage" size={22} />
                </div>
              </div>
              <div className="px-5 py-6 sm:px-7">
                <p className="scripture max-w-xl text-[1.05rem] leading-[1.9]">{t('quiet.closingText')}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="quiet-book">{t('reader.chooseBook')}</label>
                    <select
                      id="quiet-book"
                      className="input text-sm"
                      value={bookId}
                      onChange={e => {
                        setBookId(e.target.value)
                        const meta = bookById(e.target.value)
                        setChapter(1)
                        setPassage(`${meta?.name ?? e.target.value} 1`)
                      }}
                    >
                      {BOOKS.map(book => (
                        <option key={book.id} value={book.id}>{lang === 'ar' ? book.nameAr : book.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor="quiet-chapter">{t('reader.chooseChapter')}</label>
                    <select
                      id="quiet-chapter"
                      className="input text-sm"
                      value={chapter}
                      onChange={e => {
                        const value = Number(e.target.value)
                        setChapter(value)
                        setPassage(`${bookById(bookId)?.name ?? bookId} ${value}`)
                      }}
                    >
                      {Array.from({ length: bookById(bookId)?.chapters ?? 1 }, (_, i) => i + 1).map(value => (
                        <option key={value} value={value}>{value}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="label">{t('quiet.duration')}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[5, 10, 20, 30].map(value => (
                      <button
                        key={value}
                        onClick={() => {
                          setDuration(value)
                          updateSettings({ quietMinutes: value })
                        }}
                        className={cn('chip', duration === value && 'chip-active')}
                      >
                        {value} {t('quiet.minutesShort')}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button onClick={begin} className="btn-primary">
                    <Play size={14} /> {existing ? t('quiet.resume') : t('quiet.begin')}
                  </button>
                  <Link to={`/read?book=${bookId}&chapter=${chapter}`} className="btn-secondary">
                    <BookOpen size={14} /> {t('quiet.read')}
                  </Link>
                </div>
              </div>
            </section>
          ) : (
            <section className="card p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="eyebrow mb-1">{t('quiet.preparation')}</p>
                  <h2 className="font-display text-2xl text-ink">{passage}</h2>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">
                    {t('quiet.preparationText')}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-parchment/40 px-4 py-3 text-center">
                  <p className="font-display text-2xl tabular-nums text-ink">
                    {String(displayMinutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </p>
                  <button
                    onClick={() => setRunning(prev => !prev)}
                    className="mt-1 inline-flex items-center gap-1 text-[0.68rem] text-muted hover:text-ink"
                  >
                    {running ? <Pause size={11} /> : <Play size={11} />}
                    {running ? t('common.paused') : t('common.start')}
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-1.5">
                {segments.map(segment => {
                  const done = doneSegments.includes(segment.id)
                  return (
                    <button
                      key={segment.id}
                      onClick={() => toggleSegment(segment.id)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-start transition-colors',
                        done
                          ? 'border-sage/40 bg-sage/10'
                          : 'border-line/80 bg-surface hover:border-sage/40 hover:bg-parchment/40',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[0.6rem]',
                          done ? 'border-sage/50 bg-sage/25 text-forest' : 'border-line text-muted',
                        )}
                      >
                        {done ? <Check size={12} /> : segment.minutes}
                      </span>
                      <span className={cn('flex-1 text-sm', done ? 'text-muted' : 'text-ink')}>
                        {t(segmentKey[segment.id] ?? segment.label)}
                      </span>
                      <span className="text-[0.62rem] text-muted">{segment.minutes} {t('quiet.minutesShort')}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6 grid gap-4">
                <div>
                  <label className="label" htmlFor="quiet-reflect">{t('quiet.reflect')}</label>
                  <textarea
                    id="quiet-reflect"
                    className="input min-h-[6rem] resize-y text-sm leading-relaxed"
                    value={reflection}
                    onChange={e => setReflection(e.target.value)}
                    placeholder={bi('What did you notice about God, and about yourself?', 'ماذا لاحظت عن الله وعن نفسك؟')}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="quiet-prayer">{t('quiet.prayer')}</label>
                  <textarea
                    id="quiet-prayer"
                    className="input min-h-[5rem] resize-y text-sm leading-relaxed"
                    value={prayer}
                    onChange={e => setPrayer(e.target.value)}
                    placeholder={bi('Pray honestly. Short words are enough.', 'صلِّ بصدق. الكلمات القصيرة تكفي.')}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label" htmlFor="quiet-apply">{t('quiet.apply')}</label>
                    <textarea
                      id="quiet-apply"
                      className="input min-h-[4.5rem] resize-y text-sm leading-relaxed"
                      value={application}
                      onChange={e => setApplication(e.target.value)}
                      placeholder={bi('One concrete step this week…', 'خطوة عملية واحدة هذا الأسبوع…')}
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="quiet-gratitude">{t('journal.gratitude')}</label>
                    <textarea
                      id="quiet-gratitude"
                      className="input min-h-[4.5rem] resize-y text-sm leading-relaxed"
                      value={gratitude}
                      onChange={e => setGratitude(e.target.value)}
                      placeholder={bi('Name three gifts…', 'اذكر ثلاث عطايا…')}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button onClick={saveSession} className="btn-primary" disabled={!canFinish && !reflection && !prayer}>
                  <Save size={14} /> {t('quiet.saveSession')}
                </button>
                <Link to={`/read?book=${bookId}&chapter=${chapter}`} className="btn-secondary btn-sm">
                  <BookOpen size={13} /> {t('quiet.read')}
                </Link>
                <button
                  onClick={() => {
                    setElapsed(0)
                    setRunning(false)
                  }}
                  className="btn-ghost btn-sm"
                >
                  <RotateCcw size={13} /> {t('common.reset')}
                </button>
                {!canFinish && (
                  <span className="text-[0.68rem] text-muted">
                    {bi('Complete the required steps when you are ready.', 'أكمل الخطوات المطلوبة عندما تكون مستعدًا.')}
                  </span>
                )}
              </div>
            </section>
          )}

          {existing && (
            <section className="card p-5">
              <div className="mb-3 flex items-center justify-between">
                <p className="eyebrow">{t('common.today')} · {t('quiet.saved')}</p>
                <Check size={15} className="text-sage" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Summary label={t('quiet.reflect')} value={existing.reflection} />
                <Summary label={t('quiet.prayer')} value={existing.prayer} />
                <Summary label={t('quiet.apply')} value={existing.application} />
                <Summary label={t('journal.gratitude')} value={existing.gratitude} />
              </div>
              <div className="mt-4 flex items-center gap-3 border-t border-line/70 pt-3 text-xs text-muted">
                <Clock3 size={13} />
                {existing.passage} · {existing.minutes} {t('quiet.minutesShort')}
                <button
                  onClick={() => {
                    if (confirm(bi('Delete this quiet time?', 'حذف وقت الخلوة هذا؟'))) {
                      remove('quiet', existing.id)
                      toast(t('common.delete'))
                    }
                  }}
                  className="ms-auto text-danger hover:underline"
                >
                  {t('common.delete')}
                </button>
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-4">
          <section className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">{t('dashboard.thisWeek')}</p>
              <Timer size={15} className="text-sage" />
            </div>
            <p className="font-display text-3xl text-ink">{weekMinutes}<span className="ms-1 text-sm font-sans text-muted">{t('quiet.minutesShort')}</span></p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{t('dashboard.weekNote')}</p>
            <div className="mt-3 flex flex-wrap gap-1">
              {[5, 10, 20, 30].map(value => (
                <button
                  key={value}
                  onClick={() => {
                    setDuration(value)
                    updateSettings({ quietMinutes: value })
                  }}
                  className={cn('chip text-[0.62rem]', settings.quietMinutes === value && 'chip-active')}
                >
                  {value} {t('quiet.minutesShort')}
                </button>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">{t('quiet.recent')}</p>
              <Clock3 size={15} className="text-sage" />
            </div>
            {recent.length ? (
              <div className="space-y-2">
                {recent.map(session => (
                  <div key={session.id} className="rounded-xl border border-line/70 px-3 py-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="truncate text-xs font-medium text-ink">{session.passage}</p>
                      <span className="shrink-0 text-[0.6rem] text-muted">{formatShortDate(session.date, lang)}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[0.68rem] text-muted" dir="auto">
                      {session.reflection || session.prayer || `${session.minutes} ${t('quiet.minutesShort')}`}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">{t('quiet.noSession')}</p>
            )}
          </section>

          <section className="card p-5">
            <p className="eyebrow mb-2">{t('quiet.soap')}</p>
            <p className="text-[0.7rem] leading-relaxed text-muted">
              {bi(
                'Scripture · Observation · Application · Prayer. The fields above follow this simple rhythm.',
                'النص · الملاحظة · التطبيق · الصلاة. الحقول أعلاه تتبع هذا الإيقاع البسيط.',
              )}
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}

function Summary({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div>
      <p className="label">{label}</p>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink/85" dir="auto">{value}</p>
    </div>
  )
}
