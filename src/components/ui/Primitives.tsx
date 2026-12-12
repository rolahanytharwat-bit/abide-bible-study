import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-2xl border border-dashed border-line px-6 py-12 text-center', className)}>
      {icon && <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-parchment text-forest">{icon}</div>}
      <h3 className="font-display text-lg font-medium text-ink">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  actions?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h1 className="font-display text-[1.9rem] font-medium leading-tight tracking-tight text-ink sm:text-[2.35rem]">{title}</h1>
        {description && <p className="mt-2 text-pretty text-sm leading-relaxed text-muted sm:text-[0.95rem]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function SectionHeading({
  title,
  action,
  eyebrow,
  className,
}: {
  title: string
  action?: ReactNode
  eyebrow?: string
  className?: string
}) {
  return (
    <div className={cn('mb-4 flex items-end justify-between gap-3', className)}>
      <div>
        {eyebrow && <p className="eyebrow mb-1.5">{eyebrow}</p>}
        <h2 className="font-display text-xl font-medium tracking-tight text-ink">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function ProgressLine({
  value,
  label,
  className,
}: {
  value: number
  label?: string
  className?: string
}) {
  const safe = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div className={className}>
      {label && (
        <div className="mb-1.5 flex items-center justify-between text-[0.7rem] font-medium text-muted">
          <span>{label}</span>
          <span>{safe}%</span>
        </div>
      )}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-parchment">
        <div className="h-full rounded-full bg-sage transition-all duration-700 ease-gentle" style={{ width: `${safe}%` }} />
      </div>
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-lg bg-parchment/80', className)} />
}

export function Callout({
  children,
  tone = 'sage',
  className,
}: {
  children: ReactNode
  tone?: 'sage' | 'gold' | 'plain'
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-xl border px-4 py-3 text-sm leading-relaxed',
        tone === 'sage' && 'border-sage/25 bg-sage/10 text-ink/85',
        tone === 'gold' && 'border-gold/30 bg-gold-soft/40 text-ink/85',
        tone === 'plain' && 'border-line bg-parchment/50 text-ink/85',
        className,
      )}
    >
      {children}
    </div>
  )
}
