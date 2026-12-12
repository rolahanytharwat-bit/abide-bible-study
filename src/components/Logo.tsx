import { cn } from '@/lib/utils'

export function VineMark({ className, size = 40 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <path
        d="M32 54V20"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M32 38c0-6.5-5.2-9.6-11.2-10.6M32 38c0-6.5 5.2-9.6 11.2-10.6M32 28.5c-.8-5.2-4.5-7.8-9-9.4M32 28.5c.8-5.2 4.5-7.8 9-9.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M21.2 25.9c2.8-4.4 6.1-5.7 9.5-4.6-.6 4.6-3.8 7.4-9.5 4.6Zm21.6 0c-2.8-4.4-6.1-5.7-9.5-4.6.6 4.6 3.8 7.4 9.5 4.6Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M23 17.1c2.1-3.2 4.6-4.2 7.2-3.4-.4 3.4-2.9 5.4-7.2 3.4ZM41 17.1c-2.1-3.2-4.6-4.2-7.2-3.4.4 3.4 2.9 5.4 7.2 3.4Z"
        fill="currentColor"
        opacity="0.65"
      />
      <path d="M32 54c0-3.6 2-5.8 5.3-6.3-.4 3.5-2.3 5.6-5.3 6.3Z" fill="currentColor" opacity="0.8" />
      <path d="M32 54c0-3.6-2-5.8-5.3-6.3.4 3.5 2.3 5.6 5.3 6.3Z" fill="currentColor" opacity="0.55" />
      <circle cx="32" cy="9.2" r="1.7" fill="currentColor" />
      <path d="M19.5 54h25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}

export function Logo({
  compact = false,
  className,
  onClick,
  tagline = false,
}: {
  compact?: boolean
  className?: string
  onClick?: () => void
  tagline?: boolean
}) {
  const content = (
    <span className={cn('flex items-center gap-2.5', className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-forest/[0.04] text-forest">
        <VineMark size={27} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.32rem] font-semibold tracking-[0.22em] text-forest">ABIDE</span>
        {tagline && (
          <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.16em] text-muted">
            Stay Rooted · Grow in Christ
          </span>
        )}
      </span>
    </span>
  )
  if (onClick) {
    return (
      <button onClick={onClick} className="rounded-xl text-start" aria-label="ABIDE home">
        {content}
      </button>
    )
  }
  return content
}
