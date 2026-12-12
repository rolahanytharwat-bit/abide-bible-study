import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  AlertTriangle,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  Info,
  Loader2,
  MessageSquarePlus,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Trash2,
  WifiOff,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { GUIDED_QUESTIONS } from '@/content/prompts'
import { PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn, nowISO, uid } from '@/lib/utils'
import type { AssistantThread, ChatMessage } from '@/lib/types'

type Health = 'loading' | 'configured' | 'unconfigured' | 'offline'

export function Assistant() {
  const { data, settings, t, save, remove } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)
  const [params] = useSearchParams()

  const [health, setHealth] = useState<Health>('loading')
  const [threadId, setThreadId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [openPrompt, setOpenPrompt] = useState<string | null>(null)
  const endRef = useRef<HTMLDivElement>(null)

  const threads = useMemo(
    () => [...data.assistantThreads].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [data.assistantThreads],
  )
  const currentThread = threads.find(thread => thread.id === threadId)

  useEffect(() => {
    let cancelled = false
    fetch('/api/health')
      .then(res => {
        if (!res.ok) throw new Error('offline')
        return res.json() as Promise<{ configured?: boolean }>
      })
      .then(body => {
        if (!cancelled) setHealth(body.configured ? 'configured' : 'unconfigured')
      })
      .catch(() => {
        if (!cancelled) setHealth('offline')
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const passage = params.get('passage')
    const question = params.get('question')
    if (passage) {
      setInput(
        question ??
          bi(
            `Help me study ${passage}. What should I observe in the text, and what historical context matters?`,
            `ساعدني في دراسة ${passage}. ماذا ينبغي أن ألاحظ في النص، وأي سياق تاريخي يهم؟`,
          ),
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' })
  }, [messages.length, sending])

  const chooseThread = (thread: AssistantThread) => {
    setThreadId(thread.id)
    setMessages(thread.messages)
    setError(null)
  }

  const newThread = () => {
    setThreadId(null)
    setMessages([])
    setInput('')
    setError(null)
  }

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || sending) return
    if (health !== 'configured') {
      setError(t('assistant.notConfigured'))
      return
    }
    const userMessage: ChatMessage = { id: uid('msg'), role: 'user', content: text, createdAt: nowISO() }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setInput('')
    setSending(true)
    setError(null)

    const thread: AssistantThread = currentThread
      ? { ...currentThread, messages: nextMessages, updatedAt: nowISO() }
      : {
          id: uid('thread'),
          title: text.slice(0, 60),
          messages: nextMessages,
          createdAt: nowISO(),
          updatedAt: nowISO(),
        }
    if (!currentThread) setThreadId(thread.id)
    save('assistantThreads', thread)

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lang,
          messages: nextMessages.map(message => ({ role: message.role, content: message.content })),
        }),
      })
      if (res.status === 503) {
        setHealth('unconfigured')
        setError(t('assistant.notConfigured'))
        return
      }
      if (res.status === 429) {
        setError(t('assistant.rateLimit'))
        return
      }
      if (!res.ok) throw new Error('request failed')
      const body = (await res.json()) as { reply?: string }
      if (!body.reply) throw new Error('empty reply')
      const assistantMessage: ChatMessage = {
        id: uid('msg'),
        role: 'assistant',
        content: body.reply,
        createdAt: nowISO(),
      }
      const complete = { ...thread, messages: [...nextMessages, assistantMessage], updatedAt: nowISO() }
      setMessages(complete.messages)
      save('assistantThreads', complete)
    } catch (err) {
      console.error(err)
      setError(t('assistant.error'))
    } finally {
      setSending(false)
    }
  }

  const setupText = (
    <div className="space-y-2 text-xs leading-relaxed">
      <p>
        {bi(
          'The assistant needs a server-side API key. Create a .env file in the project root (never in the browser):',
          'يحتاج المساعد إلى مفتاح API من جهة الخادم. أنشئ ملف .env في جذر المشروع (وليس في المتصفح):',
        )}
      </p>
      <pre className="overflow-x-auto rounded-lg bg-parchment/70 p-3 text-[0.65rem] leading-relaxed text-ink" dir="ltr">
{`AI_API_KEY=your-key
AI_MODEL=gpt-4o-mini
# Optional OpenAI-compatible endpoint
# AI_BASE_URL=https://api.openai.com/v1
PORT=8787`}
      </pre>
      <p>
        {bi(
          'Restart both the API and web server. The key is read only on the server; /api/health reports whether it is configured.',
          'أعد تشغيل الخادم والواجهة. يُقرأ المفتاح على الخادم فقط، ويُبلّغ /api/health عن حالته.',
        )}
      </p>
    </div>
  )

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.assistant')}
        title={t('assistant.title')}
        description={t('assistant.subtitle')}
        actions={
          <>
            <span
              className={cn(
                'chip',
                health === 'configured' && 'border-sage/40 bg-sage/15 text-forest',
                health === 'unconfigured' && 'border-gold/40 bg-gold-soft/40 text-ink',
              )}
            >
              {health === 'configured' ? <ShieldCheck size={12} /> : health === 'offline' ? <WifiOff size={12} /> : <Settings2 size={12} />}
              {health === 'loading'
                ? t('common.loading')
                : health === 'configured'
                  ? t('assistant.configured')
                  : health === 'offline'
                    ? bi('API server offline', 'خادم API غير متصل')
                    : t('assistant.notConfigured')}
            </span>
            <button onClick={newThread} className="btn-secondary btn-sm">
              <MessageSquarePlus size={13} /> {t('assistant.newChat')}
            </button>
          </>
        }
      />

      {health !== 'configured' && health !== 'loading' && (
        <div className="mb-5 rounded-2xl border border-gold/30 bg-gold-soft/25 p-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-soft/70 text-gold">
              <Info size={16} />
            </span>
            <div className="min-w-0">
              <p className="font-medium text-ink">
                {health === 'offline' ? bi('The API server is not running', 'خادم API لا يعمل') : t('assistant.notConfigured')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{t('assistant.notConfiguredDesc')}</p>
              <details className="mt-3">
                <summary className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-forest hover:underline">
                  {t('assistant.setup')} <ChevronDown size={12} />
                </summary>
                <div className="mt-2">{setupText}</div>
              </details>
              <p className="mt-2 text-[0.68rem] text-muted">
                {bi('Run', 'شغّل')} <code className="rounded bg-parchment px-1">npm run dev</code> {bi('to start both servers.', 'لتشغيل الخادمين.')}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_20rem]">
        <section className="card flex min-h-[34rem] flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-line/70 px-4 py-3">
            <p className="truncate text-xs font-medium text-ink">
              {currentThread?.title || t('assistant.newChat')}
            </p>
            {messages.length > 0 && (
              <button
                onClick={() => {
                  if (currentThread && confirm(bi('Delete this conversation?', 'حذف هذه المحادثة؟'))) {
                    remove('assistantThreads', currentThread.id)
                    newThread()
                    toast(t('common.delete'))
                  }
                }}
                className="icon-btn h-7 w-7 hover:text-danger"
                aria-label={t('common.delete')}
                disabled={!currentThread}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-parchment text-forest">
                  <Sparkles size={20} />
                </span>
                <h2 className="mt-4 font-display text-xl text-ink">{t('assistant.guided')}</h2>
                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">{t('assistant.guidedDesc')}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                  {GUIDED_QUESTIONS.map(stage => (
                    <button
                      key={stage.id}
                      onClick={() => setOpenPrompt(prev => (prev === stage.id ? null : stage.id))}
                      className={cn('chip', openPrompt === stage.id && 'chip-active')}
                    >
                      {lang === 'ar' ? stage.stageAr : stage.stage}
                    </button>
                  ))}
                </div>
                {openPrompt && (
                  <div className="mt-4 w-full max-w-md rounded-xl border border-line bg-parchment/30 p-4 text-start">
                    {(() => {
                      const stage = GUIDED_QUESTIONS.find(item => item.id === openPrompt)
                      if (!stage) return null
                      return (
                        <>
                          <p className="mb-2 text-xs font-semibold text-ink">{stage.title}</p>
                          <ul className="space-y-1.5">
                            {stage.questions.map(question => (
                              <li key={question}>
                                <button
                                  onClick={() => setInput(question)}
                                  className="text-start text-xs leading-relaxed text-muted hover:text-ink hover:underline"
                                >
                                  {question}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </>
                      )
                    })()}
                  </div>
                )}
              </div>
            ) : (
              messages.map(message => (
                <div
                  key={message.id}
                  className={cn('flex gap-3', message.role === 'user' ? 'justify-end' : 'justify-start')}
                >
                  {message.role === 'assistant' && (
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage/15 text-forest">
                      <Sparkles size={13} />
                    </span>
                  )}
                  <div
                    className={cn(
                      'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                      message.role === 'user'
                        ? 'bg-forest text-ivory'
                        : 'border border-line/80 bg-parchment/30 text-ink',
                    )}
                  >
                    {message.role === 'assistant' ? (
                      <div className="prose-abide text-[0.88rem] leading-[1.75] [&>*:last-child]:mb-0">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap" dir="auto">{message.content}</p>
                    )}
                  </div>
                </div>
              ))
            )}
            {sending && (
              <div className="flex items-center gap-2 text-xs text-muted">
                <Loader2 size={13} className="animate-spin" /> {t('assistant.thinking')}
              </div>
            )}
            <div ref={endRef} />
          </div>

          {error && (
            <div className="flex items-start gap-2 border-t border-danger/20 bg-danger/5 px-4 py-2.5 text-xs text-danger">
              <AlertTriangle size={13} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="border-t border-line/70 p-3 sm:p-4">
            <div className="flex items-end gap-2">
              <textarea
                className="input max-h-32 min-h-[2.75rem] flex-1 resize-y py-2.5"
                rows={1}
                placeholder={t('assistant.placeholder')}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    void sendMessage()
                  }
                }}
                disabled={sending}
                aria-label={t('assistant.placeholder')}
              />
              <button
                onClick={() => void sendMessage()}
                disabled={!input.trim() || sending || health !== 'configured'}
                className="btn-primary h-11 w-11 shrink-0 p-0"
                aria-label={t('assistant.send')}
                title={health !== 'configured' ? t('assistant.notConfigured') : t('assistant.send')}
              >
                {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </div>
            <p className="mt-2 text-[0.62rem] leading-relaxed text-muted">{t('assistant.disclaimer')}</p>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="card p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="eyebrow">{t('assistant.threads')}</p>
              <ChevronDown size={14} className="text-muted" />
            </div>
            {threads.length ? (
              <div className="max-h-64 space-y-1 overflow-y-auto pe-1">
                {threads.map(thread => (
                  <button
                    key={thread.id}
                    onClick={() => chooseThread(thread)}
                    className={cn(
                      'flex w-full items-start gap-2 rounded-lg px-2 py-2 text-start text-xs transition-colors',
                      thread.id === threadId ? 'bg-parchment/70 text-ink' : 'text-muted hover:bg-parchment/40 hover:text-ink',
                    )}
                  >
                    <BookOpen size={12} className="mt-0.5 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{thread.title}</span>
                    {thread.id === threadId && <Check size={11} className="mt-0.5 shrink-0" />}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted">{t('common.empty')}</p>
            )}
          </section>

          <section className="card p-4">
            <p className="eyebrow mb-2">{t('assistant.guided')}</p>
            <div className="space-y-1.5">
              {GUIDED_QUESTIONS.map(stage => (
                <details key={stage.id} className="group">
                  <summary className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-xs text-muted hover:bg-parchment/40 hover:text-ink">
                    {lang === 'ar' ? stage.stageAr : stage.stage}
                    <ChevronDown size={12} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="mt-1 space-y-1 px-2 pb-2">
                    {stage.questions.map(question => (
                      <li key={question}>
                        <button
                          onClick={() => setInput(question)}
                          className="text-start text-[0.7rem] leading-relaxed text-muted hover:text-ink hover:underline"
                        >
                          {question}
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </section>

          <section className="card p-4">
            <p className="mb-2 flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-gold">
              <ShieldCheck size={12} /> {t('assistant.configured')}
            </p>
            <p className="text-[0.68rem] leading-relaxed text-muted">
              {bi(
                'The server applies a strict study prompt: Scripture first, no invented facts, no false lexical claims, and clear distinction between text, interpretation, and debated theological conclusions.',
                'يطبّق الخادم توجيهًا دراسيًا صارمًا: الكتاب أولًا، ولا حقائق مُختلقة، ولا ادعاءات معجمية زائفة، وتمييز واضح بين النص والتفسير والاستنتاجات اللاهوتية المتنازع عليها.',
              )}
            </p>
          </section>
        </aside>
      </div>
    </div>
  )
}
