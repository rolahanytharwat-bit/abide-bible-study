import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  Columns2,
  Copy,
  Highlighter,
  Loader2,
  Minus,
  NotebookPen,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { getChapter, getLastRead, setLastRead, useBible, verseReference } from '@/lib/bible'
import { BOOKS, bookById } from '@/data/books'
import { BOOKS as ALL_BOOKS } from '@/data/books'
import { HIGHLIGHT_COLORS } from '@/content/prompts'
import { Modal } from '@/components/ui/Modal'
import { EmptyState } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { bookChapterKey, cn, makeReference, todayISO, uid } from '@/lib/utils'
import type { HighlightColor, Note } from '@/lib/types'

export function Reader() {
  const { data, settings, updateSettings, t, save, remove, logReading, activePlan, togglePlanChapter } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const last = getLastRead()

  const bookId = params.get('book') || last.bookId
  const chapter = Number(params.get('chapter') || last.chapter)
  const translation = (params.get('translation') as 'web' | 'svd') || settings.translation
  const targetVerse = Number(params.get('verse') || 0)
  const meta = bookById(bookId) ?? BOOKS.find(b => b.id === 'Luke')!

  const { data: bible, loading, error } = useBible(translation)
  const [parallel, setParallel] = useState(false)
  const otherId = translation === 'web' ? 'svd' : 'web'
  const { data: otherBible } = useBible(parallel ? otherId : (translation as 'web')) // keeps hook order stable

  const [selection, setSelection] = useState<{ start: number; end: number } | null>(null)
  const [browseOpen, setBrowseOpen] = useState(false)
  const [noteOpen, setNoteOpen] = useState(false)
  const [noteBody, setNoteBody] = useState('')
  const [noteTags, setNoteTags] = useState('')
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [highlightOpen, setHighlightOpen] = useState(false)
  const [pendingMark, setPendingMark] = useState(false)
  const scrollTarget = useRef<number | null>(null)

  const verses = bible ? getChapter(bible, bookId, chapter) : []
  const otherVerses = otherBible ? getChapter(otherBible, bookId, chapter) : []
  const chapterHighlights = data.highlights.filter(h => h.bookId === bookId && h.chapter === chapter)
  const chapterNotes = data.notes.filter(n => n.bookId === bookId && n.chapter === chapter)
  const bookmarkSet = new Set(
    data.bookmarks.filter(b => b.bookId === bookId && b.chapter === chapter).map(b => b.verse),
  )
  const noteVerses = new Set(chapterNotes.map(n => n.verseStart ?? 0))

  const planWithChapter = useMemo(
    () =>
      data.plans.find(
        p => p.status === 'active' && p.items.some(i => i.bookId === bookId && i.chapters.includes(chapter)),
      ),
    [data.plans, bookId, chapter],
  )
  const planDone = planWithChapter?.completedChapters.includes(bookChapterKey(bookId, chapter)) ?? false
  const readToday = data.readingLog.some(r => r.date === todayISO() && r.bookId === bookId && r.chapter === chapter)

  useEffect(() => {
    setLastRead(bookId, chapter)
    setSelection(null)
  }, [bookId, chapter])

  useEffect(() => {
    if (!targetVerse) return
    const el = document.getElementById(`verse-${targetVerse}`)
    if (el) {
      el.scrollIntoView({ block: 'center', behavior: 'smooth' })
      setSelection({ start: targetVerse, end: targetVerse })
    }
  }, [targetVerse, verses.length])

  useEffect(() => {
    if (params.get('mark') !== '1' || pendingMark) return
    setPendingMark(true)
    markRead()
    const next = new URLSearchParams(params)
    next.delete('mark')
    setParams(next, { replace: true })
    setPendingMark(false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  const go = (nextBook: string, nextChapter: number) => {
    const p = new URLSearchParams(params)
    p.set('book', nextBook)
    p.set('chapter', String(nextChapter))
    p.delete('verse')
    setParams(p, { replace: true })
  }

  const nextChapter = () => {
    if (chapter < meta.chapters) go(bookId, chapter + 1)
    else {
      const idx = ALL_BOOKS.findIndex(b => b.id === bookId)
      const nextBook = ALL_BOOKS[idx + 1]
      if (nextBook) go(nextBook.id, 1)
    }
  }
  const prevChapter = () => {
    if (chapter > 1) go(bookId, chapter - 1)
    else {
      const idx = ALL_BOOKS.findIndex(b => b.id === bookId)
      const prevBook = ALL_BOOKS[idx - 1]
      if (prevBook) go(prevBook.id, prevBook.chapters)
    }
  }

  const selectVerse = (n: number, shift: boolean) => {
    if (shift && selection) {
      setSelection({ start: Math.min(selection.start, n), end: Math.max(selection.end, n) })
    } else if (selection && selection.start === selection.end && selection.start === n) {
      setSelection(null)
    } else {
      setSelection({ start: n, end: n })
    }
  }

  const selectionLabel = selection
    ? makeReference(meta.name, chapter, selection.start, selection.end)
    : ''

  const upsertBookmark = () => {
    if (!selection) return
    const verse = selection.start
    const existing = data.bookmarks.find(b => b.bookId === bookId && b.chapter === chapter && b.verse === verse)
    if (existing) {
      remove('bookmarks', existing.id)
      toast(settings.lang === 'ar' ? 'أُزيلت العلامة' : 'Bookmark removed')
    } else {
      save('bookmarks', {
        id: uid('bm'),
        bookId,
        chapter,
        verse,
        reference: makeReference(meta.name, chapter, verse),
        translation,
        createdAt: new Date().toISOString(),
      })
      toast(t('reader.bookmark'))
    }
  }

  const highlight = (color: HighlightColor) => {
    if (!selection) return
    const exact = chapterHighlights.find(
      h => h.verseStart === selection.start && h.verseEnd === selection.end,
    )
    if (exact) {
      if (exact.color === color) {
        remove('highlights', exact.id)
        toast(settings.lang === 'ar' ? 'أُزيل التظليل' : 'Highlight removed')
      } else {
        save('highlights', { ...exact, color, updatedAt: new Date().toISOString() })
      }
    } else {
      save('highlights', {
        id: uid('hl'),
        bookId,
        chapter,
        verseStart: selection.start,
        verseEnd: selection.end,
        reference: makeReference(meta.name, chapter, selection.start, selection.end),
        translation,
        color,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
      toast(settings.lang === 'ar' ? 'تم التظليل' : 'Passage highlighted')
    }
    setHighlightOpen(false)
  }

  const copySelection = async () => {
    if (!selection) return
    const text = verses
      .slice(selection.start - 1, selection.end)
      .map((v, i) => `[${selection.start + i}] ${v}`)
      .join(' ')
    try {
      await navigator.clipboard.writeText(`${selectionLabel} (${translation.toUpperCase()})\n\n${text}`)
      toast(t('common.copied'))
    } catch {
      toast(settings.lang === 'ar' ? 'تعذّر النسخ' : 'Could not copy', 'error')
    }
  }

  const openNote = (note?: Note) => {
    if (note) {
      setEditingNote(note)
      setNoteBody(note.body)
      setNoteTags(note.tags.join(', '))
    } else {
      setEditingNote(null)
      setNoteBody('')
      setNoteTags('')
    }
    setNoteOpen(true)
  }

  const saveNote = () => {
    if (!noteBody.trim()) return
    const verseStart = selection?.start ?? editingNote?.verseStart
    const verseEnd = selection?.end ?? editingNote?.verseEnd
    if (!verseStart) {
      toast(settings.lang === 'ar' ? 'اختر آية أولًا' : 'Select a verse first', 'error')
      return
    }
    const now = new Date().toISOString()
    const note: Note = editingNote
      ? { ...editingNote, body: noteBody.trim(), tags: noteTags.split(',').map(s => s.trim()).filter(Boolean), updatedAt: now }
      : {
          id: uid('note'),
          bookId,
          chapter,
          verseStart,
          verseEnd,
          reference: makeReference(meta.name, chapter, verseStart, verseEnd),
          translation,
          body: noteBody.trim(),
          tags: noteTags.split(',').map(s => s.trim()).filter(Boolean),
          createdAt: now,
          updatedAt: now,
        }
    save('notes', note)
    setNoteOpen(false)
    setEditingNote(null)
    toast(settings.lang === 'ar' ? 'حُفظت الملاحظة' : 'Note saved')
  }

  const markRead = () => {
    logReading(bookId, chapter, 'reader')
    if (planWithChapter && !planDone) {
      togglePlanChapter(planWithChapter.id, bookId, chapter, true)
      toast(
        settings.lang === 'ar'
          ? 'تم تسجيل القراءة وإكمال الأصحاح في خطتك'
          : 'Reading recorded and chapter completed in your plan',
      )
    } else {
      toast(settings.lang === 'ar' ? 'تم تسجيل القراءة' : 'Reading recorded')
    }
  }

  const fontClass = settings.bibleFontSize === 'lg' ? 'text-[1.24rem]' : settings.bibleFontSize === 'sm' ? 'text-[0.98rem]' : 'text-[1.1rem]'
  const isRtlText = (bible?.language ?? 'en') === 'ar'

  return (
    <div className="animate-fade-up" dir={settings.lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-1.5">{t('reader.title')}</p>
          <div className="flex flex-wrap items-baseline gap-2">
            <button onClick={() => setBrowseOpen(true)} className="group flex items-center gap-1.5 font-display text-[2rem] leading-tight text-ink sm:text-[2.4rem]">
              {settings.lang === 'ar' ? meta.nameAr : meta.name}
              <ChevronDown size={18} className="text-muted transition-transform group-hover:translate-y-0.5" />
            </button>
            <span className="font-display text-[2rem] leading-tight text-forest sm:text-[2.4rem]">{chapter}</span>
          </div>
          <p className="mt-1 text-[0.68rem] text-muted">
            {translation === 'web' ? t('reader.publicDomain') : t('reader.publicDomainAr')}
            {planDone && <span className="ms-2 inline-flex items-center gap-1 text-sage"><Check size={11} /> {t('common.completed')}</span>}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-full border border-line bg-surface">
            <button
              onClick={() => setBrowseOpen(true)}
              className="flex items-center gap-1.5 rounded-s-full px-3 py-1.5 text-xs text-muted hover:text-ink"
            >
              <BookOpen size={13} /> {t('reader.chooseChapter')}
            </button>
            <span className="h-4 w-px bg-line" />
            <button
              onClick={() => {
                const next = translation === 'web' ? 'svd' : 'web'
                const p = new URLSearchParams(params)
                p.set('translation', next)
                setParams(p, { replace: true })
                updateSettings({ translation: next })
              }}
              className="px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-wide text-forest"
              aria-label={t('reader.translation')}
            >
              {translation === 'web' ? 'WEB' : 'SVD'}
            </button>
          </div>
          <button
            onClick={() => setParallel(v => !v)}
            className={cn('icon-btn', parallel && 'bg-parchment text-forest')}
            aria-label={t('reader.parallel')}
            title={t('reader.parallel')}
          >
            <Columns2 size={16} />
          </button>
          <div className="flex items-center rounded-full border border-line bg-surface">
            <button
              onClick={() => updateSettings({ bibleFontSize: settings.bibleFontSize === 'sm' ? 'sm' : 'md' })}
              className="px-2 py-1.5 text-muted hover:text-ink"
              aria-label="Smaller text"
            >
              <Minus size={12} />
            </button>
            <button
              onClick={() => updateSettings({ bibleFontSize: settings.bibleFontSize === 'lg' ? 'lg' : 'md' })}
              className="px-2 py-1.5 text-muted hover:text-ink"
              aria-label="Larger text"
            >
              <Plus size={12} />
            </button>
          </div>
          <button onClick={() => setNoteOpen(true)} className="icon-btn" title={t('reader.addNote')} aria-label={t('reader.addNote')}>
            <NotebookPen size={16} />
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_18rem]">
        <div className="card overflow-hidden">
          {loading && (
            <div className="flex flex-col items-center justify-center gap-3 py-24 text-muted">
              <Loader2 size={20} className="animate-spin" />
              <p className="text-sm">{t('common.loading')}</p>
            </div>
          )}
          {error && (
            <div className="px-6 py-16 text-center">
              <p className="font-display text-xl text-ink">{settings.lang === 'ar' ? 'تعذّر تحميل النص' : 'Could not load the text'}</p>
              <p className="mt-2 text-sm text-muted">{error}</p>
              <button onClick={() => window.location.reload()} className="btn-secondary mt-4">{t('error.retry')}</button>
            </div>
          )}
          {!loading && !error && verses.length > 0 && (
            <>
              <div className="border-b border-line/60 px-5 py-3 text-[0.65rem] text-muted sm:px-7">
                {selection ? (
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-ink">{selectionLabel}</span>
                    <button onClick={() => setSelection(null)} className="inline-flex items-center gap-1 rounded-full bg-parchment px-2 py-0.5">
                      <X size={10} /> {t('common.dismiss')}
                    </button>
                    <span className="ms-auto hidden sm:inline">{t('reader.selectVerse')}</span>
                  </span>
                ) : (
                  <span>{t('reader.selectVerse')}</span>
                )}
              </div>
              <article className="px-5 py-6 sm:px-9 sm:py-8">
                <div className={cn('space-y-2.5', parallel ? 'space-y-0' : '')}>
                  {verses.map((text, i) => {
                    const n = i + 1
                    const inSelection = selection ? n >= selection.start && n <= selection.end : false
                    const hl = chapterHighlights.find(h => n >= h.verseStart && n <= h.verseEnd)
                    const colorHex = hl ? HIGHLIGHT_COLORS.find(c => c.id === hl.color)?.hex : undefined
                    const isTarget = targetVerse === n
                    if (parallel) {
                      return (
                        <div
                          key={n}
                          className={cn(
                            'grid gap-x-5 gap-y-0.5 border-b border-line/40 py-3 last:border-0 sm:grid-cols-2',
                            inSelection && 'rounded-lg bg-gold-soft/40 px-2',
                          )}
                        >
                          <p
                            id={`verse-${n}`}
                            onClick={() => selectVerse(n, false)}
                            className={cn('scripture cursor-pointer', fontClass, isTarget && 'rounded bg-gold-soft/60 px-1')}
                            style={colorHex ? { backgroundColor: `${colorHex}55` } : undefined}
                          >
                            <span className="verse-num">{n}</span>
                            {text}
                          </p>
                          <p
                            className="arabic-scripture cursor-pointer text-ink/80"
                            dir="rtl"
                            lang="ar"
                            onClick={() => selectVerse(n, false)}
                            style={colorHex ? { backgroundColor: `${colorHex}55` } : undefined}
                          >
                            <span className="verse-num">{n}</span>
                            {otherVerses[i] ?? ''}
                          </p>
                        </div>
                      )
                    }
                    return (
                      <p
                        key={n}
                        id={`verse-${n}`}
                        onClick={e => selectVerse(n, e.shiftKey)}
                        className={cn(
                          'scripture cursor-pointer rounded-md px-1 py-0.5 transition-colors',
                          fontClass,
                          isRtlText && 'arabic-scripture',
                          inSelection && 'bg-gold-soft/50',
                          !inSelection && 'hover:bg-parchment/50',
                          isTarget && 'bg-gold-soft/70',
                        )}
                        dir={isRtlText ? 'rtl' : 'ltr'}
                        lang={isRtlText ? 'ar' : 'en'}
                        style={colorHex ? { backgroundColor: `${colorHex}66` } : undefined}
                      >
                        <span className="verse-num">{n}</span>
                        {text}
                        {bookmarkSet.has(n) && <Bookmark size={11} className="ms-1 inline text-gold" fill="currentColor" />}
                        {noteVerses.has(n) && <span className="ms-1 inline-block h-1.5 w-1.5 rounded-full bg-sage align-middle" title={t('common.notes')} />}
                      </p>
                    )
                  })}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-line/70 pt-5">
                  <button onClick={prevChapter} className="btn-ghost text-xs"><ArrowLeft size={14} /> {t('reader.prevChapter')}</button>
                  <span className="text-[0.62rem] uppercase tracking-[0.16em] text-muted">{t('reader.endChapter')}</span>
                  <button onClick={nextChapter} className="btn-ghost text-xs">{t('reader.nextChapter')} <ArrowRight size={14} /></button>
                </div>
              </article>
            </>
          )}
        </div>

        <aside className="space-y-4">
          <div className="card p-4">
            <p className="eyebrow mb-3">{t('study.method')}</p>
            <div className="space-y-2.5 text-sm text-muted">
              {[
                ['01', t('study.observation'), t('study.observationQ')],
                ['02', t('study.interpretation'), t('study.interpretationQ')],
                ['03', t('study.applicationTab'), t('study.applicationQ')],
              ].map(([n, label, q]) => (
                <div key={n} className="flex gap-3">
                  <span className="font-display text-sm text-gold">{n}</span>
                  <div>
                    <p className="text-xs font-medium text-ink">{label}</p>
                    <p className="text-[0.7rem] leading-relaxed">{q}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to={`/study/new?book=${bookId}&chapter=${chapter}${selection ? `&verse=${selection.start}` : ''}`} className="btn-secondary mt-4 w-full text-xs">
              <Search size={13} /> {t('reader.openStudy')}
            </Link>
          </div>

          <div className="card p-4">
            <p className="eyebrow mb-3">{t('common.actions')}</p>
            <button onClick={markRead} disabled={readToday && !planWithChapter} className="btn-primary w-full text-xs">
              <Check size={14} /> {planDone ? t('common.completed') : t('plans.markChapter')}
            </button>
            <p className="mt-2 text-center text-[0.62rem] text-muted">{t('reader.downloadOffline')}</p>
          </div>

          {chapterNotes.length > 0 && (
            <div className="card p-4">
              <p className="eyebrow mb-3">{t('common.notes')} · {chapterNotes.length}</p>
              <div className="space-y-2">
                {chapterNotes.map(note => (
                  <button key={note.id} onClick={() => openNote(note)} className="w-full rounded-xl border border-line/70 bg-parchment/30 px-3 py-2 text-start hover:border-sage/40">
                    <p className="text-[0.68rem] font-medium text-gold">{note.reference}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink/80" dir="auto">{note.body}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {planWithChapter && (
            <div className="rounded-2xl border border-sage/25 bg-sage/10 p-4 text-xs leading-relaxed text-ink/80">
              <p className="font-medium">{planWithChapter.title}</p>
              <p className="mt-1 text-[0.7rem] text-muted">
                {settings.lang === 'ar'
                  ? 'القراءة في خطتك تُسجَّل فقط عند الضغط على «ضع علامة مقروء».'
                  : 'Plan progress is recorded only when you choose “Mark chapter read”.'}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Selection action bar */}
      {selection && (
        <div className="fixed inset-x-0 bottom-[4.6rem] z-40 px-3 lg:bottom-6">
          <div className="mx-auto flex max-w-xl items-center gap-1 rounded-2xl border border-line bg-surface/95 px-2 py-2 shadow-lift backdrop-blur-lg animate-fade-up">
            <span className="ms-1 me-1 hidden text-[0.62rem] font-medium text-muted sm:block">{selectionLabel}</span>
            <button onClick={() => setHighlightOpen(true)} className="icon-btn" aria-label={t('reader.highlight')}><Highlighter size={16} /></button>
            <button onClick={upsertBookmark} className={cn('icon-btn', bookmarkSet.has(selection.start) && 'text-gold')} aria-label={t('reader.bookmark')}><Bookmark size={16} fill={bookmarkSet.has(selection.start) ? 'currentColor' : 'none'} /></button>
            <button onClick={() => openNote()} className="icon-btn" aria-label={t('reader.addNote')}><NotebookPen size={16} /></button>
            <button onClick={copySelection} className="icon-btn" aria-label={t('reader.copyVerse')}><Copy size={16} /></button>
            <button
              onClick={() => navigate(`/study/new?book=${bookId}&chapter=${chapter}&verse=${selection.start}&verseEnd=${selection.end}`)}
              className="btn-primary ms-auto btn-sm"
            >
              {t('reader.openStudy')}
            </button>
          </div>
        </div>
      )}

      <Modal open={highlightOpen} onClose={() => setHighlightOpen(false)} title={t('reader.highlightColor')} size="sm">
        <div className="grid grid-cols-2 gap-2">
          {HIGHLIGHT_COLORS.map(c => (
            <button key={c.id} onClick={() => highlight(c.id)} className="flex items-center gap-2.5 rounded-xl border border-line px-3 py-3 text-sm hover:border-sage/50">
              <span className="h-5 w-5 rounded-full" style={{ backgroundColor: c.hex }} />
              {settings.lang === 'ar' ? c.ar : c.en}
            </button>
          ))}
        </div>
      </Modal>

      <Modal
        open={noteOpen}
        onClose={() => { setNoteOpen(false); setEditingNote(null) }}
        title={t('reader.noteFor', { ref: makeReference(meta.name, chapter, selection?.start, selection?.end) })}
        description={t('journal.privateNote')}
      >
        <label className="label" htmlFor="note-body">{t('common.notes')}</label>
        <textarea
          id="note-body"
          value={noteBody}
          onChange={e => setNoteBody(e.target.value)}
          rows={7}
          className="input resize-y"
          placeholder={settings.lang === 'ar' ? 'اكتب ملاحظتك…' : 'Write your note…'}
          dir="auto"
        />
        <div className="mt-3">
          <label className="label" htmlFor="note-tags">{t('common.tags')} <span className="normal-case tracking-normal">({t('common.optional')})</span></label>
          <input id="note-tags" value={noteTags} onChange={e => setNoteTags(e.target.value)} className="input" placeholder="grace, promise, prayer" />
        </div>
        <div className="mt-4 flex items-center justify-between">
          {editingNote ? (
            <button
              onClick={() => { remove('notes', editingNote.id); setNoteOpen(false); setEditingNote(null); toast(settings.lang === 'ar' ? 'حُذفت الملاحظة' : 'Note deleted') }}
              className="btn-ghost text-xs text-danger"
            >
              <Trash2 size={13} /> {t('common.delete')}
            </button>
          ) : <span />}
          <div className="flex gap-2">
            <button onClick={() => { setNoteOpen(false); setEditingNote(null) }} className="btn-ghost text-xs">{t('common.cancel')}</button>
            <button onClick={saveNote} disabled={!noteBody.trim()} className="btn-primary text-xs">{t('reader.saveNote')}</button>
          </div>
        </div>
      </Modal>

      <BookPicker
        open={browseOpen}
        onClose={() => setBrowseOpen(false)}
        currentBook={bookId}
        currentChapter={chapter}
        onSelect={(b, c) => { setBrowseOpen(false); go(b, c) }}
      />
    </div>
  )
}

function BookPicker({
  open,
  onClose,
  currentBook,
  currentChapter,
  onSelect,
}: {
  open: boolean
  onClose: () => void
  currentBook: string
  currentChapter: number
  onSelect: (book: string, chapter: number) => void
}) {
  const { settings, t } = useApp()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(currentBook)
  const meta = bookById(selected)
  const filtered = BOOKS.filter(b => {
    const q = query.toLowerCase()
    return b.name.toLowerCase().includes(q) || b.nameAr.includes(query)
  })
  const ot = filtered.filter(b => b.testament === 'OT')
  const nt = filtered.filter(b => b.testament === 'NT')

  useEffect(() => {
    if (open) setSelected(currentBook)
  }, [open, currentBook])

  return (
    <Modal open={open} onClose={onClose} title={t('reader.chooseChapter')} description={meta ? (settings.lang === 'ar' ? meta.nameAr : meta.name) : ''} size="lg">
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder={settings.lang === 'ar' ? 'ابحث عن سفر…' : 'Find a book…'}
        className="input mb-4"
      />
      <div className="grid gap-4 sm:grid-cols-[14rem_1fr]">
        <div className="max-h-80 overflow-y-auto rounded-xl border border-line/70 p-2">
          {[{ label: settings.lang === 'ar' ? 'العهد القديم' : 'Old Testament', books: ot }, { label: settings.lang === 'ar' ? 'العهد الجديد' : 'New Testament', books: nt }].map(group => (
            group.books.length > 0 && (
              <div key={group.label} className="mb-2">
                <p className="px-2 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted">{group.label}</p>
                {group.books.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setSelected(b.id)}
                    className={cn('flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-start text-sm', selected === b.id ? 'bg-parchment font-medium text-forest' : 'text-ink/80 hover:bg-parchment/60')}
                  >
                    <span>{settings.lang === 'ar' ? b.nameAr : b.name}</span>
                    <span className="text-[0.6rem] text-muted">{b.chapters}</span>
                  </button>
                ))}
              </div>
            )
          ))}
          {filtered.length === 0 && <p className="p-3 text-sm text-muted">{t('search.noResults')}</p>}
        </div>
        <div>
          {meta && (
            <>
              <p className="mb-2 text-xs text-muted">
                {settings.lang === 'ar' ? meta.nameAr : meta.name} · {meta.chapters} {t('common.chapters')}
              </p>
              <div className="grid max-h-80 grid-cols-5 gap-1.5 overflow-y-auto pe-1 sm:grid-cols-6">
                {Array.from({ length: meta.chapters }, (_, i) => i + 1).map(c => (
                  <button
                    key={c}
                    onClick={() => onSelect(meta.id, c)}
                    className={cn(
                      'flex h-9 items-center justify-center rounded-lg border text-xs transition-colors',
                      meta.id === currentBook && c === currentChapter
                        ? 'border-forest bg-forest text-ivory'
                        : 'border-line bg-surface text-ink hover:border-sage/60 hover:bg-parchment/50',
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
