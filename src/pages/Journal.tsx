import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  CalendarDays,
  Feather,
  NotebookPen,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { JOURNAL_KINDS } from '@/content/prompts'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, formatDate, formatShortDate, excerpt, todayISO, uid } from '@/lib/utils'
import type { JournalEntry, JournalKind } from '@/lib/types'

const kindKey: Record<JournalKind, string> = {
  reflection: 'journal.reflection',
  gratitude: 'journal.gratitude',
  lesson: 'journal.lesson',
  question: 'journal.question',
  milestone: 'journal.milestone',
  note: 'journal.note',
}

export function Journal() {
  const { data, settings, t, save, remove } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)
  const [params, setParams] = useSearchParams()

  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<JournalKind | 'all'>('all')
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState<JournalEntry | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<JournalEntry | null>(null)

  const [draftKind, setDraftKind] = useState<JournalKind>('reflection')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [date, setDate] = useState(todayISO())
  const [reference, setReference] = useState('')
  const [tagText, setTagText] = useState('')

  const openEditor = (entry?: JournalEntry, prefillPrompt?: string) => {
    if (entry) {
      setEditing(entry)
      setDraftKind(entry.kind)
      setTitle(entry.title)
      setBody(entry.body)
      setDate(entry.date)
      setReference(entry.reference ?? '')
      setTagText(entry.tags.join(', '))
    } else {
      setEditing(null)
      setDraftKind('reflection')
      setTitle('')
      setBody(prefillPrompt ? `> ${prefillPrompt}\n\n` : '')
      setDate(todayISO())
      setReference('')
      setTagText('')
    }
    setEditorOpen(true)
  }

  useEffect(() => {
    const newKind = params.get('new')
    if (!newKind) return
    const valid = JOURNAL_KINDS.some(k => k.id === newKind)
    const prompt = params.get('prompt') ?? undefined
    setEditing(null)
    setDraftKind(valid ? (newKind as JournalKind) : 'reflection')
    setTitle(prompt ? excerpt(prompt, 60) : '')
    setBody(prompt ? `> ${prompt}\n\n` : '')
    setDate(todayISO())
    setReference('')
    setTagText('')
    setEditorOpen(true)
    const next = new URLSearchParams(params)
    next.delete('new')
    next.delete('prompt')
    setParams(next, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...data.journal]
      .filter(entry => kind === 'all' || entry.kind === kind)
      .filter(entry => {
        if (!q) return true
        return (
          entry.title.toLowerCase().includes(q) ||
          entry.body.toLowerCase().includes(q) ||
          (entry.reference ?? '').toLowerCase().includes(q) ||
          entry.tags.some(tag => tag.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => {
        const byDate = b.date.localeCompare(a.date)
        return byDate !== 0 ? byDate : b.createdAt.localeCompare(a.createdAt)
      })
  }, [data.journal, kind, query])

  const saveEntry = () => {
    const tags = tagText.split(',').map(tag => tag.trim()).filter(Boolean)
    if (!body.trim() && !title.trim()) return
    const entry: JournalEntry = {
      id: editing?.id ?? uid('journal'),
      kind: draftKind,
      title: title.trim() || excerpt(body, 50) || t('common.untitled'),
      body,
      date,
      reference: reference.trim() || undefined,
      tags,
      createdAt: editing?.createdAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    save('journal', entry)
    setEditorOpen(false)
    toast(t('journal.saved'))
  }

  const counts = useMemo(() => {
    const map = new Map<string, number>()
    data.journal.forEach(entry => map.set(entry.kind, (map.get(entry.kind) ?? 0) + 1))
    return map
  }, [data.journal])

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.journal')}
        title={t('journal.title')}
        description={t('journal.subtitle')}
        actions={
          <button onClick={() => openEditor()} className="btn-primary">
            <Plus size={15} /> {t('journal.newEntry')}
          </button>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_16rem]">
        <div>
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search size={15} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                className="input ps-9"
                placeholder={t('journal.searchPlaceholder')}
                value={query}
                onChange={e => setQuery(e.target.value)}
                aria-label={t('journal.searchPlaceholder')}
              />
            </div>
            <select
              className="input w-full sm:w-44"
              value={kind}
              onChange={e => setKind(e.target.value as JournalKind | 'all')}
              aria-label={t('journal.kindFilter')}
            >
              <option value="all">{t('common.all')}</option>
              {JOURNAL_KINDS.map(item => (
                <option key={item.id} value={item.id}>{lang === 'ar' ? item.ar : item.en}</option>
              ))}
            </select>
          </div>

          {entries.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {entries.map(entry => (
                <article key={entry.id} className="card group flex flex-col p-5">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <span className="chip">{t(kindKey[entry.kind])}</span>
                    <span className="flex items-center gap-1 text-[0.62rem] text-muted">
                      <CalendarDays size={11} /> {formatShortDate(entry.date, lang)}
                    </span>
                  </div>
                  <button onClick={() => openEditor(entry)} className="text-start">
                    <h2 className="font-display text-lg leading-snug text-ink group-hover:text-forest">{entry.title}</h2>
                    <p className="mt-1.5 line-clamp-4 whitespace-pre-wrap text-sm leading-relaxed text-muted" dir="auto">
                      {entry.body.replace(/^>\s?/gm, '')}
                    </p>
                  </button>
                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
                    {entry.reference && <span className="text-[0.62rem] text-gold">{entry.reference}</span>}
                    {entry.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-[0.6rem] text-muted">#{tag}</span>
                    ))}
                    <span className="ms-auto flex items-center gap-0.5">
                      <button onClick={() => openEditor(entry)} className="icon-btn h-7 w-7" aria-label={t('common.edit')}>
                        <Pencil size={12} />
                      </button>
                      <button onClick={() => setDeleteTarget(entry)} className="icon-btn h-7 w-7 hover:text-danger" aria-label={t('common.delete')}>
                        <Trash2 size={12} />
                      </button>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<NotebookPen size={20} />}
              title={query ? t('common.empty') : t('journal.noEntries')}
              description={t('journal.noEntriesDesc')}
              action={
                <button onClick={() => openEditor()} className="btn-primary">
                  <Plus size={14} /> {t('journal.newEntry')}
                </button>
              }
            />
          )}
        </div>

        <aside className="space-y-4">
          <section className="card p-5">
            <p className="eyebrow mb-2">{t('journal.kindFilter')}</p>
            <div className="space-y-1">
              <button
                onClick={() => setKind('all')}
                className={cn('flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm', kind === 'all' ? 'bg-parchment/70 text-ink' : 'text-muted hover:bg-parchment/40')}
              >
                {t('common.all')} <span className="text-[0.62rem]">{data.journal.length}</span>
              </button>
              {JOURNAL_KINDS.map(item => (
                <button
                  key={item.id}
                  onClick={() => setKind(item.id)}
                  className={cn('flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm', kind === item.id ? 'bg-parchment/70 text-ink' : 'text-muted hover:bg-parchment/40')}
                >
                  {lang === 'ar' ? item.ar : item.en}
                  <span className="text-[0.62rem]">{counts.get(item.id) ?? 0}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={14} className="text-gold" />
              <p className="eyebrow">{t('dashboard.reflection')}</p>
            </div>
            <p className="text-[0.7rem] leading-relaxed text-muted">{t('journal.privateNote')}</p>
            <button onClick={() => openEditor()} className="btn-secondary btn-sm mt-3 w-full">
              <Feather size={13} /> {t('dashboard.answerJournal')}
            </button>
          </section>
        </aside>
      </div>

      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editing ? t('common.edit') : t('journal.newEntry')}
        description={t('journal.privateNote')}
        size="lg"
        footer={
          <div className="flex items-center justify-between gap-3">
            <span className="text-[0.68rem] text-muted">{formatDate(date, lang)}</span>
            <div className="flex gap-2">
              <button onClick={() => setEditorOpen(false)} className="btn-ghost">{t('common.cancel')}</button>
              <button onClick={saveEntry} disabled={!title.trim() && !body.trim()} className="btn-primary">
                {t('common.save')}
              </button>
            </div>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="journal-kind">{t('common.type')}</label>
              <select id="journal-kind" className="input" value={draftKind} onChange={e => setDraftKind(e.target.value as JournalKind)}>
                {JOURNAL_KINDS.map(item => (
                  <option key={item.id} value={item.id}>{lang === 'ar' ? item.ar : item.en}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="journal-date">{t('common.date')}</label>
              <input id="journal-date" type="date" className="input" value={date} onChange={e => setDate(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="journal-title">{t('common.title')}</label>
            <input id="journal-title" className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder={t('common.optional')} />
          </div>
          <div>
            <label className="label" htmlFor="journal-body">{t('journal.body')}</label>
            <textarea
              id="journal-body"
              className="input min-h-[12rem] resize-y leading-relaxed"
              value={body}
              onChange={e => setBody(e.target.value)}
              placeholder={bi('Write honestly. There is no minimum length.', 'اكتب بصدق. لا حد أدنى للطول.')}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="journal-ref">{t('journal.linkedPassage')}</label>
              <input id="journal-ref" className="input" value={reference} onChange={e => setReference(e.target.value)} placeholder="Luke 15:11–32" />
            </div>
            <div>
              <label className="label" htmlFor="journal-tags">{t('common.tags')}</label>
              <input id="journal-tags" className="input" value={tagText} onChange={e => setTagText(e.target.value)} placeholder={bi('grace, family', 'نعمة، عائلة')} />
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t('common.delete')}
        description={t('journal.deleteConfirm')}
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setDeleteTarget(null)} className="btn-ghost">{t('common.cancel')}</button>
            <button
              onClick={() => {
                if (deleteTarget) {
                  remove('journal', deleteTarget.id)
                  setDeleteTarget(null)
                  toast(t('common.delete'))
                }
              }}
              className="btn-primary"
            >
              {t('common.delete')}
            </button>
          </div>
        }
      >
        <p className="text-sm text-ink">{deleteTarget?.title}</p>
      </Modal>
    </div>
  )
}
