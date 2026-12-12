import { useMemo, useState } from 'react'
import {
  CalendarDays,
  Check,
  Clock3,
  HandHeart,
  MessageCirclePlus,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { PRAYER_CATEGORIES } from '@/content/prompts'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, formatDate, formatShortDate, nowISO, todayISO, uid } from '@/lib/utils'
import type { PrayerRequest, PrayerStatus } from '@/lib/types'

type Filter = PrayerStatus | 'all'

const statusKey: Record<PrayerStatus, string> = {
  ongoing: 'prayer.ongoing',
  waiting: 'prayer.waiting',
  answered: 'prayer.answered',
}

export function Prayer() {
  const { data, settings, t, save, remove } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [filter, setFilter] = useState<Filter>('ongoing')
  const [query, setQuery] = useState('')
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState<PrayerRequest | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<PrayerRequest | null>(null)
  const [answerTarget, setAnswerTarget] = useState<PrayerRequest | null>(null)
  const [answerNote, setAnswerNote] = useState('')
  const [updateOpenId, setUpdateOpenId] = useState<string | null>(null)
  const [updateText, setUpdateText] = useState('')

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [status, setStatus] = useState<PrayerStatus>('ongoing')
  const [tagText, setTagText] = useState('')

  const openEditor = (request?: PrayerRequest) => {
    if (request) {
      setEditing(request)
      setTitle(request.title)
      setDetail(request.detail)
      setStatus(request.status)
      setTagText(request.tags.join(', '))
    } else {
      setEditing(null)
      setTitle('')
      setDetail('')
      setStatus('ongoing')
      setTagText('')
    }
    setEditorOpen(true)
  }

  const saveRequest = () => {
    if (!title.trim()) return
    const tags = tagText.split(',').map(tag => tag.trim()).filter(Boolean)
    const request: PrayerRequest = {
      id: editing?.id ?? uid('prayer'),
      title: title.trim(),
      detail,
      status,
      openedAt: editing?.openedAt ?? todayISO(),
      answeredAt: status === 'answered' ? editing?.answeredAt ?? todayISO() : undefined,
      answeredNote: status === 'answered' ? editing?.answeredNote : undefined,
      updates: editing?.updates ?? [],
      tags,
      createdAt: editing?.createdAt ?? nowISO(),
      updatedAt: nowISO(),
    }
    save('prayers', request)
    setEditorOpen(false)
    toast(t('common.saved'))
  }

  const addUpdate = (request: PrayerRequest) => {
    if (!updateText.trim()) return
    save('prayers', {
      ...request,
      updates: [
        ...request.updates,
        { id: uid('update'), date: todayISO(), text: updateText.trim() },
      ],
      updatedAt: nowISO(),
    })
    setUpdateText('')
    setUpdateOpenId(null)
    toast(t('common.saved'))
  }

  const markAnswered = () => {
    if (!answerTarget) return
    save('prayers', {
      ...answerTarget,
      status: 'answered',
      answeredAt: todayISO(),
      answeredNote: answerNote.trim() || undefined,
      updatedAt: nowISO(),
    })
    setAnswerTarget(null)
    setAnswerNote('')
    toast(t('prayer.answered'))
  }

  const requests = useMemo(() => {
    const q = query.trim().toLowerCase()
    return [...data.prayers]
      .filter(request => filter === 'all' || request.status === filter)
      .filter(request => {
        if (!q) return true
        return (
          request.title.toLowerCase().includes(q) ||
          request.detail.toLowerCase().includes(q) ||
          request.tags.some(tag => tag.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => {
        if (a.status === 'answered' && b.status !== 'answered') return 1
        if (b.status === 'answered' && a.status !== 'answered') return -1
        return b.updatedAt.localeCompare(a.updatedAt)
      })
  }, [data.prayers, filter, query])

  const counts = {
    ongoing: data.prayers.filter(p => p.status === 'ongoing').length,
    waiting: data.prayers.filter(p => p.status === 'waiting').length,
    answered: data.prayers.filter(p => p.status === 'answered').length,
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.prayer')}
        title={t('prayer.title')}
        description={t('prayer.subtitle')}
        actions={
          <button onClick={() => openEditor()} className="btn-primary">
            <Plus size={15} /> {t('prayer.newRequest')}
          </button>
        }
      />

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'ongoing', 'waiting', 'answered'] as Filter[]).map(option => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={cn('chip', filter === option && 'chip-active')}
            >
              {option === 'all' ? t('common.all') : t(statusKey[option])}
              <span className="text-[0.6rem] opacity-70">
                {option === 'all' ? data.prayers.length : counts[option]}
              </span>
            </button>
          ))}
        </div>
        <div className="relative ms-auto w-full sm:w-64">
          <Search size={14} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="input py-2 ps-9 text-xs"
            placeholder={t('common.search')}
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label={t('common.search')}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_17rem]">
        <div>
          {requests.length ? (
            <div className="space-y-3">
              {requests.map(request => (
                <article key={request.id} className={cn('card p-5', request.status === 'answered' && 'bg-sage/[0.06]')}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            'chip',
                            request.status === 'answered' && 'border-sage/40 bg-sage/15 text-forest',
                            request.status === 'waiting' && 'border-gold/40 bg-gold-soft/40 text-ink',
                          )}
                        >
                          {t(statusKey[request.status])}
                        </span>
                        {request.tags.map(tag => (
                          <span key={tag} className="text-[0.62rem] text-muted">#{tag}</span>
                        ))}
                      </div>
                      <h2 className="mt-2 font-display text-xl text-ink">{request.title}</h2>
                      {request.detail && (
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-muted" dir="auto">
                          {request.detail}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-0.5">
                      <button onClick={() => openEditor(request)} className="icon-btn h-8 w-8" aria-label={t('common.edit')}>
                        <Pencil size={13} />
                      </button>
                      <button onClick={() => setDeleteTarget(request)} className="icon-btn h-8 w-8 hover:text-danger" aria-label={t('common.delete')}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.65rem] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={11} /> {t('prayer.opened')} {formatShortDate(request.openedAt, lang)}
                    </span>
                    {request.answeredAt && (
                      <span className="inline-flex items-center gap-1 text-forest">
                        <Check size={11} /> {formatShortDate(request.answeredAt, lang)}
                      </span>
                    )}
                  </div>

                  {request.answeredNote && (
                    <p className="mt-2 rounded-lg border border-sage/30 bg-sage/10 px-3 py-2 text-xs leading-relaxed text-ink/85">
                      {request.answeredNote}
                    </p>
                  )}

                  {request.updates.length > 0 && (
                    <div className="mt-3 border-t border-line/70 pt-3">
                      <p className="label">{t('prayer.updates')}</p>
                      <ul className="space-y-1.5">
                        {request.updates.map(update => (
                          <li key={update.id} className="flex gap-2 text-xs text-muted">
                            <Clock3 size={11} className="mt-0.5 shrink-0" />
                            <span className="text-[0.62rem] text-muted/80">{formatShortDate(update.date, lang)}</span>
                            <span className="text-ink/80" dir="auto">{update.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {updateOpenId === request.id ? (
                      <div className="flex w-full items-center gap-2">
                        <input
                          className="input py-1.5 text-xs"
                          autoFocus
                          value={updateText}
                          onChange={e => setUpdateText(e.target.value)}
                          placeholder={t('prayer.updatePlaceholder')}
                          onKeyDown={e => {
                            if (e.key === 'Enter') addUpdate(request)
                            if (e.key === 'Escape') setUpdateOpenId(null)
                          }}
                        />
                        <button onClick={() => addUpdate(request)} className="btn-primary btn-sm">{t('common.save')}</button>
                        <button onClick={() => setUpdateOpenId(null)} className="btn-ghost btn-sm">{t('common.cancel')}</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setUpdateOpenId(request.id); setUpdateText('') }}
                        className="btn-ghost btn-sm"
                      >
                        <MessageCirclePlus size={13} /> {t('prayer.addUpdate')}
                      </button>
                    )}
                    {request.status !== 'answered' ? (
                      <button
                        onClick={() => { setAnswerTarget(request); setAnswerNote('') }}
                        className="btn-secondary btn-sm"
                      >
                        <Check size={13} /> {t('prayer.markAnswered')}
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          save('prayers', {
                            ...request,
                            status: 'ongoing',
                            answeredAt: undefined,
                            answeredNote: undefined,
                            updatedAt: nowISO(),
                          })
                        }
                        className="btn-ghost btn-sm"
                      >
                        <RotateCcw size={13} /> {t('prayer.reopen')}
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<HandHeart size={20} />}
              title={query ? t('common.empty') : t('prayer.noRequests')}
              description={t('prayer.noRequestsDesc')}
              action={
                <button onClick={() => openEditor()} className="btn-primary">
                  <Plus size={14} /> {t('prayer.newRequest')}
                </button>
              }
            />
          )}
        </div>

        <aside className="space-y-4">
          <section className="card p-5">
            <p className="eyebrow mb-2">{t('prayer.thanks')}</p>
            <p className="font-display text-3xl text-ink">{counts.answered}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {bi('Remembered answers to prayer, kept privately before God.', 'إجابات محفوظة للصلاة، أمام الله بخصوصية.')}
            </p>
          </section>
          <section className="card p-5">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles size={14} className="text-gold" />
              <p className="eyebrow">{t('dashboard.prayer')}</p>
            </div>
            <p className="text-[0.7rem] leading-relaxed text-muted">
              {bi(
                'You do not need polished words. Bring what you are carrying, and return to it honestly.',
                'لا تحتاج كلمات منمّقة. قدّم ما تحمله، وعُد إليه بصدق.',
              )}
            </p>
          </section>
        </aside>
      </div>

      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editing ? t('common.edit') : t('prayer.newRequest')}
        description={t('prayer.subtitle')}
        size="md"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setEditorOpen(false)} className="btn-ghost">{t('common.cancel')}</button>
            <button onClick={saveRequest} disabled={!title.trim()} className="btn-primary">{t('common.save')}</button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="prayer-title">{t('common.title')}</label>
            <input id="prayer-title" className="input" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="label" htmlFor="prayer-detail">{t('prayer.detail')}</label>
            <textarea id="prayer-detail" className="input min-h-[7rem] resize-y leading-relaxed" value={detail} onChange={e => setDetail(e.target.value)} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="prayer-status">{t('common.status')}</label>
              <select id="prayer-status" className="input" value={status} onChange={e => setStatus(e.target.value as PrayerStatus)}>
                <option value="ongoing">{t('prayer.ongoing')}</option>
                <option value="waiting">{t('prayer.waiting')}</option>
                <option value="answered">{t('prayer.answered')}</option>
              </select>
            </div>
            <div>
              <label className="label" htmlFor="prayer-tags">{t('common.tags')}</label>
              <input id="prayer-tags" className="input" value={tagText} onChange={e => setTagText(e.target.value)} placeholder={PRAYER_CATEGORIES.slice(0, 3).join(', ')} />
            </div>
          </div>
          <p className="text-[0.68rem] text-muted">{t('settings.privacyNote')}</p>
        </div>
      </Modal>

      <Modal
        open={Boolean(answerTarget)}
        onClose={() => setAnswerTarget(null)}
        title={t('prayer.markAnswered')}
        description={answerTarget?.title}
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setAnswerTarget(null)} className="btn-ghost">{t('common.cancel')}</button>
            <button onClick={markAnswered} className="btn-primary">{t('prayer.markAnswered')}</button>
          </div>
        }
      >
        <label className="label" htmlFor="answer-note">{t('prayer.answerNote')}</label>
        <textarea
          id="answer-note"
          className="input min-h-[5rem] resize-y"
          value={answerNote}
          onChange={e => setAnswerNote(e.target.value)}
          placeholder={t('common.optional')}
        />
      </Modal>

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t('common.delete')}
        description={t('prayer.deleteConfirm')}
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setDeleteTarget(null)} className="btn-ghost">{t('common.cancel')}</button>
            <button
              onClick={() => {
                if (deleteTarget) {
                  remove('prayers', deleteTarget.id)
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
