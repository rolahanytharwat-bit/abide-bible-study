import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  Languages,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { WORD_STUDIES, type WordStudy } from '@/content/words'
import { parseReference } from '@/content/luke'
import { Callout, PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, nowISO, uid } from '@/lib/utils'
import type { WordNote } from '@/lib/types'

export function Words() {
  const { data, settings, t, save } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState<'all' | 'greek' | 'hebrew'>('all')
  const [selectedId, setSelectedId] = useState(WORD_STUDIES[0]?.id ?? '')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return WORD_STUDIES.filter(word => {
      if (language !== 'all' && word.language !== language) return false
      if (!q) return true
      return (
        word.word.toLowerCase().includes(q) ||
        word.transliteration.toLowerCase().includes(q) ||
        word.strongs.toLowerCase().includes(q) ||
        word.gloss.toLowerCase().includes(q) ||
        word.context.toLowerCase().includes(q)
      )
    })
  }, [query, language])

  const selected = results.find(word => word.id === selectedId) ?? results[0] ?? WORD_STUDIES[0]
  const note = data.wordNotes.find(item => item.wordId === selected?.id)
  const [noteDraft, setNoteDraft] = useState(note?.body ?? '')

  useEffect(() => {
    const existing = data.wordNotes.find(item => item.wordId === selected?.id)
    setNoteDraft(existing?.body ?? '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected?.id, data.wordNotes])

  const choose = (word: WordStudy) => {
    const existing = data.wordNotes.find(item => item.wordId === word.id)
    setSelectedId(word.id)
    setNoteDraft(existing?.body ?? '')
  }

  const saveNote = () => {
    if (!selected) return
    const item: WordNote = {
      id: note?.id ?? uid('word'),
      wordId: selected.id,
      body: noteDraft,
      createdAt: note?.createdAt ?? nowISO(),
      updatedAt: nowISO(),
    }
    save('wordNotes', item)
    toast(t('common.saved'))
  }

  const greekCount = WORD_STUDIES.filter(word => word.language === 'greek').length
  const hebrewCount = WORD_STUDIES.filter(word => word.language === 'hebrew').length

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.words')}
        title={t('words.title')}
        description={t('words.subtitle')}
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="input ps-9"
            placeholder={t('words.searchPlaceholder')}
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label={t('words.searchPlaceholder')}
          />
        </div>
        <div className="flex gap-1.5">
          {(['all', 'greek', 'hebrew'] as const).map(option => (
            <button
              key={option}
              onClick={() => setLanguage(option)}
              className={cn('chip', language === option && 'chip-active')}
            >
              {option === 'all' ? t('common.all') : option === 'greek' ? `${t('words.greek')} (${greekCount})` : `${t('words.hebrew')} (${hebrewCount})`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[19rem_1fr]">
        <aside className="max-h-[42rem] space-y-1.5 overflow-y-auto pe-1">
          {results.map(word => (
            <button
              key={word.id}
              onClick={() => choose(word)}
              className={cn(
                'flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-start transition-colors',
                selected?.id === word.id
                  ? 'border-sage/50 bg-parchment/60'
                  : 'border-line/70 bg-surface/60 hover:border-sage/40 hover:bg-surface',
              )}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-[0.62rem] font-semibold text-forest" dir="ltr">
                {word.language === 'greek' ? 'G' : 'H'}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="truncate text-sm font-medium text-ink" dir="ltr">{word.transliteration}</span>
                  <span className="text-[0.62rem] text-gold">{word.strongs}</span>
                </span>
                <span className="mt-0.5 block truncate text-[0.68rem] text-muted">{word.gloss}</span>
              </span>
              <span className="shrink-0 text-lg text-forest" dir="ltr">{word.word}</span>
            </button>
          ))}
          {results.length === 0 && (
            <p className="rounded-xl border border-dashed border-line px-4 py-10 text-center text-sm text-muted">
              {t('words.noResults')}
            </p>
          )}
        </aside>

        {selected ? (
          <article className="card p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h1 className="font-display text-3xl text-ink" dir="ltr">{selected.word}</h1>
                  <span className="text-lg italic text-muted" dir="ltr">{selected.transliteration}</span>
                  <span className="chip">{selected.strongs}</span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {selected.language === 'greek' ? t('words.greek') : t('words.hebrew')} · {t('words.transliteration')}
                </p>
              </div>
              <Link to={`/words`} className="chip">
                <Languages size={12} /> {selected.language === 'greek' ? 'κοινή' : 'עברית'}
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="label">{t('words.gloss')}</p>
                <p className="text-sm leading-relaxed text-ink/90">{selected.gloss}</p>
              </div>
              <div>
                <p className="label">{t('words.form')}</p>
                <p className="text-sm leading-relaxed text-ink/90" dir="auto">{selected.form}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="label">{t('words.context')}</p>
              <p className="prose-abide text-sm">{selected.context}</p>
            </div>

            <div className="mt-5">
              <p className="mb-2 label">{t('words.occurrences')}</p>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {selected.occurrences.map(occurrence => {
                  const ref = parseReference(occurrence.reference)
                  return (
                    <Link
                      key={occurrence.reference}
                      to={`/read?book=${ref.bookId}&chapter=${ref.chapter}${ref.verseStart ? `&verse=${ref.verseStart}` : ''}`}
                      className="rounded-xl border border-line/70 bg-parchment/25 px-3 py-2.5 transition-colors hover:border-sage/50"
                    >
                      <span className="flex items-center gap-1.5 text-xs font-medium text-ink">
                        <BookOpen size={12} className="text-sage" /> {occurrence.reference}
                      </span>
                      {occurrence.note && <span className="mt-0.5 block text-[0.68rem] leading-relaxed text-muted">{occurrence.note}</span>}
                    </Link>
                  )
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted">{t('words.example')}:</span>
              {(() => {
                const ref = parseReference(selected.passage)
                return (
                  <Link to={`/read?book=${ref.bookId}&chapter=${ref.chapter}${ref.verseStart ? `&verse=${ref.verseStart}` : ''}`} className="link-quiet text-xs">
                    {selected.passage} <ArrowUpRight size={11} className="inline" />
                  </Link>
                )
              })()}
            </div>

            <div className="mt-5 border-t border-line/70 pt-4">
              <p className="mb-2 label">{t('words.sources')}</p>
              <div className="flex flex-wrap gap-2">
                {selected.sourceLinks.map(link => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary btn-sm"
                  >
                    {link.label} <ArrowUpRight size={11} />
                  </a>
                ))}
              </div>
            </div>

            <Callout tone="gold" className="mt-5 flex gap-2.5">
              <ShieldAlert size={15} className="mt-0.5 shrink-0" />
              <span>{t('words.caution')}</span>
            </Callout>

            <div className="mt-5 border-t border-line/70 pt-4">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="label mb-0">{t('words.myNotes')}</p>
                <span className="inline-flex items-center gap-1 text-[0.62rem] text-muted">
                  <Sparkles size={11} /> {t('common.private')}
                </span>
              </div>
              <textarea
                className="input min-h-[5.5rem] resize-y text-sm leading-relaxed"
                value={noteDraft}
                onChange={e => setNoteDraft(e.target.value)}
                placeholder={bi('What does this word contribute to the meaning of the passage?', 'ماذا تضيف هذه الكلمة إلى معنى المقطع؟')}
              />
              <button onClick={saveNote} className="btn-secondary btn-sm mt-2">{t('common.save')}</button>
            </div>
          </article>
        ) : null}
      </div>
    </div>
  )
}
