import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  CalendarDays,
  Compass,
  Feather,
  GraduationCap,
  HandHeart,
  Home,
  Languages,
  Library,
  Menu,
  Moon,
  MoreHorizontal,
  NotebookPen,
  Presentation,
  Search,
  Settings,
  Sprout,
  Sun,
  X,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { Logo, VineMark } from '@/components/Logo'
import { SearchDialog } from '@/components/SearchDialog'
import { cn, formatWeekday, formatDate, initials, todayISO } from '@/lib/utils'

const groups = [
  {
    label: 'nav.lifeGroup',
    items: [
      { to: '/', key: 'nav.dashboard', icon: Home, end: true },
      { to: '/quiet', key: 'nav.quiet', icon: Feather },
      { to: '/journal', key: 'nav.journal', icon: NotebookPen },
      { to: '/prayer', key: 'nav.prayer', icon: HandHeart },
    ],
  },
  {
    label: 'nav.studyGroup',
    items: [
      { to: '/read', key: 'nav.read', icon: BookOpen },
      { to: '/plans', key: 'nav.plans', icon: CalendarDays },
      { to: '/study', key: 'nav.study', icon: Compass },
      { to: '/words', key: 'nav.words', icon: Languages },
      { to: '/assistant', key: 'nav.assistant', icon: Sprout },
    ],
  },
  {
    label: 'nav.growGroup',
    items: [
      { to: '/library', key: 'nav.library', icon: Library },
      { to: '/academy', key: 'nav.academy', icon: GraduationCap },
      { to: '/ministry', key: 'nav.ministry', icon: Presentation },
      { to: '/progress', key: 'nav.progress', icon: Compass },
    ],
  },
]

const moreItems = [...groups[0].items.slice(1), ...groups[1].items.slice(1), ...groups[2].items, { to: '/settings', key: 'nav.settings', icon: Settings }]

