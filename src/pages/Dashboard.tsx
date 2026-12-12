import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Check,
  Circle,
  Feather,
  GraduationCap,
  HandHeart,
  NotebookPen,
  Quote,
  Sprout,
  Sun,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { LUKE_STUDIES_ALL } from '@/content/luke'
import { COURSES } from '@/content/academy'
import { REFLECTION_PROMPTS } from '@/content/prompts'
import { nextPlanChapters, planProgress, isScheduledDay } from '@/lib/plans'
import {
  cn,
  excerpt,
  formatDate,
  formatShortDate,
  relativeDays,
  thisWeekDates,
  todayISO,
} from '@/lib/utils'
import { ProgressLine, SectionHeading } from '@/components/ui/Primitives'
import { VineMark } from '@/components/Logo'

export function Dashboard() {
  const { data, profile, settings, t, activePlan, todaysAssignedPlan } = useApp()
  const navigate = useNavigate()
  const today = todayISO()

  const nextChapters = useMemo(
    () => (todaysAssignedPlan ? nextPlanChapters(todaysAssignedPlan, todaysAssignedPlan.chaptersPerDay) : []),
    [todaysAssignedPlan],
  )
  const fullPlanNext = useMemo(() => (activePlan ? nextPlanChapters(activePlan, 1) : []), [activePlan])
  const progress = activePlan ? planProgress(activePlan) : null

  const quietToday = data.quiet.find(q => q.date === today)
  const prayerOpen = data.prayers.filter(p => p.status !== 'answered')
  const bookmarks = [...data.bookmarks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3)
  const recentReads = useMemo(() => {
    const seen = new Set<string>()
    return data.readingLog
      .slice()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .filter(r => {
        if (seen.has(r.reference)) return false
        seen.add(r.reference)
        return true
      })
      .slice(0, 4)
  }, [data.readingLog])

  const latestStudy = useMemo(
    () => [...data.studies].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0],
    [data.studies],
  )
  const nextGuided = useMemo(() => {
    const done = new Set(data.studies.map(s => s.sessionId).filter(Boolean))
    return LUKE_STUDIES_ALL.find(s => !done.has(s.id)) ?? LUKE_STUDIES_ALL[0]
  }, [data.studies])

  const currentCourse = useMemo(() => {
    const completedIds = new Set(data.learning.filter(l => l.completedAt).map(l => l.lessonId))
    return (
      COURSES.find(c => c.lessons.some(l => completedIds.has(l.id)) && c.lessons.some(l => !completedIds.has(l.id))) ??
      COURSES[0]
    )
  }, [data.learning])
  const nextLesson = currentCourse.lessons.find(l => !data.learning.some(x => x.lessonId === l.id && x.completedAt)) ?? currentCourse.lessons[0]

  const journalToday = data.journal.some(j => j.date === today)
  const studyToday = data.studies.some(s => s.updatedAt.slice(0, 10) === today)
  const readingToday = data.readingLog.some(r => r.date === today)
  const rhythmItems = [
    { label: t('reader.title'), done: readingToday, href: '/read' },
    { label: t('quiet.title'), done: Boolean(quietToday), href: '/quiet' },
    { label: t('study.title'), done: studyToday, href: latestStudy ? `/study/${latestStudy.id}` : '/study' },
    { label: t('nav.journal'), done: journalToday, href: '/journal' },
  ]
  const rhythmDone = rhythmItems.filter(i => i.done).length

  const prompt = REFLECTION_PROMPTS[new Date().getDate() % REFLECTION_PROMPTS.length]
  const week = thisWeekDates()
  const quietDays = new Set(data.quiet.map(q => q.date))
  const focusedPrayer = prayerOpen[0]

  const hour = new Date().getHours()
  const greeting = hour < 12 ? t('dashboard.welcomeMorning') : hour < 17 ? t('dashboard.welcomeAfternoon') : t('dashboard.welcomeEvening')
  const name = profile.name || (settings.lang === 'ar' ? 'صديقي' : 'friend')

  return (
    <div className="animate-fade-up">
      <header className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-1.5">{t('dashboard.eyebrow')}</p>
          <h1 className="font-display text-[2rem] font-medium leading-tight tracking-tight text-ink sm:text-[2.5rem]">
            {greeting}, <span className="italic text-forest">{name}</span>
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            {formatDate(today, settings.lang)} · {t('dashboard.intro')}
          </p>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[0.68rem] text-muted sm:flex">
          <Sun size={13} className="text-gold" />
          {t('app.supporting')}
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Today's reading */}
        <section className="card relative col-span-2 overflow-hidden p-5 sm:p-7">
          <div className="pointer-events-none absolute -end-8 -top-8 text-sage/10">
            <VineMark size={210} />
          </div>
          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <p className="eyebrow">{t('dashboard.todaysReading')}</p>
              {progress && (
                <span className="text-[0.68rem] text-muted">
                  {progress.completed} / {progress.total} {t('common.chapters')}
                </span>
              )}
            </div>

            {todaysAssignedPlan && nextChapters.length > 0 ? (
              <>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-display text-[2rem] leading-tight text-ink sm:text-[2.5rem]">
                    {nextChapters[0].bookName} {nextChapters[0].chapter}
                  </h2>
                  {nextChapters.length > 1 && (
                    <span className="text-sm text-muted">
                      + {nextChapters.slice(1).map(c => c.chapter).join(', ')}
                    </span>
                  )}
                </div>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                  {(() => {
                    const session = LUKE_STUDIES_ALL.find(s => s.chapterStart === nextChapters[0].chapter)
                    return session
                      ? `${t('study.session')} ${session.number} · ${session.title}`
                      : t('plans.continueReading')
                  })()}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <Link
                    to={`/read?book=${nextChapters[0].bookId}&chapter=${nextChapters[0].chapter}`}
                    className="btn-primary"
                  >
                    <BookOpen size={15} /> {t('dashboard.readNow')}
                  </Link>
                  <button
                    onClick={() => {
                      const c = nextChapters[0]
                      navigate(`/read?book=${c.bookId}&chapter=${c.chapter}&mark=1`)
                    }}
                    className="btn-secondary"
                  >
                    <Check size={15} /> {t('plans.markChapter')}
                  </button>
                  <Link to="/plans" className="btn-ghost text-xs">
                    {t('dashboard.openPlan')} <ArrowUpRight size={14} />
                  </Link>
                </div>
                {activePlan && (
                  <div className="mt-6 max-w-md">
                    <ProgressLine value={progress?.percent ?? 0} label={`${activePlan.title} · ${t('plans.planProgress')}`} />
                  </div>
                )}
              </>
            ) : activePlan && nextChapters.length === 0 ? (
              <div className="py-3">
                <h2 className="font-display text-2xl text-ink">{t('plans.completedPlan')}</h2>
                <p className="mt-2 text-sm text-muted">{t('plans.completedPlanDesc')}</p>
                <Link to="/plans" className="btn-secondary mt-5">{t('dashboard.pickPlan')}</Link>
              </div>
            ) : activePlan && !isScheduledDay(activePlan) ? (
              <div className="py-3">
                <h2 className="font-display text-2xl text-ink">{t('dashboard.restDay')}</h2>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{t('dashboard.restDesc')}</p>
                {fullPlanNext[0] && (
                  <Link
                    to={`/read?book=${fullPlanNext[0].bookId}&chapter=${fullPlanNext[0].chapter}`}
                    className="btn-secondary mt-5"
                  >
                    <BookOpen size={15} /> {fullPlanNext[0].bookName} {fullPlanNext[0].chapter}
                  </Link>
                )}
              </div>
            ) : (
              <div className="py-3">
                <h2 className="font-display text-2xl text-ink">{t('plans.noActive')}</h2>
                <p className="mt-2 max-w-md text-sm text-muted">{t('plans.noActiveDesc')}</p>
                <div className="mt-5 flex gap-2">
                  <Link to="/plans" className="btn-primary">{t('plans.startLuke')}</Link>
                  <Link to="/read" className="btn-secondary">{t('nav.read')}</Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Today's rhythm */}
        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.rhythm')}</p>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 bg-gold-soft/40 text-[0.7rem] font-semibold text-ink">
              {rhythmDone}/4
            </span>
          </div>
          <div className="space-y-1">
            {rhythmItems.map(item => (
              <Link key={item.label} to={item.href} className="checklist-row group">
                {item.done ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/20 text-forest">
                    <Check size={12} />
                  </span>
                ) : (
                  <Circle size={19} className="text-line group-hover:text-sage" />
                )}
                <span className={cn('flex-1 text-sm', item.done ? 'text-muted line-through decoration-line' : 'text-ink')}>
                  {item.label}
                </span>
                <ArrowRight size={13} className="text-muted opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </div>
          <div className="mt-5 border-t border-line/70 pt-4">
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{t('dashboard.thisWeek')}</p>
            <div className="flex items-center justify-between gap-1">
              {week.map(date => {
                const active = quietDays.has(date)
                const isToday = date === today
                return (
                  <div key={date} className="flex flex-col items-center gap-1.5">
                    <span className="text-[0.58rem] uppercase text-muted">
                      {new Intl.DateTimeFormat(settings.lang === 'ar' ? 'ar' : 'en', { weekday: 'narrow' }).format(new Date(`${date}T12:00:00`))}
                    </span>
                    <span
                      className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full border text-[0.55rem]',
                        active ? 'border-sage/50 bg-sage/20 text-forest' : 'border-line bg-surface text-transparent',
                        isToday && 'ring-1 ring-gold/50 ring-offset-1 ring-offset-surface',
                      )}
                    >
                      {active ? <Sprout size={11} /> : '·'}
                    </span>
                  </div>
                )
              })}
            </div>
            <p className="mt-3 text-[0.65rem] leading-relaxed text-muted">{t('dashboard.weekNote')}</p>
          </div>
        </section>

        {/* Quiet time */}
        <section className="card flex flex-col p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.todaysQuiet')}</p>
            <Feather size={15} className="text-sage" />
          </div>
          {quietToday ? (
            <>
              <p className="font-display text-xl text-ink">{quietToday.minutes} {t('quiet.minutesShort')} {t('common.today').toLowerCase()}</p>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted" dir="auto">
                {excerpt(quietToday.reflection || quietToday.prayer || t('quiet.saved'), 120)}
              </p>
              <Link to="/quiet" className="btn-secondary mt-4 w-full text-xs">{t('common.continue')}</Link>
            </>
          ) : (
            <>
              <p className="font-display text-xl text-ink">{t('quiet.noSession')}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{t('quiet.noSessionDesc')}</p>
              <Link to="/quiet" className="btn-primary mt-4 w-full text-xs">{t('quiet.begin')}</Link>
            </>
          )}
        </section>

        {/* Continue study */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.continueStudy')}</p>
            <CompassIcon />
          </div>
          {latestStudy ? (
            <>
              <p className="font-display text-xl text-ink">{latestStudy.title}</p>
              <p className="mt-1 text-sm text-muted">{latestStudy.passage} · {relativeDays(latestStudy.updatedAt.slice(0, 10), settings.lang)}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="chip">{latestStudy.status === 'complete' ? t('common.completed') : latestStudy.status === 'draft' ? t('common.draft') : t('common.inProgress')}</span>
                <Link to={`/study/${latestStudy.id}`} className="link-quiet ms-auto text-xs">{t('common.continue')} <ArrowRight size={12} className="inline" /></Link>
              </div>
            </>
          ) : (
            <>
              <p className="font-display text-xl text-ink">{t('dashboard.noStudies')}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{t('dashboard.noStudiesDesc')}</p>
              <Link to={`/study/guide/${nextGuided.id}`} className="btn-secondary mt-4 w-full text-xs">{t('dashboard.startLuke')}</Link>
            </>
          )}
        </section>

        {/* Reflection prompt */}
        <section className="card relative overflow-hidden bg-forest p-5 text-ivory sm:p-6">
          <div className="pointer-events-none absolute -end-6 -top-6 text-ivory/5">
            <Quote size={120} />
          </div>
          <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-soft/90">{t('dashboard.reflection')}</p>
          <p className="relative font-display text-[1.12rem] leading-relaxed">{prompt}</p>
          <div className="relative mt-5 flex items-center gap-2">
            <Link to={`/journal?new=reflection&prompt=${encodeURIComponent(prompt)}`} className="inline-flex items-center gap-1.5 rounded-full bg-ivory/10 px-3 py-1.5 text-xs text-ivory transition-colors hover:bg-ivory/20">
              <NotebookPen size={13} /> {t('dashboard.answerJournal')}
            </Link>
            <span className="text-[0.62rem] text-ivory/45">{settings.lang === 'ar' ? 'سؤال تحمله معك' : 'carry it with you'}</span>
          </div>
        </section>

        {/* Prayer */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.prayer')}</p>
            <HandHeart size={15} className="text-sage" />
          </div>
          <p className="text-sm leading-relaxed text-muted">
            {prayerOpen.length > 0 ? t('dashboard.prayerReminder', { count: prayerOpen.length }) : t('dashboard.prayerEmpty')}
          </p>
          {focusedPrayer && (
            <div className="mt-3 rounded-xl border border-line/70 bg-parchment/40 px-3 py-2.5">
              <p className="text-sm font-medium text-ink">{focusedPrayer.title}</p>
              {focusedPrayer.detail && <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">{focusedPrayer.detail}</p>}
            </div>
          )}
          <Link to="/prayer" className="btn-secondary mt-4 w-full text-xs">
            {prayerOpen.length ? t('nav.prayer') : t('prayer.newRequest')}
          </Link>
        </section>

        {/* Learning */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.learning')}</p>
            <GraduationCap size={15} className="text-sage" />
          </div>
          <p className="text-[0.68rem] uppercase tracking-[0.1em] text-muted">{currentCourse.title}</p>
          <p className="mt-1 font-display text-lg leading-snug text-ink">{nextLesson.title}</p>
          <div className="mt-3">
            <ProgressLine
              value={(currentCourse.lessons.filter(l => data.learning.some(x => x.lessonId === l.id && x.completedAt)).length / currentCourse.lessons.length) * 100}
              label={`${currentCourse.lessons.length} ${t('academy.lessons')}`}
            />
          </div>
          <Link to={`/academy/${currentCourse.id}/${nextLesson.id}`} className="btn-secondary mt-4 w-full text-xs">
            {t('academy.resume')}
          </Link>
        </section>

        {/* Saved verses */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.savedVerses')}</p>
            <Bookmark size={15} className="text-sage" />
          </div>
          {bookmarks.length ? (
            <div className="space-y-2">
              {bookmarks.map(b => (
                <Link key={b.id} to={`/read?book=${b.bookId}&chapter=${b.chapter}&verse=${b.verse}`} className="flex items-center justify-between gap-3 rounded-lg px-1.5 py-1.5 text-sm transition-colors hover:bg-parchment/60">
                  <span className="truncate text-ink">{b.reference}</span>
                  <span className="shrink-0 text-[0.62rem] text-muted">{formatShortDate(b.createdAt, settings.lang)}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-muted">{t('reader.selectVerse')}</p>
          )}
          <Link to="/read" className="btn-ghost mt-2 w-full text-xs">{t('nav.read')} <ArrowRight size={12} /></Link>
        </section>

        {/* Recent */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.recent')}</p>
            <BookOpen size={15} className="text-sage" />
          </div>
          {recentReads.length ? (
            <div className="space-y-1.5">
              {recentReads.map(r => (
                <Link key={r.id} to={`/read?book=${r.bookId}&chapter=${r.chapter}`} className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1.5 text-sm hover:bg-parchment/60">
                  <span className="text-ink">{r.reference}</span>
                  <span className="text-[0.62rem] text-muted">{relativeDays(r.date, settings.lang)}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm leading-relaxed text-muted">{t('progress.noActivity')}</p>
          )}
        </section>

        {/* Journal shortcuts */}
        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <p className="eyebrow">{t('dashboard.journal')}</p>
            <NotebookPen size={15} className="text-sage" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { kind: 'reflection', label: t('journal.reflection') },
              { kind: 'gratitude', label: t('journal.gratitude') },
              { kind: 'lesson', label: t('journal.lesson') },
              { kind: 'question', label: t('journal.question') },
            ].map(item => (
              <Link
                key={item.kind}
                to={`/journal?new=${item.kind}`}
                className="rounded-xl border border-line/70 bg-ivory/40 px-3 py-2.5 text-xs text-ink transition-colors hover:border-sage/50 hover:bg-parchment/50"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link to="/journal" className="btn-ghost mt-2 w-full text-xs">{t('common.seeAll')} <ArrowRight size={12} /></Link>
        </section>
      </div>

      <div className="mt-8 text-center">
        <div className="divider-ornament mx-auto max-w-md">
          <VineMark size={18} className="text-gold" />
        </div>
        <p className="mx-auto mt-4 max-w-xl font-display text-[0.95rem] leading-relaxed text-muted" dir="ltr">
          “I am the vine. You are the branches. He who remains in me and I in him bears much fruit, for apart from me you can do nothing.”
        </p>
        <p className="mt-2 text-[0.6rem] uppercase tracking-[0.18em] text-muted/70">John 15:5 · World English Bible</p>
      </div>
    </div>
  )
}

function CompassIcon() {
  return <Sprout size={15} className="text-sage" />
}
