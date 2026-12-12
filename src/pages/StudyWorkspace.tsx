import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  FileText,
  Printer,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { BOOKS, bookById } from '@/data/books'
import { EmptyState } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, downloadFile, makeReference, nowISO, uid } from '@/lib/utils'
import type {
  Study,
  StudyApplication,
  StudyInterpretation,
  StudyObservation,
  StudyStatus,
  StudyTheology,
  TranslationId,
} from '@/lib/types'

const emptyObservation = (): StudyObservation => ({
  characters: '',
  setting: '',
  repeated: '',
  commandsPromises: '',
  structure: '',
  notes: '',
})

const emptyInterpretation = (): StudyInterpretation => ({
  historical: '',
  literary: '',
  authorPurpose: '',
  audience: '',
  crossRefs: '',
  keyWords: '',
  meaning: '',
  gospelConnection: '',
})

const emptyApplication = (): StudyApplication => ({
  aboutGod: '',
  aboutHumanity: '',
  beliefCorrect: '',
  commandObey: '',
  promiseTrust: '',
  response: '',
})

const emptyTheology = (): StudyTheology => ({
  character: '',
  story: '',
  gospel: '',
  questions: '',
  perspectives: '',
})

type Tab = 'observation' | 'interpretation' | 'application' | 'theology'

