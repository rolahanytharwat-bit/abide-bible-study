import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  Circle,
  Clock3,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Settings2,
  Trash2,
  X,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { BOOKS, bookById } from '@/data/books'
import {
  commentsForPlan,
  flattenPlan,
  formatChapterRange,
  isScheduledDay,
  nextPlanChapters,
  planProgress,
  recommendedSequence,
} from '@/lib/plans'
import { createLukePlan } from '@/lib/storage'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, PageHeader, ProgressLine, SectionHeading } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import {
  cn,
  formatDate,
  formatShortDate,
  relativeDays,
  todayISO,
  uid,
} from '@/lib/utils'
import type { Plan, PlanBook } from '@/lib/types'

const DAYS = [
  { id: 1, en: 'Mon', ar: 'الاثنين' },
  { id: 2, en: 'Tue', ar: 'الثلاثاء' },
  { id: 3, en: 'Wed', ar: 'الأربعاء' },
  { id: 4, en: 'Thu', ar: 'الخميس' },
  { id: 5, en: 'Fri', ar: 'الجمعة' },
  { id: 6, en: 'Sat', ar: 'السبت' },
  { id: 0, en: 'Sun', ar: 'الأحد' },
]

export function Plans() {
  const {
    data,
    settings,
    t,
    addPlan,
    updatePlan,
    deletePlan,
    setPlanStatus,
    togglePlanChapter,
    logReading,
  } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [createOpen, setCreateOpen] = useState(false)
  const [adjustOpen, setAdjustOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Plan | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)

  const activePlan = data.plans.find(p => p.status === 'active')
  const pausedPlans = data.plans.filter(p => p.status === 'paused')
  const completedPlans = data.plans.filter(p => p.status === 'completed')

  const activeNext = activePlan ? nextPlanChapters(activePlan, activePlan.chaptersPerDay) : []
  const progress = activePlan ? planProgress(activePlan) : null
  const doneKeys = new Set(activePlan?.completedChapters ?? [])
  const scheduledToday = activePlan ? isScheduledDay(activePlan) : false
  const history = useMemo(
    () => [...data.readingLog].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 40),
    [data.readingLog],
  )

  // Create-plan draft state
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [startDate, setStartDate] = useState(todayISO())
  const [chaptersPerDay, setChaptersPerDay] = useState(1)
  const [pace, setPace] = useState<Plan['pace']>('daily')
  const [customDays, setCustomDays] = useState<number[]>([1, 3, 5])
  const [draftItems, setDraftItems] = useState<PlanBook[]>([])
  const [pickerBook, setPickerBook] = useState('Luke')
  const [pickerChapters, setPickerChapters] = useState<number[]>([])

  const resetDraft = () => {
    setTitle('')
    setDescription('')
    setStartDate(todayISO())
    setChaptersPerDay(1)
    setPace('daily')
    setCustomDays([1, 3, 5])
    setDraftItems([])
    setPickerBook('Luke')
    setPickerChapters([])
  }

  const openCreate = (bookId?: string) => {
    resetDraft()
    if (bookId) {
      const meta = bookById(bookId)
      setPickerBook(bookId)
      if (meta) {
        setPickerChapters(Array.from({ length: meta.chapters }, (_, i) => i + 1))
        setTitle(meta.name)
      }
    }
    setCreateOpen(true)
  }

  const pickerMeta = bookById(pickerBook)
  const draftTotal = draftItems.reduce((sum, item) => sum + item.chapters.length, 0)

  const addPickerSelection = () => {
    if (!pickerChapters.length) return
    setDraftItems(prev => {
      const existing = prev.find(item => item.bookId === pickerBook)
      if (existing) {
        return prev.map(item =>
          item.bookId === pickerBook
            ? { ...item, chapters: Array.from(new Set([...item.chapters, ...pickerChapters])).sort((a, b) => a - b) }
            : item,
        )
      }
      return [...prev, { bookId: pickerBook, chapters: [...pickerChapters].sort((a, b) => a - b) }]
    })
    if (!title.trim()) setTitle(bookById(pickerBook)?.name ?? '')
    setPickerChapters([])
  }

  const createPlan = () => {
    if (!draftItems.length) return
    const plan: Plan = {
      id: uid('plan'),
      title: title.trim() || bi('My reading plan', 'خطة قراءتي'),
      description: description.trim(),
      items: draftItems,
      startDate,
      status: 'active',
      completedChapters: [],
      chaptersPerDay: Math.max(1, chaptersPerDay),
      pace,
      customDays: pace === 'custom' ? customDays : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      kind: 'custom',
    }
    if (activePlan) updatePlan(activePlan.id, { status: 'paused' })
    addPlan(plan)
    setCreateOpen(false)
    resetDraft()
    toast(t('plans.createPlan'))
  }

  const startLukePlan = () => {
    if (activePlan && activePlan.kind !== 'luke') {
      updatePlan(activePlan.id, { status: 'paused' })
    }
    const existing = data.plans.find(p => p.kind === 'luke')
    if (existing) {
      updatePlan(existing.id, { status: 'active' })
      return
    }
    addPlan(createLukePlan())
    toast(t('plans.startLuke'))
  }

  const markNext = () => {
    if (!activePlan || !activeNext.length) return
    activeNext.forEach(c => togglePlanChapter(activePlan.id, c.bookId, c.chapter, true))
    toast(`${activeNext.map(c => `${c.bookName} ${c.chapter}`).join(', ')}`)
  }

  const markAllNext = () => {
    if (!activePlan) return
    const next = nextPlanChapters(activePlan, 1000)
    next.forEach(c => togglePlanChapter(activePlan.id, c.bookId, c.chapter, true))
    toast(t('common.completed'))
  }

  const restartPlan = (plan: Plan) => {
    updatePlan(plan.id, { completedChapters: [], status: 'active', startDate: todayISO() })
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.plans')}
        title={t('plans.title')}
        description={t('plans.subtitle')}
        actions={
          <>
            <button onClick={() => setHistoryOpen(true)} className="btn-secondary">
              <Clock3 size={15} /> {t('plans.readingHistory')}
            </button>
            <button onClick={() => openCreate()} className="btn-primary">
              <Plus size={15} /> {t('plans.create')}
            </button>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {activePlan ? (
            <section className="card overflow-hidden">
              <div className="border-b border-line/70 bg-parchment/30 px-5 py-4 sm:px-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow mb-1">{t('plans.active')}</p>
                    <h2 className="font-display text-2xl text-ink">{activePlan.title}</h2>
                    <p className="mt-1 text-xs text-muted">
                      {t('plans.startDate')}: {formatDate(activePlan.startDate, lang)} · {commentsForPlan(activePlan)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setAdjustOpen(true)}
                      className="btn-ghost btn-sm"
                      title={t('plans.adjust')}
                    >
                      <Settings2 size={14} /> {t('plans.adjust')}
                    </button>
                    <button
                      onClick={() => setPlanStatus(activePlan.id, 'paused')}
                      className="btn-ghost btn-sm"
                    >
                      <Pause size={14} /> {t('plans.pause')}
                    </button>
                  </div>
                </div>
              </div>

              <div className="px-5 py-5 sm:px-7">
                <ProgressLine
                  value={progress?.percent ?? 0}
                  label={`${progress?.completed ?? 0} / ${progress?.total ?? 0} ${t('common.chapters')}`}
                />
                {!scheduledToday && (
                  <p className="mt-3 rounded-lg border border-gold/25 bg-gold-soft/30 px-3 py-2 text-xs text-ink/80">
                    {t('dashboard.restDesc')}
                  </p>
                )}
                <div className="mt-5">
                  <p className="label">{bi('Next up', 'التالي')}</p>
                  {activeNext.length ? (
                    <div className="flex flex-wrap gap-2">
                      {activeNext.map(c => (
                        <Link
                          key={c.key}
                          to={`/read?book=${c.bookId}&chapter=${c.chapter}`}
                          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm text-ink transition-colors hover:border-sage/60 hover:bg-parchment/60"
                        >
                          <BookOpen size={14} className="text-sage" />
                          {lang === 'ar' ? c.bookNameAr : c.bookName} {c.chapter}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted">{t('plans.completedPlanDesc')}</p>
                  )}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {activeNext[0] && (
                    <>
                      <Link
                        to={`/read?book=${activeNext[0].bookId}&chapter=${activeNext[0].chapter}`}
                        className="btn-primary"
                      >
                        <BookOpen size={15} /> {t('plans.continueReading')}
                      </Link>
                      <button onClick={markNext} className="btn-secondary">
                        <Check size={15} /> {t('plans.markChapter')}
                      </button>
                    </>
                  )}
                  <button onClick={markAllNext} className="btn-ghost btn-sm">
                    {bi('Mark all read', 'علّم الكل كمقروء')}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(t('plans.deleteConfirm'))) {
                        deletePlan(activePlan.id)
                        toast(t('common.delete'))
                      }
                    }}
                    className="btn-ghost btn-sm text-danger"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="border-t border-line/70">
                <div className="flex items-center justify-between px-5 py-3 sm:px-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {bi('Chapters', 'الأصحاحات')}
                  </p>
                  <p className="text-[0.7rem] text-muted">{flattenPlan(activePlan).length}</p>
                </div>
                <div className="max-h-64 overflow-y-auto px-4 pb-4 sm:px-6">
                  {activePlan.items.map(item => {
                    const meta = bookById(item.bookId)
                    return (
                      <div key={item.bookId} className="mb-3">
                        <p className="mb-1.5 px-1 text-xs font-medium text-ink">
                          {meta ? (lang === 'ar' ? meta.nameAr : meta.name) : item.bookId}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {item.chapters.map(chapter => {
                            const key = `${item.bookId}:${chapter}`
                            const done = doneKeys.has(key)
                            return (
                              <button
                                key={key}
                                onClick={() => {
                                  togglePlanChapter(activePlan.id, item.bookId, chapter, !done)
                                  if (!done) logReading(item.bookId, chapter, 'plan')
                                }}
                                className={cn(
                                  'flex h-8 w-8 items-center justify-center rounded-lg border text-[0.7rem] transition-colors',
                                  done
                                    ? 'border-sage/50 bg-sage/20 text-forest'
                                    : 'border-line bg-surface text-muted hover:border-sage/50 hover:text-ink',
                                )}
                                aria-label={`${meta?.name ?? item.bookId} ${chapter}`}
                                aria-pressed={done}
                              >
                                {done ? <Check size={12} /> : chapter}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>
          ) : (
            <EmptyState
              icon={<CalendarDays size={20} />}
              title={t('plans.noActive')}
              description={t('plans.noActiveDesc')}
              action={
                <div className="flex flex-wrap justify-center gap-2">
                  <button onClick={startLukePlan} className="btn-primary">
                    {t('plans.startLuke')}
                  </button>
                  <button onClick={() => openCreate()} className="btn-secondary">
                    {t('plans.create')}
                  </button>
                </div>
              }
            />
          )}

          {pausedPlans.length > 0 && (
            <section>
              <SectionHeading title={t('common.paused')} />
              <div className="space-y-2">
                {pausedPlans.map(plan => {
                  const p = planProgress(plan)
                  return (
                    <div key={plan.id} className="card flex flex-wrap items-center gap-3 p-4">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-ink">{plan.title}</p>
                        <p className="text-xs text-muted">
                          {p.completed} / {p.total} {t('common.chapters')}
                        </p>
                      </div>
                      <div className="w-28">
                        <ProgressLine value={p.percent} />
                      </div>
                      <button onClick={() => setPlanStatus(plan.id, 'active')} className="btn-secondary btn-sm">
                        <Play size={13} /> {t('plans.resume')}
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(t('plans.deleteConfirm'))) deletePlan(plan.id)
                        }}
                        className="icon-btn text-muted hover:text-danger"
                        aria-label={t('common.delete')}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>
          )}

          {completedPlans.length > 0 && (
            <section>
              <SectionHeading title={t('plans.completedPlan')} />
              <div className="space-y-2">
                {completedPlans.map(plan => (
                  <div key={plan.id} className="card flex flex-wrap items-center gap-3 p-4">
                    <Check className="text-sage" size={16} />
                    <p className="min-w-0 flex-1 truncate text-sm text-ink">{plan.title}</p>
                    <button onClick={() => restartPlan(plan)} className="btn-ghost btn-sm">
                      <RotateCcw size={13} /> {t('plans.restart')}
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(t('plans.deleteConfirm'))) deletePlan(plan.id)
                      }}
                      className="icon-btn"
                      aria-label={t('common.delete')}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-5">
          <section className="card p-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="eyebrow">{t('plans.recommended')}</p>
              <BookOpen size={15} className="text-sage" />
            </div>
            <p className="mb-3 text-xs leading-relaxed text-muted">{t('plans.recommendedDesc')}</p>
            <div className="space-y-1">
              {recommendedSequence().map((book, index) => (
                <button
                  key={book.id}
                  onClick={() => openCreate(book.id)}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-start transition-colors hover:bg-parchment/60"
                >
                  <span className="w-5 text-[0.65rem] text-muted">{index + 1}</span>
                  <span className="flex-1 text-sm text-ink">{lang === 'ar' ? book.nameAr : book.name}</span>
                  <span className="text-[0.65rem] text-muted">{book.chapters}</span>
                  <Plus size={12} className="text-muted" />
                </button>
              ))}
            </div>
            <p className="mt-3 border-t border-line/70 pt-3 text-[0.68rem] leading-relaxed text-muted">
              {t('plans.sequenceNote')}
            </p>
          </section>

          <section className="card bg-forest p-5 text-ivory">
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-soft/90">
              {t('plans.startLuke')}
            </p>
            <p className="font-display text-xl leading-snug">{t('study.lukePlan')}</p>
            <p className="mt-2 text-sm leading-relaxed text-ivory/70">
              {bi(
                'Twenty-four chapters, read at your pace. Guided studies accompany the text.',
                'أربعة وعشرون أصحاحًا، بإيقاعك. وترافق النص دراسات موجّهة.',
              )}
            </p>
            <button
              onClick={() => {
                startLukePlan()
                navigate('/study')
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ivory/10 px-3.5 py-2 text-xs text-ivory transition-colors hover:bg-ivory/20"
            >
              {t('study.guided')} <ArrowRight size={13} />
            </button>
          </section>
        </aside>
      </div>

      {/* Adjust rhythm */}
      <Modal open={adjustOpen} onClose={() => setAdjustOpen(false)} title={t('plans.adjust')} size="sm">
        {activePlan && (
          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="adjust-cpd">{t('plans.chaptersPerDay')}</label>
              <input
                id="adjust-cpd"
                type="number"
                min={1}
                max={10}
                className="input"
                value={activePlan.chaptersPerDay}
                onChange={e => updatePlan(activePlan.id, { chaptersPerDay: Math.max(1, Number(e.target.value) || 1) })}
              />
            </div>
            <div>
              <p className="label">{t('plans.pace')}</p>
              <div className="flex flex-wrap gap-1.5">
                {(['daily', 'weekdays', 'custom'] as const).map(option => (
                  <button
                    key={option}
                    onClick={() => updatePlan(activePlan.id, { pace: option, customDays: option === 'custom' ? activePlan.customDays ?? [1, 3, 5] : undefined })}
                    className={cn('chip', activePlan.pace === option && 'chip-active')}
                  >
                    {option === 'daily' ? t('plans.paceDaily') : option === 'weekdays' ? t('plans.paceWeekdays') : t('plans.paceCustom')}
                  </button>
                ))}
              </div>
            </div>
            {activePlan.pace === 'custom' && (
              <div className="flex flex-wrap gap-1.5">
                {DAYS.map(day => {
                  const selected = (activePlan.customDays ?? []).includes(day.id)
                  return (
                    <button
                      key={day.id}
                      onClick={() => {
                        const current = new Set(activePlan.customDays ?? [])
                        if (selected) current.delete(day.id)
                        else current.add(day.id)
                        updatePlan(activePlan.id, { customDays: Array.from(current) })
                      }}
                      className={cn('chip', selected && 'chip-active')}
                    >
                      {lang === 'ar' ? day.ar : day.en}
                    </button>
                  )
                })}
              </div>
            )}
            <div className="flex justify-end pt-2">
              <button onClick={() => setAdjustOpen(false)} className="btn-primary">
                {t('common.saveChanges')}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create plan */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={t('plans.create')}
        description={t('plans.subtitle')}
        size="lg"
        footer={
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-muted">
              {draftTotal ? t('plans.booksSelected', { count: draftTotal }) : bi('Choose at least one chapter', 'اختر أصحاحًا واحدًا على الأقل')}
            </span>
            <div className="flex gap-2">
              <button onClick={() => setCreateOpen(false)} className="btn-ghost">{t('common.cancel')}</button>
              <button onClick={createPlan} disabled={!draftItems.length} className="btn-primary">
                {t('plans.createPlan')}
              </button>
            </div>
          </div>
        }
      >
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="plan-title">{t('plans.planTitle')}</label>
              <input id="plan-title" className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder={bi('e.g. Luke in 24 days', 'مثال: لوقا في ٢٤ يومًا')} />
            </div>
            <div>
              <label className="label" htmlFor="plan-start">{t('plans.startDate')}</label>
              <input id="plan-start" type="date" className="input" value={startDate} onChange={e => setStartDate(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="plan-desc">{t('common.description')}</label>
            <input id="plan-desc" className="input" value={description} onChange={e => setDescription(e.target.value)} placeholder={t('common.optional')} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="plan-cpd">{t('plans.chaptersPerDay')}</label>
              <input id="plan-cpd" type="number" min={1} max={10} className="input" value={chaptersPerDay} onChange={e => setChaptersPerDay(Number(e.target.value) || 1)} />
            </div>
            <div>
              <p className="label">{t('plans.pace')}</p>
              <select className="input" value={pace} onChange={e => setPace(e.target.value as Plan['pace'])}>
                <option value="daily">{t('plans.paceDaily')}</option>
                <option value="weekdays">{t('plans.paceWeekdays')}</option>
                <option value="custom">{t('plans.paceCustom')}</option>
              </select>
            </div>
          </div>
          {pace === 'custom' && (
            <div className="flex flex-wrap gap-1.5">
              {DAYS.map(day => {
                const selected = customDays.includes(day.id)
                return (
                  <button
                    key={day.id}
                    onClick={() =>
                      setCustomDays(prev => (selected ? prev.filter(d => d !== day.id) : [...prev, day.id]))
                    }
                    className={cn('chip', selected && 'chip-active')}
                  >
                    {lang === 'ar' ? day.ar : day.en}
                  </button>
                )
              })}
            </div>
          )}

          <div className="rounded-xl border border-line bg-parchment/25 p-4">
            <p className="label">{t('plans.chooseBooks')}</p>
            <div className="flex flex-wrap gap-2">
              <select className="input max-w-xs" value={pickerBook} onChange={e => { setPickerBook(e.target.value); setPickerChapters([]) }}>
                {BOOKS.map(book => (
                  <option key={book.id} value={book.id}>{lang === 'ar' ? book.nameAr : book.name}</option>
                ))}
              </select>
              <button onClick={() => setPickerChapters(Array.from({ length: pickerMeta?.chapters ?? 0 }, (_, i) => i + 1))} className="btn-ghost btn-sm">
                {t('plans.wholeBook')}
              </button>
              <button onClick={() => setPickerChapters([])} className="btn-ghost btn-sm">
                <X size={13} /> {t('common.none')}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {Array.from({ length: pickerMeta?.chapters ?? 0 }, (_, i) => i + 1).map(chapter => {
                const selected = pickerChapters.includes(chapter)
                return (
                  <button
                    key={chapter}
                    onClick={() =>
                      setPickerChapters(prev =>
                        selected ? prev.filter(c => c !== chapter) : [...prev, chapter].sort((a, b) => a - b),
                      )
                    }
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-lg border text-[0.7rem]',
                      selected ? 'border-gold/50 bg-gold-soft/70 text-ink' : 'border-line bg-surface text-muted hover:border-sage/50',
                    )}
                  >
                    {chapter}
                  </button>
                )
              })}
            </div>
            {pickerChapters.length > 0 && (
              <button onClick={addPickerSelection} className="btn-secondary btn-sm mt-3">
                <Plus size={13} /> {bi(`Add ${formatChapterRange(pickerChapters)}`, `أضف ${formatChapterRange(pickerChapters)}`)}
              </button>
            )}

            {draftItems.length > 0 && (
              <div className="mt-4 space-y-2">
                {draftItems.map(item => (
                  <div key={item.bookId} className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2">
                    <span className="text-sm text-ink">
                      {bookById(item.bookId)?.name} · {formatChapterRange(item.chapters)}
                    </span>
                    <button
                      onClick={() => setDraftItems(prev => prev.filter(i => i.bookId !== item.bookId))}
                      className="text-muted hover:text-danger"
                      aria-label={t('common.remove')}
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Reading history */}
      <Modal open={historyOpen} onClose={() => setHistoryOpen(false)} title={t('plans.readingHistory')} size="md">
        {history.length ? (
          <div className="space-y-1">
            {history.map(entry => (
              <Link
                key={entry.id}
                to={`/read?book=${entry.bookId}&chapter=${entry.chapter}`}
                onClick={() => setHistoryOpen(false)}
                className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm hover:bg-parchment/60"
              >
                <span className="text-ink">{entry.reference}</span>
                <span className="text-[0.68rem] text-muted">{relativeDays(entry.date, lang)} · {formatShortDate(entry.date, lang)}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">{t('progress.noActivity')}</p>
        )}
      </Modal>
    </div>
  )
}