export function Layout() {
  const { t, profile, settings, updateSettings, dir } = useApp()
  const [searchOpen, setSearchOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setMoreOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  const dark = document.documentElement.dataset.theme === 'dark'
  const toggleTheme = () => updateSettings({ theme: dark ? 'light' : 'dark' })
  const toggleLang = () => updateSettings({ lang: settings.lang === 'ar' ? 'en' : 'ar' })
  const today = todayISO()

  return (
    <div className="min-h-svh lg:flex" dir={dir}>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-svh w-[16.5rem] shrink-0 flex-col border-e border-line/80 bg-parchment/45 backdrop-blur-sm lg:flex">
        <div className="px-5 pb-5 pt-6">
          <Logo tagline onClick={() => navigate('/')} />
        </div>
        <nav className="scrollbar-none flex-1 overflow-y-auto px-3 pb-4" aria-label="Primary">
          {groups.map(group => (
            <div key={group.label} className="mb-5">
              <p className="mb-1.5 px-3 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted/70">
                {t(group.label)}
              </p>
              <div className="space-y-0.5">
                {group.items.map(item => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={'end' in item ? item.end : false}
                      className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active')}
                    >
                      <Icon size={16} strokeWidth={1.8} />
                      <span>{t(item.key)}</span>
                    </NavLink>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>
        <div className="mx-3 mb-3 rounded-2xl border border-line/70 bg-surface/70 p-3.5">
          <VineMark size={20} className="mb-2 text-gold" />
          <p className="font-display text-[0.82rem] leading-relaxed text-ink/80" dir="ltr">
            “Remain in me, and I in you… apart from me you can do nothing.”
          </p>
          <p className="mt-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-muted">John 15:4–5 · WEB</p>
        </div>
        <div className="border-t border-line/70 px-3 py-3">
          <NavLink to="/settings" className={({ isActive }) => cn('nav-link', isActive && 'nav-link-active')}>
            <Settings size={16} strokeWidth={1.8} />
            <span>{t('nav.settings')}</span>
          </NavLink>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header data-app-header className="sticky top-0 z-40 border-b border-line/60 bg-ivory/80 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <div className="lg:hidden">
                <Logo compact onClick={() => navigate('/')} />
              </div>
              <div className="hidden min-w-0 lg:block">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  {formatWeekday(today, settings.lang)} · {formatDate(today, settings.lang, { day: 'numeric', month: 'long' })}
                </p>
                <p className="mt-0.5 truncate font-display text-[0.98rem] text-ink/80">{t('app.tagline')}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted transition-colors hover:border-sage/50 hover:text-ink sm:flex"
                aria-label={t('common.search')}
              >
                <Search size={14} />
                <span>{t('common.search')}</span>
                <kbd className="ms-2 rounded border border-line bg-parchment px-1.5 py-0.5 text-[0.6rem]">⌘K</kbd>
              </button>
              <button onClick={() => setSearchOpen(true)} className="icon-btn sm:hidden" aria-label={t('common.search')}>
                <Search size={18} />
              </button>
              <button onClick={toggleLang} className="icon-btn text-[0.7rem] font-semibold" aria-label="Switch language">
                <Languages size={15} className="hidden sm:block" />
                <span className="sm:hidden">{settings.lang === 'ar' ? 'EN' : 'ع'}</span>
              </button>
              <button onClick={toggleTheme} className="icon-btn" aria-label={t('settings.theme')}>
                {dark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <NavLink to="/settings" className="ms-1 flex h-9 w-9 items-center justify-center rounded-full bg-forest text-[0.7rem] font-semibold text-ivory transition-transform hover:scale-105" aria-label={t('settings.profile')}>
                {initials(profile.name || 'Friend')}
              </NavLink>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-shell flex-1 px-4 pb-28 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pb-12">
          <Outlet />
        </main>
        <footer className="mx-auto hidden w-full max-w-shell items-center justify-between gap-4 px-8 pb-6 text-[0.65rem] text-muted/70 lg:flex">
          <span>ABIDE · {t('app.tagline')}</span>
          <span>{t('common.private')} · {t('app.inspiration')}</span>
        </footer>
      </div>

      {/* Mobile bottom nav */}
      <nav className="mobile-nav fixed inset-x-0 bottom-0 z-40 border-t border-line/80 bg-surface/92 pb-safe backdrop-blur-xl lg:hidden" aria-label="Mobile">
        <div className="grid grid-cols-5">
          {[
            { to: '/', key: 'nav.dashboard', icon: Home, end: true },
            { to: '/read', key: 'nav.read', icon: BookOpen },
            { to: '/study', key: 'nav.study', icon: Compass },
            { to: '/quiet', key: 'nav.quiet', icon: Feather },
          ].map(item => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn('flex flex-col items-center gap-1 py-2.5 text-[0.58rem] font-medium transition-colors', isActive ? 'text-forest' : 'text-muted')
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={cn('flex h-7 w-10 items-center justify-center rounded-full transition-colors', isActive && 'bg-parchment')}>
                      <Icon size={18} strokeWidth={isActive ? 2.1 : 1.7} />
                    </span>
                    <span>{t(item.key)}</span>
                  </>
                )}
              </NavLink>
            )
          })}
          <button
            onClick={() => setMoreOpen(true)}
            className={cn('flex flex-col items-center gap-1 py-2.5 text-[0.58rem] font-medium', moreOpen ? 'text-forest' : 'text-muted')}
            aria-label={t('nav.more')}
          >
            <span className="flex h-7 w-10 items-center justify-center rounded-full">
              <MoreHorizontal size={18} strokeWidth={1.7} />
            </span>
            <span>{t('nav.more')}</span>
          </button>
        </div>
      </nav>

      {/* More sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-ink/35 backdrop-blur-[2px] animate-fade-in" onClick={() => setMoreOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[82svh] overflow-y-auto rounded-t-3xl border-t border-line bg-surface px-5 pb-28 pt-4 shadow-lift animate-fade-up">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-line" />
            <div className="mb-4 flex items-center justify-between">
              <Logo compact />
              <button onClick={() => setMoreOpen(false)} className="icon-btn" aria-label={t('common.close')}>
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {moreItems.map(item => {
                const Icon = item.icon
                return (
                  <button
                    key={item.to}
                    onClick={() => {
                      setMoreOpen(false)
                      navigate(item.to)
                    }}
                    className="flex items-center gap-2.5 rounded-xl border border-line/70 bg-ivory/50 px-3 py-3 text-start text-sm text-ink hover:border-sage/50"
                  >
                    <Icon size={17} className="text-sage" />
                    {t(item.key)}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button onClick={toggleLang} className="btn-secondary flex-1 btn-sm" aria-label="Switch language">
                <Languages size={14} /> {settings.lang === 'ar' ? 'English' : 'العربية'}
              </button>
              <button onClick={toggleTheme} className="btn-secondary flex-1 btn-sm">
                {dark ? <Sun size={14} /> : <Moon size={14} />}
                {dark ? t('settings.light') : t('settings.dark')}
              </button>
            </div>
            <div className="mt-5 rounded-2xl bg-parchment/60 p-4 text-center">
              <Menu size={16} className="mx-auto mb-2 text-gold" />
              <p className="font-display text-sm text-ink">{t('app.tagline')}</p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.16em] text-muted">{t('app.inspiration')}</p>
            </div>
          </div>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