export function StudyWorkspace() {
  const { id } = useParams<{ id: string }>()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { data, settings, t, save, remove, createStudy } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)
  const isNew = !id || id === 'new'

  const existing = useMemo(() => (isNew ? undefined : data.studies.find(s => s.id === id)), [data.studies, id, isNew])

  const makeBlank = (): Study => {
    const now = nowISO()
    const prefillBook = params.get('book') || 'Luke'
    const prefillChapter = Number(params.get('chapter') || 1)
    const prefillTitle = params.get('title') || ''
    return {
      id: uid('study'),
      title: prefillTitle,
      passage: prefillTitle ? '' : `${bookById(prefillBook)?.name ?? prefillBook} ${prefillChapter}`,
      bookId: prefillBook,
      chapterStart: prefillChapter,
      chapterEnd: prefillChapter,
      translation: settings.translation,
      status: 'draft',
      observation: emptyObservation(),
      interpretation: emptyInterpretation(),
      application: emptyApplication(),
      theology: emptyTheology(),
      tags: [],
      createdAt: now,
      updatedAt: now,
    }
  }

  const [draft, setDraft] = useState<Study>(() => existing ?? makeBlank())
  const [tab, setTab] = useState<Tab>('observation')
  const [tagText, setTagText] = useState((existing?.tags ?? []).join(', '))
  const [dirty, setDirty] = useState(false)

  useEffect(() => {
    if (existing) {
      setDraft(existing)
      setTagText(existing.tags.join(', '))
      setDirty(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const update = <K extends keyof Study>(key: K, value: Study[K]) => {
    setDraft(prev => ({ ...prev, [key]: value }))
    setDirty(true)
  }

  const updateSection = <K extends 'observation' | 'interpretation' | 'application' | 'theology'>(
    section: K,
    field: keyof Study[K],
    value: string,
  ) => {
    setDraft(prev => ({
      ...prev,
      [section]: { ...(prev[section] as object), [field]: value },
    }))
    setDirty(true)
  }

  const persist = (status?: StudyStatus) => {
    const tags = tagText
      .split(',')
      .map(tag => tag.trim())
      .filter(Boolean)
    const next: Study = {
      ...draft,
      status: status ?? draft.status,
      tags,
      passage:
        draft.passage.trim() ||
        makeReference(
          bookById(draft.bookId)?.name ?? draft.bookId,
          draft.chapterStart,
          draft.verseStart,
          draft.verseEnd,
        ),
      updatedAt: nowISO(),
    }
    setDraft(next)
    if (isNew) createStudy(next)
    else save('studies', next)
    setDirty(false)
    toast(t('study.saved'))
    if (isNew) navigate(`/study/${next.id}`, { replace: true })
  }

  const exportStudy = () => {
    const book = bookById(draft.bookId)
    const lines: string[] = [
      `# ${draft.title || draft.passage}`,
      '',
      `**Passage:** ${draft.passage}`,
      `**Status:** ${draft.status}`,
      draft.tags.length ? `**Tags:** ${draft.tags.join(', ')}` : '',
      '',
      '## Observation',
      `Main characters: ${draft.observation.characters}`,
      `Setting and events: ${draft.observation.setting}`,
      `Repeated words and ideas: ${draft.observation.repeated}`,
      `Commands, promises, warnings, contrasts: ${draft.observation.commandsPromises}`,
      `Structure: ${draft.observation.structure}`,
      `Other observations: ${draft.observation.notes}`,
      '',
      '## Interpretation',
      `Historical context: ${draft.interpretation.historical}`,
      `Literary context: ${draft.interpretation.literary}`,
      `Author's purpose: ${draft.interpretation.authorPurpose}`,
      `Original audience: ${draft.interpretation.audience}`,
      `Related passages: ${draft.interpretation.crossRefs}`,
      `Key words: ${draft.interpretation.keyWords}`,
      `Meaning: ${draft.interpretation.meaning}`,
      `Gospel connection: ${draft.interpretation.gospelConnection}`,
      '',
      '## Application',
      `About God: ${draft.application.aboutGod}`,
      `About humanity: ${draft.application.aboutHumanity}`,
      `Belief to correct: ${draft.application.beliefCorrect}`,
      `Command to obey: ${draft.application.commandObey}`,
      `Promise to trust: ${draft.application.promiseTrust}`,
      `Response: ${draft.application.response}`,
      '',
      '## Theological reflection',
      `God's character: ${draft.theology.character}`,
      `The larger story: ${draft.theology.story}`,
      `The Gospel: ${draft.theology.gospel}`,
      `Questions: ${draft.theology.questions}`,
      `Evangelical perspectives: ${draft.theology.perspectives}`,
      '',
    ].filter(line => line !== undefined)
    downloadFile(`abide-study-${book?.id ?? 'passage'}-${draft.chapterStart}.md`, lines.join('\n'), 'text/markdown')
  }

  if (!isNew && !existing) {
    return (
      <div className="mx-auto max-w-2xl py-10">
        <EmptyState
          icon={<FileText size={20} />}
          title={t('study.noStudies')}
          description={t('study.noStudiesDesc')}
          action={
            <Link to="/study" className="btn-primary">
              <ArrowLeft size={14} /> {t('study.myStudies')}
            </Link>
          }
        />
      </div>
    )
  }

  const book = bookById(draft.bookId)
  const tabs: { id: Tab; label: string; question: string }[] = [
    { id: 'observation', label: t('study.observation'), question: t('study.observationQ') },
    { id: 'interpretation', label: t('study.interpretation'), question: t('study.interpretationQ') },
    { id: 'application', label: t('study.applicationTab'), question: t('study.applicationQ') },
    { id: 'theology', label: t('study.theologyTab'), question: t('study.theologyQ') },
  ]

  return (
    <div className="animate-fade-up print-page">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 no-print">
        <Link to="/study" className="btn-ghost btn-sm">
          <ArrowLeft size={14} /> {t('study.myStudies')}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          {isNew ? (
            <span className="chip">{t('common.draft')}</span>
          ) : (
            <select
              className="input w-auto py-1.5 text-xs"
              value={draft.status}
              onChange={e => update('status', e.target.value as StudyStatus)}
              aria-label={t('common.status')}
            >
              <option value="draft">{t('common.draft')}</option>
              <option value="in_progress">{t('common.inProgress')}</option>
              <option value="complete">{t('common.completed')}</option>
            </select>
          )}
          <button onClick={() => persist()} className="btn-primary" disabled={!dirty && !isNew}>
            <Save size={14} /> {t('common.save')}
          </button>
          <button onClick={() => persist('complete')} className="btn-secondary">
            <Check size={14} /> {t('common.complete')}
          </button>
        </div>
      </div>

      <header className="mb-6">
        <p className="eyebrow mb-2">{t('study.title')}</p>
        <input
          className="w-full border-0 bg-transparent font-display text-[1.9rem] font-medium leading-tight text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0 sm:text-[2.35rem]"
          placeholder={t('study.titlePlaceholder')}
          value={draft.title}
          onChange={e => update('title', e.target.value)}
          aria-label={t('common.title')}
        />
        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
          <BookOpen size={14} className="text-sage" />
          <input
            className="input max-w-xs py-1.5 text-xs"
            value={draft.passage}
            onChange={e => update('passage', e.target.value)}
            placeholder={t('study.passage')}
            aria-label={t('study.passage')}
          />
          <Link
            to={`/read?book=${draft.bookId}&chapter=${draft.chapterStart}${draft.verseStart ? `&verse=${draft.verseStart}` : ''}`}
            className="link-quiet text-xs no-print"
          >
            {bi('Open passage', 'افتح المقطع')} <ExternalLink size={11} className="inline" />
          </Link>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1fr_17rem]">
        <div>
          <div className="mb-4 grid gap-3 rounded-2xl border border-line/80 bg-surface/70 p-4 sm:grid-cols-2 lg:grid-cols-4 no-print">
            <div>
              <label className="label" htmlFor="study-book">{t('reader.chooseBook')}</label>
              <select
                id="study-book"
                className="input py-1.5 text-xs"
                value={draft.bookId}
                onChange={e => update('bookId', e.target.value)}
              >
                {BOOKS.map(b => (
                  <option key={b.id} value={b.id}>{lang === 'ar' ? b.nameAr : b.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="study-ch">{t('common.chapter')}</label>
              <div className="flex items-center gap-1.5">
                <input
                  id="study-ch"
                  type="number"
                  min={1}
                  max={book?.chapters ?? 150}
                  className="input py-1.5 text-xs"
                  value={draft.chapterStart}
                  onChange={e => update('chapterStart', Math.max(1, Number(e.target.value) || 1))}
                />
                <span className="text-muted">–</span>
                <input
                  type="number"
                  min={1}
                  max={book?.chapters ?? 150}
                  className="input py-1.5 text-xs"
                  value={draft.chapterEnd}
                  onChange={e => update('chapterEnd', Math.max(1, Number(e.target.value) || 1))}
                  aria-label={t('common.chapter')}
                />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="study-vs">{t('common.verses')}</label>
              <div className="flex items-center gap-1.5">
                <input
                  id="study-vs"
                  type="number"
                  min={1}
                  className="input py-1.5 text-xs"
                  value={draft.verseStart ?? ''}
                  onChange={e => update('verseStart', e.target.value ? Number(e.target.value) : undefined)}
                  placeholder="1"
                />
                <span className="text-muted">–</span>
                <input
                  type="number"
                  min={1}
                  className="input py-1.5 text-xs"
                  value={draft.verseEnd ?? ''}
                  onChange={e => update('verseEnd', e.target.value ? Number(e.target.value) : undefined)}
                  aria-label={t('common.verses')}
                />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="study-tr">{t('reader.translation')}</label>
              <select
                id="study-tr"
                className="input py-1.5 text-xs"
                value={draft.translation}
                onChange={e => update('translation', e.target.value as TranslationId)}
              >
                <option value="web">WEB</option>
                <option value="svd">SVD</option>
              </select>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="flex flex-wrap gap-1 border-b border-line/70 px-3 pt-3 no-print">
              {tabs.map(item => {
                const filled = Object.values(draft[item.id] as unknown as Record<string, string>).some(v => v.trim())
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={cn(
                      'relative rounded-t-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                      tab === item.id
                        ? 'bg-parchment/60 text-ink'
                        : 'text-muted hover:bg-parchment/30 hover:text-ink',
                    )}
                  >
                    {item.label}
                    {filled && <span className="ms-1.5 inline-block h-1.5 w-1.5 rounded-full bg-sage" />}
                  </button>
                )
              })}
            </div>

            <div className="p-5 sm:p-7">
              <div className="mb-4">
                <p className="font-display text-lg text-ink">{tabs.find(item => item.id === tab)?.question}</p>
              </div>

              {tab === 'observation' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t('study.observations.characters')} value={draft.observation.characters} onChange={v => updateSection('observation', 'characters', v)} />
                  <Field label={t('study.observations.setting')} value={draft.observation.setting} onChange={v => updateSection('observation', 'setting', v)} />
                  <Field label={t('study.observations.repeated')} value={draft.observation.repeated} onChange={v => updateSection('observation', 'repeated', v)} />
                  <Field label={t('study.observations.commands')} value={draft.observation.commandsPromises} onChange={v => updateSection('observation', 'commandsPromises', v)} />
                  <Field label={t('study.observations.structure')} value={draft.observation.structure} onChange={v => updateSection('observation', 'structure', v)} />
                  <Field label={t('study.observations.notes')} value={draft.observation.notes} onChange={v => updateSection('observation', 'notes', v)} />
                </div>
              )}

              {tab === 'interpretation' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t('study.interp.historical')} value={draft.interpretation.historical} onChange={v => updateSection('interpretation', 'historical', v)} />
                  <Field label={t('study.interp.literary')} value={draft.interpretation.literary} onChange={v => updateSection('interpretation', 'literary', v)} />
                  <Field label={t('study.interp.author')} value={draft.interpretation.authorPurpose} onChange={v => updateSection('interpretation', 'authorPurpose', v)} />
                  <Field label={t('study.interp.audience')} value={draft.interpretation.audience} onChange={v => updateSection('interpretation', 'audience', v)} />
                  <Field label={t('study.interp.crossRefs')} value={draft.interpretation.crossRefs} onChange={v => updateSection('interpretation', 'crossRefs', v)} />
                  <Field label={t('study.interp.words')} value={draft.interpretation.keyWords} onChange={v => updateSection('interpretation', 'keyWords', v)} />
                  <Field label={t('study.interp.meaning')} value={draft.interpretation.meaning} onChange={v => updateSection('interpretation', 'meaning', v)} />
                  <Field label={t('study.interp.gospel')} value={draft.interpretation.gospelConnection} onChange={v => updateSection('interpretation', 'gospelConnection', v)} />
                </div>
              )}

              {tab === 'application' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t('study.app.god')} value={draft.application.aboutGod} onChange={v => updateSection('application', 'aboutGod', v)} />
                  <Field label={t('study.app.human')} value={draft.application.aboutHumanity} onChange={v => updateSection('application', 'aboutHumanity', v)} />
                  <Field label={t('study.app.belief')} value={draft.application.beliefCorrect} onChange={v => updateSection('application', 'beliefCorrect', v)} />
                  <Field label={t('study.app.command')} value={draft.application.commandObey} onChange={v => updateSection('application', 'commandObey', v)} />
                  <Field label={t('study.app.promise')} value={draft.application.promiseTrust} onChange={v => updateSection('application', 'promiseTrust', v)} />
                  <Field label={t('study.app.response')} value={draft.application.response} onChange={v => updateSection('application', 'response', v)} />
                </div>
              )}

              {tab === 'theology' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t('study.theo.character')} value={draft.theology.character} onChange={v => updateSection('theology', 'character', v)} />
                  <Field label={t('study.theo.story')} value={draft.theology.story} onChange={v => updateSection('theology', 'story', v)} />
                  <Field label={t('study.theo.gospel')} value={draft.theology.gospel} onChange={v => updateSection('theology', 'gospel', v)} />
                  <Field label={t('study.theo.questions')} value={draft.theology.questions} onChange={v => updateSection('theology', 'questions', v)} />
                  <Field label={t('study.theo.perspectives')} value={draft.theology.perspectives} onChange={v => updateSection('theology', 'perspectives', v)} />
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="space-y-4 no-print">
          <section className="card p-4">
            <p className="label">{t('common.tags')}</p>
            <input
              className="input text-xs"
              value={tagText}
              onChange={e => { setTagText(e.target.value); setDirty(true) }}
              placeholder={bi('grace, prayer, Luke', 'نعمة، صلاة، لوقا')}
            />
            <div className="mt-3 flex flex-wrap gap-1">
              {tagText
                .split(',')
                .map(tag => tag.trim())
                .filter(Boolean)
                .map(tag => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
            </div>
          </section>

          <section className="card p-4">
            <p className="mb-2 text-xs leading-relaxed text-muted">{t('study.aiHint')}</p>
            <Link
              to={`/assistant?passage=${encodeURIComponent(draft.passage || draft.title)}&question=${encodeURIComponent(
                bi(
                  'Review my interpretation of this passage. Distinguish what the text says, what is inferred, and what is theologically disputed.',
                  'راجع تفسيري لهذا المقطع. ميّز بين ما يقوله النص وما يُستنتج وما هو محل خلاف لاهوتي.',
                ),
              )}`}
              className="btn-secondary w-full text-xs"
            >
              <Sparkles size={13} /> {t('assistant.title')}
            </Link>
          </section>

          <section className="card space-y-1 p-3">
            <button onClick={exportStudy} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted transition-colors hover:bg-parchment/60 hover:text-ink">
              <Download size={13} /> {t('study.export')}
            </button>
            <button onClick={() => window.print()} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted transition-colors hover:bg-parchment/60 hover:text-ink">
              <Printer size={13} /> {t('study.exportPdf')}
            </button>
            {!isNew && (
              <button
                onClick={() => {
                  if (confirm(t('study.deleteConfirm'))) {
                    remove('studies', draft.id)
                    navigate('/study')
                  }
                }}
                className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-danger transition-colors hover:bg-danger/10"
              >
                <Trash2 size={13} /> {t('common.delete')}
              </button>
            )}
          </section>

          <p className="px-1 text-[0.65rem] leading-relaxed text-muted">{t('study.privateNote')}</p>
        </aside>
      </div>

      <div className="mt-5 flex justify-end no-print">
        <button onClick={() => persist()} className="btn-primary" disabled={!dirty && !isNew}>
          <Save size={14} /> {t('common.saveChanges')}
        </button>
      </div>
    </div>
  )
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="label">{label}</label>
      <textarea
        className="input min-h-[5.5rem] resize-y text-sm leading-relaxed"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="…"
      />
    </div>
  )
}
