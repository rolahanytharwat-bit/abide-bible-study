import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookmarkCheck,
  Check,
  ExternalLink,
  Lightbulb,
  Printer,
  Quote,
  Sparkles,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import {
  LUKE_STUDIES_ALL,
  lukeStudyById,
  nextLukeStudy,
  parseReference,
  previousLukeStudy,
} from '@/content/luke'
import { useToast } from '@/components/ui/Toast'
import { cn, formatShortDate, nowISO, uid } from '@/lib/utils'
import type { Study } from '@/lib/types'

export function GuidedStudy() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const navigate = useNavigate()
  const { data, settings, t, save, createStudy } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const study = lukeStudyById(sessionId)
  const linked = useMemo(
    () => (study ? data.studies.find(s => s.sessionId === study.id) : undefined),
    [data.studies, study],
  )
  const [reflection, setReflection] = useState(linked?.application.response ?? '')

  useEffect(() => {
    setReflection(linked?.application.response ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, linked?.id])

  if (!study) {
    return (
      <div className="mx-auto max-w-xl py-12 text-center">
        <h1 className="font-display text-2xl text-ink">{t('common.empty')}</h1>
        <Link to="/study" className="btn-primary mt-5">
          <ArrowLeft size={14} /> {t('study.guided')}
        </Link>
      </div>
    )
  }

  const completed = linked?.status === 'complete'
  const previous = previousLukeStudy(study.id)
  const next = nextLukeStudy(study.id)
  const reader = parseReference(study.reference)
  const title = lang === 'ar' && study.titleAr ? study.titleAr : study.title

  const ensureStudy = (): Study => {
    if (linked) return linked
    const now = nowISO()
    const created: Study = {
      id: uid('study'),
      title: study.title,
      passage: study.reference,
      bookId: 'Luke',
      chapterStart: study.chapterStart,
      verseStart: study.verseStart,
      chapterEnd: study.chapterEnd,
      verseEnd: study.verseEnd,
      translation: settings.translation,
      status: 'in_progress',
      observation: { characters: '', setting: '', repeated: '', commandsPromises: '', structure: '', notes: '' },
      interpretation: {
        historical: '',
        literary: '',
        authorPurpose: '',
        audience: '',
        crossRefs: '',
        keyWords: '',
        meaning: '',
        gospelConnection: '',
      },
      application: { aboutGod: '', aboutHumanity: '', beliefCorrect: '', commandObey: '', promiseTrust: '', response: reflection },
      theology: { character: '', story: '', gospel: '', questions: '', perspectives: '' },
      sessionId: study.id,
      tags: ['Luke', 'guided'],
      createdAt: now,
      updatedAt: now,
    }
    createStudy(created)
    return created
  }

  const saveReflection = (complete = false) => {
    const base = ensureStudy()
    const nextStudy: Study = {
      ...base,
      status: complete ? 'complete' : base.status === 'complete' ? 'complete' : 'in_progress',
      application: { ...base.application, response: reflection },
      updatedAt: nowISO(),
    }
    save('studies', nextStudy)
    toast(complete ? t('study.saved') : t('common.saved'))
  }

  return (
    <div className="animate-fade-up print-page">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 no-print">
        <Link to="/study" className="btn-ghost btn-sm">
          <ArrowLeft size={14} /> {t('study.guided')}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {linked && (
            <Link to={`/study/${linked.id}`} className="btn-secondary btn-sm">
              <Sparkles size={13} /> {t('study.interpretationNotes')}
            </Link>
          )}
          <button onClick={() => window.print()} className="btn-ghost btn-sm">
            <Printer size={13} /> {t('study.exportPdf')}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_19rem]">
        <article>
          <header className="mb-6">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="chip">{t('study.session')} {study.number} / {LUKE_STUDIES_ALL.length}</span>
              {completed && (
                <span className="chip border-sage/40 bg-sage/15 text-forest">
                  <Check size={12} /> {t('common.completed')}
                </span>
              )}
              {linked && !completed && <span className="chip">{t('common.inProgress')}</span>}
            </div>
            <p className="eyebrow mb-2">{study.reference}</p>
            <h1 className="font-display text-[2rem] font-medium leading-tight tracking-tight text-ink sm:text-[2.6rem]">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              <span className="font-semibold text-ink">{t('study.objective')}: </span>
              {study.objective}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 no-print">
              <Link
                to={`/read?book=${reader.bookId}&chapter=${reader.chapter}${reader.verseStart ? `&verse=${reader.verseStart}` : ''}`}
                className="btn-primary btn-sm"
              >
                <BookOpen size={14} /> {t('study.passage')}
              </Link>
              <button onClick={() => saveReflection()} className="btn-secondary btn-sm">
                <BookmarkCheck size={14} /> {linked ? t('common.save') : t('study.beginGuide')}
              </button>
              <Link
                to={`/assistant?passage=${encodeURIComponent(study.reference)}`}
                className="btn-ghost btn-sm"
              >
                <Sparkles size={13} /> {t('assistant.title')}
              </Link>
            </div>
          </header>

          <Section title={t('study.context')} icon={<Lightbulb size={15} />}>
            {study.context.map((paragraph, index) => (
              <p key={index} className="mb-3 last:mb-0">{paragraph}</p>
            ))}
          </Section>

          <Section title={t('study.observations')}>
            <ul className="list-disc space-y-2 ps-5">
              {study.observations.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Section>

          <Section title={t('study.interpretationNotes')}>
            {study.interpretation.map((paragraph, index) => (
              <p key={index} className="mb-3 last:mb-0">{paragraph}</p>
            ))}
          </Section>

          <Section title={t('study.theology')}>
            {study.theology.map((paragraph, index) => (
              <p key={index} className="mb-3 last:mb-0">{paragraph}</p>
            ))}
            {study.perspectives && (
              <div className="mt-4 rounded-xl border border-gold/30 bg-gold-soft/25 px-4 py-3">
                <p className="mb-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold">
                  {t('study.theo.perspectives')}
                </p>
                <p className="text-sm leading-relaxed text-ink/85">{study.perspectives}</p>
              </div>
            )}
          </Section>

          <Section title={t('study.keyTerms')}>
            {study.keyTerms?.length ? (
              <div className="space-y-3">
                {study.keyTerms.map(term => (
                  <div key={term.strongs + term.term} className="rounded-xl border border-line/80 bg-parchment/25 p-4">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-lg text-ink">{term.term}</span>
                      <span className="text-lg text-forest" dir="ltr">{term.original}</span>
                      <span className="text-xs italic text-muted">{term.transliteration}</span>
                      <span className="chip ms-auto">{term.strongs}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{term.note}</p>
                    <a
                      href={term.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-quiet mt-2 inline-flex items-center gap-1 text-xs"
                    >
                      {t('words.sources')} <ExternalLink size={11} />
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">{t('common.empty')}</p>
            )}
          </Section>

          <Section title={t('study.questions')}>
            <ol className="list-decimal space-y-2 ps-5">
              {study.questions.map((question, index) => (
                <li key={index}>{question}</li>
              ))}
            </ol>
          </Section>

          <Section title={t('study.application')}>
            <ul className="space-y-2">
              {study.application.map((item, index) => (
                <li key={index} className="flex gap-2.5">
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-sage/40 text-[0.55rem] text-forest">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section title={t('study.prayer')} icon={<Quote size={14} />} tone="forest">
            <p className="scripture text-[1.02rem] leading-[1.9]">{study.prayer}</p>
          </Section>

          <div className="card mt-6 p-5 no-print">
            <label className="label" htmlFor="guided-reflection">{t('study.application')} — {t('common.notes')}</label>
            <textarea
              id="guided-reflection"
              className="input min-h-[8rem] resize-y text-sm leading-relaxed"
              placeholder={bi('What is one concrete response you will carry from this study?', 'ما الاستجابة العملية الواحدة التي ستحملها من هذه الدراسة؟')}
              value={reflection}
              onChange={e => setReflection(e.target.value)}
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button onClick={() => saveReflection()} className="btn-primary btn-sm">
                <BookmarkCheck size={14} /> {t('study.save')}
              </button>
              <button onClick={() => saveReflection(true)} className="btn-secondary btn-sm">
                <Check size={14} /> {t('common.complete')}
              </button>
              {linked && (
                <Link to={`/study/${linked.id}`} className="btn-ghost btn-sm">
                  {t('study.myStudies')} <ArrowRight size={12} />
                </Link>
              )}
            </div>
          </div>

          <nav className="mt-6 flex items-center justify-between gap-3 no-print">
            {previous ? (
              <Link to={`/study/guide/${previous.id}`} className="btn-ghost btn-sm">
                <ArrowLeft size={13} /> {previous.reference}
              </Link>
            ) : <span />}
            {next ? (
              <Link to={`/study/guide/${next.id}`} className="btn-secondary btn-sm">
                {next.reference} <ArrowRight size={13} />
              </Link>
            ) : (
              <Link to="/study" className="btn-secondary btn-sm">{t('study.myStudies')}</Link>
            )}
          </nav>
        </article>

        <aside className="space-y-4">
          <section className="card p-4">
            <p className="eyebrow mb-2">{t('study.lukePlan')}</p>
            <div className="max-h-[26rem] space-y-1 overflow-y-auto pe-1 no-print">
              {LUKE_STUDIES_ALL.map(item => {
                const done = data.studies.some(s => s.sessionId === item.id && s.status === 'complete')
                return (
                  <Link
                    key={item.id}
                    to={`/study/guide/${item.id}`}
                    className={cn(
                      'flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-colors',
                      item.id === study.id ? 'bg-parchment/80 text-ink' : 'text-muted hover:bg-parchment/50 hover:text-ink',
                    )}
                  >
                    <span className="w-5 text-[0.62rem]">{done ? '✓' : item.number}</span>
                    <span className="min-w-0 flex-1 truncate">{lang === 'ar' && item.titleAr ? item.titleAr : item.title}</span>
                    <span className="shrink-0 text-[0.58rem] text-muted/70">{item.reference.replace('Luke ', '')}</span>
                  </Link>
                )
              })}
            </div>
          </section>

          <section className="card p-4">
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">
              {t('common.private')}
            </p>
            <p className="text-[0.7rem] leading-relaxed text-muted">
              {bi(
                'Guided notes are prepared for study. Your own reflections stay private in your account.',
                'الملاحظات الموجّهة مُعدّة للدراسة. تأملاتك الخاصة تبقى في حسابك.',
              )}
            </p>
          </section>

          {linked && (
            <section className="card p-4">
              <p className="label">{t('common.status')}</p>
              <p className="text-sm text-ink">
                {linked.status === 'complete' ? t('common.completed') : linked.status === 'draft' ? t('common.draft') : t('common.inProgress')}
              </p>
              <p className="mt-1 text-[0.68rem] text-muted">{formatShortDate(linked.updatedAt, lang)}</p>
              <Link to={`/study/${linked.id}`} className="btn-secondary btn-sm mt-3 w-full">
                {t('study.myStudies')}
              </Link>
            </section>
          )}
        </aside>
      </div>
    </div>
  )
}

function Section({
  title,
  icon,
  tone,
  children,
}: {
  title: string
  icon?: React.ReactNode
  tone?: 'forest'
  children: React.ReactNode
}) {
  return (
    <section className="mb-3 border-b border-line/60 pb-5 last:border-0">
      <div className="mb-2.5 flex items-center gap-2">
        {icon && <span className="text-sage">{icon}</span>}
        <h2 className={cn('font-display text-lg', tone === 'forest' ? 'text-forest' : 'text-ink')}>{title}</h2>
      </div>
      <div className="prose-abide text-[0.93rem] leading-[1.85]">{children}</div>
    </section>
  )
}
