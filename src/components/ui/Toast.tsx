import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { Check, Info, X } from 'lucide-react'
import { cn, uid } from '@/lib/utils'

type Tone = 'success' | 'info' | 'error'
interface ToastItem {
  id: string
  message: string
  tone: Tone
}

interface ToastContextValue {
  toast: (message: string, tone?: Tone) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])

  const dismiss = useCallback((id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }, [])

  const toast = useCallback(
    (message: string, tone: Tone = 'success') => {
      const id = uid('toast')
      setItems(prev => [...prev.slice(-2), { id, message, tone }])
      window.setTimeout(() => dismiss(id), 3800)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex flex-col items-center gap-2 px-4 sm:bottom-8"
      >
        {items.map(item => (
          <div
            key={item.id}
            className={cn(
              'pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lift backdrop-blur-lg animate-fade-up',
              item.tone === 'error'
                ? 'border-danger/30 bg-surface text-ink'
                : 'border-line bg-surface/95 text-ink',
            )}
            role="status"
          >
            <span
              className={cn(
                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                item.tone === 'error' ? 'bg-danger/10 text-danger' : 'bg-sage/15 text-forest',
              )}
            >
              {item.tone === 'error' ? <Info size={13} /> : <Check size={13} />}
            </span>
            <p className="flex-1 leading-relaxed">{item.message}</p>
            <button
              onClick={() => dismiss(item.id)}
              className="rounded-full p-1 text-muted hover:bg-parchment hover:text-ink"
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
