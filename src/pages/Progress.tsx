import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Award,
  BookOpen,
  Check,
  Compass,
  Feather,
  GraduationCap,
  HandHeart,
  NotebookPen,
  Sparkles,
  Sprout,
  TrendingUp,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { bookById } from '@/data/books'
import { COURSES } from '@/content/academy'
import { planProgress } from '@/lib/plans'
import { PageHeader, SectionHeading } from '@/components/ui/Primitives'
import { cn, formatShortDate, relativeDays, todayISO } from '@/lib/utils'

interface Activity {
  id: string
  kind: 'reading' | 'study' | 'journal' | 'prayer' | 'quiet' | 'lesson'
  title: string
  detail: string
  date: string
  href: string
}

export function Progress() {
  const { data, settings, t, activePlan } = useApp()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)
  const today = todayISO()
  const monthKey = today.slice(0, 7)

  const chapters = useMemo(() => {
    const map = new Map<string, { bookId: string; chapter: number; last: string }>()
    data.readingLog.forEach(event => {
      const key = `${event.bookId}:${event.chapter}`
      const existing = map.get(key)
      if (!existing || event.date > existing.last) {
        map.set(key, { bookId: event.bookId, chapter: event.chapter, last: event.date })
      }
    })
    return Array.from(map.values())
  }, [data.readingLog])

  const books = useMemo(() => {
    const counts = new Map<string, number>()
    chapters.forEach(chapter => counts.set(chapter.bookId, (counts.get(chapter.bookId) ?? 0) + 1))
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])
  }, [chapters])

  const lessonsDone = data.learning.filter(item => item.completedAt).length
  const studiesDone = data.studies.filter(study => study.status === 'complete').length
  const answeredPrayers = data.prayers.filter(prayer => prayer.status === 'answered').length

  const monthReads = data.readingLog.filter(event => event.date.startsWith(monthKey)).length
  const monthJournal = data.journal.filter(entry => entry.date.startsWith(monthKey)).length
  const monthQuiet = data.quiet.filter(session => session.date.startsWith(monthKey)).length

  const progress = activePlan ? planProgress(activePlan) : null

  const activity: Activity[] = useMemo(() => {
    const items: Activity[] = []
    data.readingLog.forEach(event => {
      items.push({
        id: `read-${event.id}`,
        kind: 'reading',
        title: event.reference,
        detail: bi('Scripture reading', 'قراءة كتابية'),
        date: event.date,
        href: `/read?book=${event.bookId}&chapter=${event.chapter}`,
      })
    })
    data.studies.forEach(study => {
      items.push({
        id: `study-${study.id}`,
        kind: 'study',
        title: study.title || study.passage,
        detail: bi('Inductive study', 'دراسة استقرائية'),
        date: study.updatedAt.slice(0, 10),
        href: `/study/${study.id}`,
      })
    })
    data.journal.forEach(entry => {
      items.push({
        id: `journal-${entry.id}`,
        kind: 'journal',
        title: entry.title,
        detail: t('journal.title'),
        date: entry.date,
        href: '/journal',
      })
    })
    data.prayers.forEach(prayer => {
      items.push({
        id: `prayer-${prayer.id}`,
        kind: 'prayer',
        title: prayer.title,
        detail: t('prayer.title'),
        date: prayer.updatedAt.slice(0, 10),
        href: '/prayer',
      })
    })
    data.quiet.forEach(session => {
      items.push({
        id: `quiet-${session.id}`,
        kind: 'quiet',
        title: session.passage,
        detail: `${session.minutes} ${t('quiet.minutesShort')} · ${t('quiet.title')}`,
        date: session.date,
        href: '/quiet',
      })
    })
    data.learning
      .filter(item => item.completedAt)
      .forEach(item => {
        const lessonTitle =
          COURSES.find(course => course.id === item.courseId)?.lessons.find(lesson => lesson.id === item.lessonId)?.title ??
          item.lessonId
        items.push({
          id: `learn-${item.id}`,
          kind: 'lesson',
          title: lessonTitle,
          detail: t('academy.completed'),
          date: item.completedAt.slice(0, 10),
          href: `/academy/${item.courseId}/${item.lessonId}`,
        })
      })
    return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12)
  }, [data, lang])

  const stats = [
    { label: t('progress.chapters'), value: chapters.length, icon: BookOpen, tone: 'text-forest' },
    { label: t('progress.books'), value: books.length, icon: BookOpen, tone: 'text-sage' },
    { label: t('progress.studies'), value: data.studies.length, icon: Compass, tone: 'text-gold' },
    { label: t('progress.journal'), value: data.journal.length, icon: NotebookPen, tone: 'text-forest' },
    { label: t('progress.prayers'), value: data.prayers.length, icon: HandHeart, tone: 'text-sage' },
    { label: t('progress.courses'), value: lessonsDone, icon: GraduationCap, tone: 'text-gold' },
  ]

  const milestones = [
    { label: bi('First chapter read', 'أول أصحاح مقروء'), done: chapters.length >= 1 },
    { label: bi('Ten chapters read', 'عشرة أصحاحات'), done: chapters.length >= 10 },
    { label: bi('Twenty-five chapters', 'خمسة وعشرون أصحاحًا'), done: chapters.length >= 25 },
    { label: bi('Fifty chapters', 'خمسون أصحاحًا'), done: chapters.length >= 50 },
    { label: bi('First study saved', 'أول دراسة محفوظة'), done: data.studies.length >= 1 },
    { label: bi('Five studies', 'خمس دراسات'), done: data.studies.length >= 5 },
    { label: bi('First journal entry', 'أول مدخل مذكرات'), done: data.journal.length >= 1 },
    { label: bi('Ten quiet times', 'عشر خلوات'), done: data.quiet.length >= 10 },
    { label: bi('First completed lesson', 'أول درس مكتمل'), done: lessonsDone >= 1 },
    { label: bi('A prayer answered', 'صلاة استُجيبت'), done: answeredPrayers >= 1 },
  ]

  const maxBook = books[0]?.[1] ?? 1
  const activityIcon = (kind: Activity['kind']) => {
    switch (kind) {
      case 'reading': return <BookOpen size={12} />
      case 'study': return <Compass size={12} />
      case 'journal': return <NotebookPen size={12} />
      case 'prayer': return <HandHeart size={12} />
      case 'quiet': return <Feather size={12} />
      default: return <GraduationCap size={12} />
    }
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.progress')}
        title={t('progress.title')}
        description={t('progress.subtitle')}
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {stats.map(stat => (
          <div key={stat.label} className="stat-tile">
            <stat.icon size={16} className={stat.tone} />
            <p className="mt-2 font-display text-2xl leading-none text-ink">{stat.value}</p>
            <p className="mt-1 text-[0.62rem] uppercase tracking-[0.08em] text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className="card p-5 lg:col-span-2">
          <SectionHeading
            title={t('progress.thisMonth')}
            action={<span className="text-xs text-muted">{formatShortDate(today, lang)}</span>}
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <MonthStat icon={<BookOpen size={15} />} value={monthReads} label={bi('Chapters read', 'أصحاحات مقروءة')} />
            <MonthStat icon={<NotebookPen size={15} />} value={monthJournal} label={t('progress.journal')} />
            <MonthStat icon={<Feather size={15} />} value={monthQuiet} label={t('quiet.title')} />
          </div>
          {activePlan && progress ? (
            <div className="mt-5 rounded-xl border border-line/70 bg-parchment/25 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[0.62rem] uppercase tracking-[0.1em] text-muted">{t('progress.plan')}</p>
                  <p className="text-sm font-medium text-ink">{activePlan.title}</p>
                </div>
                <Link to="/plans" className="link-quiet text-xs">{t('common.open')}</Link>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-parchment">
                <div className="h-full rounded-full bg-sage" style={{ width: `${progress.percent}%` }} />
              </div>
              <p className="mt-1.5 text-[0.68rem] text-muted">
                {progress.completed} / {progress.total} {t('common.chapters')} · {progress.percent}%
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-line px-4 py-5 text-center">
              <p className="text-sm text-muted">{t('plans.noActive')}</p>
              <Link to="/plans" className="btn-secondary btn-sm mt-2">{t('plans.pickPlan')}</Link>
            </div>
          )}
          <p className="mt-4 text-[0.68rem] leading-relaxed text-muted">{t('progress.framing')}</p>
        </section>

        <section className="card p-5">
          <SectionHeading title={t('progress.byBook')} />
          {books.length ? (
            <div className="space-y-2.5">
              {books.slice(0, 8).map(([bookId, count]) => {
                const meta = bookById(bookId)
                return (
                  <div key={bookId}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="text-ink">{meta ? (lang === 'ar' ? meta.nameAr : meta.name) : bookId}</span>
                      <span className="text-muted">{count}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-parchment">
                      <div className="h-full rounded-full bg-gradient-to-r from-sage to-forest" style={{ width: `${Math.round((count / maxBook) * 100)}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="text-sm text-muted">{t('progress.noActivity')}</p>
          )}
        </section>

        <section className="card p-5">
          <SectionHeading title={t('progress.recentActivity')} />
          {activity.length ? (
            <div className="space-y-1">
              {activity.map(item => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition-colors hover:bg-parchment/50"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-parchment text-forest">
                    {activityIcon(item.kind)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs text-ink">{item.title}</span>
                    <span className="block text-[0.6rem] text-muted">{item.detail}</span>
                  </span>
                  <span className="shrink-0 text-[0.58rem] text-muted">{relativeDays(item.date, lang)}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">{t('progress.noActivity')}</p>
          )}
        </section>

        <section className="card p-5">
          <SectionHeading title={t('progress.milestones')} action={<Award size={15} className="text-gold" />} />
          <div className="space-y-1">
            {milestones.map(milestone => (
              <div key={milestone.label} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5">
                <span
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border',
                    milestone.done ? 'border-sage/50 bg-sage/20 text-forest' : 'border-line text-transparent',
                  )}
                >
                  <Check size={11} />
                </span>
                <span className={cn('text-xs', milestone.done ? 'text-ink' : 'text-muted')}>{milestone.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="card flex flex-col justify-between bg-forest p-5 text-ivory">
          <div>
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold-soft/90">
              {t('progress.studies')}
            </p>
            <p className="font-display text-4xl">{studiesDone}</p>
            <p className="mt-1 text-sm text-ivory/65">{bi('completed studies', 'دراسات مكتملة')}</p>
            <div className="mt-4 divider-ornament text-gold-soft/60">
              <Sprout size={16} />
            </div>
            <p className="mt-4 text-[0.72rem] leading-relaxed text-ivory/60">{t('about.identity')}</p>
          </div>
          <Link to="/study" className="mt-4 inline-flex items-center gap-1.5 text-xs text-gold-soft hover:underline">
            <TrendingUp size={13} /> {t('study.continueGuide')}
          </Link>
        </section>
      </div>
    </div>
  )
}

function MonthStat({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="rounded-xl border border-line/70 bg-surface px-3 py-3">
      <span className="text-sage">{icon}</span>
      <p className="mt-1 font-display text-xl leading-none text-ink">{value}</p>
      <p className="mt-1 text-[0.62rem] text-muted">{label}</p>
    </div>
  )
}
