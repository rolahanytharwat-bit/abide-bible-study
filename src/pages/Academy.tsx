import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  GraduationCap,
  Play,
  Sparkles,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { COURSES, type Course } from '@/content/academy'
import { EmptyState, PageHeader, ProgressLine } from '@/components/ui/Primitives'
import { cn } from '@/lib/utils'

export function Academy() {
  const { courseId } = useParams<{ courseId: string }>()
  const { data, settings, t } = useApp()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const completed = useMemo(
    () => new Set(data.learning.filter(item => item.completedAt).map(item => item.lessonId)),
    [data.learning],
  )

  const course = courseId ? COURSES.find(item => item.id === courseId) : undefined

  const courseProgress = (item: Course) => {
    const lessonsDone = item.lessons.filter(lesson => completed.has(lesson.id)).length
    return {
      done: lessonsDone,
      total: item.lessons.length,
      percent: item.lessons.length ? Math.round((lessonsDone / item.lessons.length) * 100) : 0,
    }
  }

  if (courseId && !course) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <EmptyState
          icon={<GraduationCap size={20} />}
          title={t('common.empty')}
          action={<Link to="/academy" className="btn-primary">{t('academy.allCourses')}</Link>}
        />
      </div>
    )
  }

  if (course) {
    const progress = courseProgress(course)
    const nextLesson = course.lessons.find(lesson => !completed.has(lesson.id)) ?? course.lessons[0]
    return (
      <div className="animate-fade-up">
        <Link to="/academy" className="btn-ghost btn-sm mb-4">
          <ArrowLeft size={14} /> {t('academy.allCourses')}
        </Link>
        <PageHeader
          eyebrow={`${t('academy.courses')} · ${course.level}`}
          title={lang === 'ar' && course.titleAr ? course.titleAr : course.title}
          description={course.description}
          actions={
            <Link to={`/academy/${course.id}/${nextLesson.id}`} className="btn-primary">
              <Play size={14} /> {progress.done ? t('academy.resume') : t('academy.begin')}
            </Link>
          }
        />

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="card p-5 sm:col-span-2">
            <ProgressLine
              value={progress.percent}
              label={`${progress.done} / ${progress.total} ${t('academy.lessons')}`}
            />
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip">{course.theme}</span>
              <span className="chip">{course.level}</span>
              <span className="chip">
                <Clock3 size={11} /> {course.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)} {t('common.minutes')}
              </span>
            </div>
          </div>
          <div className="card flex flex-col justify-center bg-parchment/35 p-5">
            <p className="eyebrow mb-2">{t('dashboard.lesson')}</p>
            <p className="font-display text-lg leading-snug text-ink">{nextLesson.title}</p>
            <p className="mt-1 text-xs text-muted">{nextLesson.minutes} {t('common.minutes')}</p>
          </div>
        </div>

        <h2 className="mb-3 font-display text-xl text-ink">{t('academy.courses')}</h2>
        <div className="space-y-2">
          {course.lessons.map((lesson, index) => {
            const done = completed.has(lesson.id)
            return (
              <Link
                key={lesson.id}
                to={`/academy/${course.id}/${lesson.id}`}
                className={cn(
                  'flex items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors',
                  done
                    ? 'border-sage/40 bg-sage/[0.07]'
                    : 'border-line/80 bg-surface hover:border-sage/50 hover:bg-parchment/30',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[0.65rem]',
                    done ? 'border-sage/50 bg-sage/20 text-forest' : 'border-line text-muted',
                  )}
                >
                  {done ? <Check size={12} /> : index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">{lesson.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs leading-relaxed text-muted">{lesson.objective}</p>
                </div>
                <span className="mt-1 shrink-0 text-[0.62rem] text-muted">{lesson.minutes} {t('quiet.minutesShort')}</span>
              </Link>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.academy')}
        title={t('academy.title')}
        description={t('academy.subtitle')}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {COURSES.map(item => {
          const progress = courseProgress(item)
          const nextLesson = item.lessons.find(lesson => !completed.has(lesson.id)) ?? item.lessons[0]
          return (
            <article key={item.id} className="card flex flex-col p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="chip">
                  <GraduationCap size={12} /> {item.level}
                </span>
                {progress.done > 0 && (
                  <span className="text-[0.62rem] text-muted">{progress.done}/{progress.total}</span>
                )}
              </div>
              <Link to={`/academy/${item.id}`} className="group">
                <h2 className="font-display text-xl leading-snug text-ink group-hover:text-forest">
                  {lang === 'ar' && item.titleAr ? item.titleAr : item.title}
                </h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{item.description}</p>
              </Link>
              <div className="mt-4">
                <ProgressLine
                  value={progress.percent}
                  label={`${item.lessons.length} ${t('academy.lessons')}`}
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <Link to={`/academy/${item.id}`} className="link-quiet text-xs">
                  {t('common.seeAll')} <ArrowRight size={11} className="inline" />
                </Link>
                <Link to={`/academy/${item.id}/${nextLesson.id}`} className="btn-secondary btn-sm">
                  {progress.done ? t('academy.resume') : t('academy.begin')}
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-line/70 bg-parchment/30 px-5 py-4">
        <Sparkles size={16} className="text-gold" />
        <p className="flex-1 text-xs leading-relaxed text-muted">
          {bi(
            'Each lesson has one objective, a short reading, questions, and a place for your notes. Complete lessons at your own pace.',
            'لكل درس هدف واحد وقراءة قصيرة وأسئلة ومكان لملاحظاتك. أكمل الدروس بإيقاعك.',
          )}
        </p>
        <Link to="/library" className="btn-ghost btn-sm">
          <BookOpen size={13} /> {t('nav.library')}
        </Link>
      </div>
    </div>
  )
}
