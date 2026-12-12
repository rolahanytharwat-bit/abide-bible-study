import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  ExternalLink,
  Printer,
  Save,
  Sparkles,
  Target,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { COURSES } from '@/content/academy'
import { parseReference } from '@/content/luke'
import { EmptyState } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, nowISO, uid } from '@/lib/utils'
import type { LearningProgress } from '@/lib/types'

export function LessonPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>()
  const navigate = useNavigate()
  const { data, settings, t, save } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const course = COURSES.find(item => item.id === courseId)
  const lessonIndex = course?.lessons.findIndex(item => item.id === lessonId) ?? -1
  const lesson = lessonIndex >= 0 ? course?.lessons[lessonIndex] : undefined
  const nextLesson = course && lessonIndex >= 0 ? course.lessons[lessonIndex + 1] : undefined

  const progress = useMemo(
    () => data.learning.find(item => item.lessonId === lessonId),
    [data.learning, lessonId],
  )
  const [notes, setNotes] = useState(progress?.notes ?? '')
  const [answers, setAnswers] = useState<Record<string, string>>(progress?.reviewAnswers ?? {})

  useEffect(() => {
    const current = data.learning.find(item => item.lessonId === lessonId)
    setNotes(current?.notes ?? '')
    setAnswers(current?.reviewAnswers ?? {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId])

  if (!course || !lesson) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <EmptyState
          icon={<BookOpen size={20} />}
          title={t('common.empty')}
          action={<Link to="/academy" className="btn-primary">{t('academy.allCourses')}</Link>}
        />
      </div>
    )
  }

  const persist = (complete = false) => {
    const item: LearningProgress = {
      id: progress?.id ?? uid('learn'),
      courseId: course.id,
      lessonId: lesson.id,
      completedAt: complete ? nowISO() : progress?.completedAt ?? '',
      notes,
      reviewAnswers: answers,
    }
    save('learning', item)
    toast(complete ? t('academy.completed') : t('common.saved'))
    if (complete) {
      if (nextLesson) navigate(`/academy/${course.id}/${nextLesson.id}`)
      else navigate(`/academy/${course.id}`)
    }
  }

  const courseDone = course.lessons.filter(item => data.learning.some(l => l.lessonId === item.id && l.completedAt)).length

  return (
    <div className="animate-fade-up print-page">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 no-print">
        <Link to={`/academy/${course.id}`} className="btn-ghost btn-sm">
          <ArrowLeft size={14} /> {lang === 'ar' && course.titleAr ? course.titleAr : course.title}
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-[0.68rem] text-muted">{courseDone}/{course.lessons.length}</span>
          <button onClick={() => window.print()} className="btn-ghost btn-sm">
            <Printer size={13} /> {t('study.exportPdf')}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_17rem]">
        <article>
          <header className="mb-5">
            <p className="eyebrow mb-2">
              {t('academy.lesson')} {lessonIndex + 1} · {course.theme}
            </p>
            <h1 className="font-display text-[2rem] font-medium leading-tight tracking-tight text-ink sm:text-[2.5rem]">
              {lesson.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
              <span className="inline-flex items-center gap-1"><Clock3 size={12} /> {lesson.minutes} {t('common.minutes')}</span>
              {progress?.completedAt && (
                <span className="inline-flex items-center gap-1 text-forest"><Check size={12} /> {t('academy.completed')}</span>
              )}
            </div>
          </header>

          <section className="card mb-5 p-5">
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage/15 text-forest">
                <Target size={16} />
              </span>
              <div>
                <p className="label mb-1">{t('academy.objectives')}</p>
                <p className="text-sm leading-relaxed text-ink/90">{lesson.objective}</p>
              </div>
            </div>
          </section>

          <div className="prose-abide mb-6">
            {lesson.sections.map(section => (
              <section key={section.heading} className="mb-5">
                <h2 className="font-display text-xl text-ink">{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <section className="mb-5">
            <p className="label">{t('academy.readings')}</p>
            <ul className="space-y-1.5">
              {lesson.references.map(reference => {
                const ref = parseReference(reference)
                return (
                  <li key={reference}>
                    <Link
                      to={`/read?book=${ref.bookId}&chapter=${ref.chapter}${ref.verseStart ? `&verse=${ref.verseStart}` : ''}`}
                      className="inline-flex items-center gap-1.5 text-sm text-forest hover:underline"
                    >
                      <BookOpen size={12} /> {reference}
                    </Link>
                  </li>
                )
              })}
            </ul>
            {lesson.readings.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {lesson.readings.map(reading =>
                  reading.url ? (
                    <a
                      key={reading.label}
                      href={reading.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary btn-sm"
                    >
                      {reading.label} <ExternalLink size={11} />
                    </a>
                  ) : (
                    <span key={reading.label} className="chip">{reading.label}</span>
                  ),
                )}
              </div>
            )}
          </section>

          <section className="card mb-5 p-5">
            <p className="label">{t('academy.reflection')}</p>
            <ul className="list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-ink/90">
              {lesson.reflection.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="card mb-5 p-5">
            <div className="mb-1 flex items-center gap-2">
              <Sparkles size={14} className="text-gold" />
              <p className="label mb-0">{t('academy.review')}</p>
            </div>
            <div className="mt-3 space-y-4">
              {lesson.review.map((question, index) => (
                <div key={question}>
                  <label className="mb-1.5 block text-sm text-ink" htmlFor={`review-${index}`}>
                    {index + 1}. {question}
                  </label>
                  <textarea
                    id={`review-${index}`}
                    className="input min-h-[4.5rem] resize-y text-sm leading-relaxed"
                    value={answers[question] ?? ''}
                    onChange={e => setAnswers(prev => ({ ...prev, [question]: e.target.value }))}
                    placeholder={t('academy.reviewAnswer')}
                  />
                </div>
              ))}
            </div>
          </section>

          <section className="card mb-5 p-5">
            <label className="label" htmlFor="lesson-notes">{t('academy.notes')}</label>
            <textarea
              id="lesson-notes"
              className="input min-h-[7rem] resize-y text-sm leading-relaxed"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder={bi('Notes stay private in your account.', 'تبقى الملاحظات خاصة في حسابك.')}
            />
          </section>

          <div className="rounded-xl border border-gold/25 bg-gold-soft/30 px-4 py-3">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold">{t('academy.summary')}</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/85">{lesson.summary}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 no-print">
            <button onClick={() => persist()} className="btn-secondary">
              <Save size={14} /> {t('academy.saveNotes')}
            </button>
            <button onClick={() => persist(true)} className={cn('btn-primary', progress?.completedAt && 'bg-sage')}>
              <Check size={14} /> {progress?.completedAt ? t('common.completed') : t('academy.completeLesson')}
            </button>
            {nextLesson && (
              <Link to={`/academy/${course.id}/${nextLesson.id}`} className="btn-ghost">
                {t('common.next')} <ArrowRight size={13} />
              </Link>
            )}
          </div>
        </article>

        <aside className="space-y-4 no-print">
          <section className="card p-4">
            <p className="eyebrow mb-2">{t('academy.progress')}</p>
            <div className="space-y-1">
              {course.lessons.map((item, index) => {
                const done = data.learning.some(l => l.lessonId === item.id && l.completedAt)
                return (
                  <Link
                    key={item.id}
                    to={`/academy/${course.id}/${item.id}`}
                    className={cn(
                      'flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors',
                      item.id === lesson.id ? 'bg-parchment/70 text-ink' : 'text-muted hover:bg-parchment/40 hover:text-ink',
                    )}
                  >
                    <span className="w-5 text-[0.6rem]">{done ? '✓' : index + 1}</span>
                    <span className="flex-1 truncate">{item.title}</span>
                  </Link>
                )
              })}
            </div>
          </section>
          <section className="card p-4">
            <p className="text-[0.68rem] leading-relaxed text-muted">
              {bi(
                'These courses are original summaries, not reproductions of copyrighted curricula. Linked readings point to official providers.',
                'هذه المسارات ملخصات أصلية، وليست نسخًا لمناهج محمية. القراءات المرتبطة تقود إلى المصادر الرسمية.',
              )}
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}
