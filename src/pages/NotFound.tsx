import { Link } from 'react-router-dom'
import { Sprout } from 'lucide-react'
import { useApp } from '@/lib/AppContext'

export function NotFound() {
  const { t } = useApp()
  return (
    <div className="flex min-h-[55svh] flex-col items-center justify-center text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-parchment text-gold">
        <Sprout size={26} />
      </div>
      <h1 className="font-display text-3xl text-ink">{t('notFound.title')}</h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{t('notFound.desc')}</p>
      <Link to="/" className="btn-primary mt-7">{t('notFound.home')}</Link>
    </div>
  )
}
