import { useEffect, useRef, useState } from 'react'
import {
  Check,
  Cloud,
  Database,
  Download,
  HardDriveDownload,
  Info,
  Languages,
  MonitorSmartphone,
  Moon,
  Palette,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Upload,
  UserRound,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { GOALS } from '@/content/prompts'
import { Modal } from '@/components/ui/Modal'
import { PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'
import type { Lang, Theme, TranslationId } from '@/lib/types'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function SettingsPage() {
  const {
    profile,
    settings,
    updateProfile,
    updateSettings,
    exportData,
    importData,
    resetWorkspace,
    t,
  } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [name, setName] = useState(profile.name)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setName(profile.name)
  }, [profile.name])

  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault()
      setInstallEvent(event as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', handler)
    setInstalled(window.matchMedia('(display-mode: standalone)').matches)
    const installedHandler = () => setInstalled(true)
    window.addEventListener('appinstalled', installedHandler)
    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
      window.removeEventListener('appinstalled', installedHandler)
    }
  }, [])

  const install = async () => {
    if (!installEvent) return
    await installEvent.prompt()
    const choice = await installEvent.userChoice
    if (choice.outcome === 'accepted') setInstalled(true)
    setInstallEvent(null)
  }

  const handleImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const payload = JSON.parse(String(reader.result))
        const ok = importData(payload)
        toast(ok ? t('common.import') : t('error.desc'), ok ? 'success' : 'error')
      } catch {
        toast(t('error.desc'), 'error')
      }
    }
    reader.readAsText(file)
  }

  const toggleGoal = (goalId: string) => {
    const next = profile.goals.includes(goalId)
      ? profile.goals.filter(goal => goal !== goalId)
      : [...profile.goals, goalId]
    updateProfile({ goals: next })
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.settings')}
        title={t('settings.title')}
        description={t('settings.subtitle')}
      />

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <UserRound size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.profile')}</h2>
          </div>
          <label className="label" htmlFor="settings-name">{t('settings.name')}</label>
          <div className="flex gap-2">
            <input
              id="settings-name"
              className="input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={bi('Your first name', 'اسمك الأول')}
            />
            <button
              onClick={() => { updateProfile({ name: name.trim() }); toast(t('common.saved')) }}
              className="btn-secondary shrink-0"
            >
              {t('common.save')}
            </button>
          </div>
          <p className="mt-4 label">{t('settings.goals')}</p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {GOALS.map(goal => {
              const selected = profile.goals.includes(goal.id)
              return (
                <button
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className={cn(
                    'flex items-center gap-2 rounded-xl border px-3 py-2 text-start text-xs transition-colors',
                    selected ? 'border-sage/50 bg-sage/10 text-ink' : 'border-line bg-surface text-muted hover:border-sage/40',
                  )}
                >
                  <span className={cn('flex h-4 w-4 items-center justify-center rounded-full border', selected ? 'border-sage/50 bg-sage/25 text-forest' : 'border-line text-transparent')}>
                    <Check size={10} />
                  </span>
                  {lang === 'ar' ? goal.ar : goal.en}
                </button>
              )
            })}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Palette size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.appearance')}</h2>
          </div>
          <p className="label">{t('settings.theme')}</p>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'light', label: t('settings.light'), icon: Sun },
              { id: 'dark', label: t('settings.dark'), icon: Moon },
              { id: 'system', label: t('settings.system'), icon: MonitorSmartphone },
            ] as { id: Theme; label: string; icon: typeof Sun }[]).map(option => (
              <button
                key={option.id}
                onClick={() => updateSettings({ theme: option.id })}
                className={cn('chip', settings.theme === option.id && 'chip-active')}
              >
                <option.icon size={12} /> {option.label}
              </button>
            ))}
          </div>

          <p className="mt-4 label">{t('settings.language')}</p>
          <div className="flex gap-1.5">
            {([
              { id: 'en', label: 'English' },
              { id: 'ar', label: 'العربية' },
            ] as { id: Lang; label: string }[]).map(option => (
              <button
                key={option.id}
                onClick={() => updateSettings({ lang: option.id })}
                className={cn('chip', settings.lang === option.id && 'chip-active')}
              >
                <Languages size={12} /> {option.label}
              </button>
            ))}
          </div>

          <p className="mt-4 label">{t('settings.translation')}</p>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'web', label: 'World English Bible (WEB)' },
              { id: 'svd', label: 'Smith–Van Dyke (SVD)' },
            ] as { id: TranslationId; label: string }[]).map(option => (
              <button
                key={option.id}
                onClick={() => updateSettings({ translation: option.id })}
                className={cn('chip', settings.translation === option.id && 'chip-active')}
              >
                {option.label}
              </button>
            ))}
          </div>

          <p className="mt-4 label">{t('settings.fontSize')}</p>
          <div className="flex gap-1.5">
            {(['sm', 'md', 'lg'] as const).map(size => (
              <button
                key={size}
                onClick={() => updateSettings({ bibleFontSize: size })}
                className={cn('chip', settings.bibleFontSize === size && 'chip-active')}
              >
                <span className={size === 'sm' ? 'text-[0.65rem]' : size === 'md' ? 'text-sm' : 'text-base'}>A</span>
                {size === 'sm' ? bi('Small', 'صغير') : size === 'md' ? bi('Medium', 'متوسط') : bi('Large', 'كبير')}
              </button>
            ))}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.reading')}</h2>
          </div>
          <p className="label">{t('settings.quietLength')}</p>
          <div className="flex flex-wrap gap-1.5">
            {[5, 10, 20, 30].map(minutes => (
              <button
                key={minutes}
                onClick={() => updateSettings({ quietMinutes: minutes })}
                className={cn('chip', settings.quietMinutes === minutes && 'chip-active')}
              >
                {minutes} {t('common.minutes')}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-line/70 px-3.5 py-3">
            <div>
              <p className="text-sm text-ink">{t('settings.reminders')}</p>
              <p className="mt-0.5 text-[0.68rem] leading-relaxed text-muted">{t('settings.notificationsNote')}</p>
            </div>
            <button
              onClick={() => updateSettings({ reminderEnabled: !settings.reminderEnabled })}
              className={cn(
                'relative h-6 w-11 shrink-0 rounded-full transition-colors',
                settings.reminderEnabled ? 'bg-sage' : 'bg-line',
              )}
              role="switch"
              aria-checked={settings.reminderEnabled}
              aria-label={t('settings.reminders')}
            >
              <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-surface shadow transition-all', settings.reminderEnabled ? 'start-[1.4rem]' : 'start-0.5')} />
            </button>
          </div>
          {settings.reminderEnabled && (
            <div className="mt-2">
              <label className="label" htmlFor="reminder-time">{t('settings.reminderTime')}</label>
              <input
                id="reminder-time"
                type="time"
                className="input max-w-[10rem]"
                value={settings.reminderTime}
                onChange={e => updateSettings({ reminderTime: e.target.value })}
              />
            </div>
          )}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-line/70 px-3.5 py-3">
            <p className="text-sm text-ink">{bi('Reduce motion', 'تقليل الحركة')}</p>
            <button
              onClick={() => updateSettings({ reduceMotion: !settings.reduceMotion })}
              className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', settings.reduceMotion ? 'bg-sage' : 'bg-line')}
              role="switch"
              aria-checked={settings.reduceMotion}
              aria-label={bi('Reduce motion', 'تقليل الحركة')}
            >
              <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-surface shadow transition-all', settings.reduceMotion ? 'start-[1.4rem]' : 'start-0.5')} />
            </button>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.privacy')}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted">{t('settings.privacyNote')}</p>
          <div className="mt-4 space-y-1">
            <button onClick={exportData} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm text-ink transition-colors hover:bg-parchment/60">
              <Download size={15} className="text-sage" /> {t('settings.exportData')}
            </button>
            <button onClick={() => fileRef.current?.click()} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm text-ink transition-colors hover:bg-parchment/60">
              <Upload size={15} className="text-sage" /> {t('settings.importData')}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={e => {
                const file = e.target.files?.[0]
                if (file) handleImport(file)
                e.target.value = ''
              }}
            />
            <button onClick={() => setDeleteOpen(true)} className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-sm text-danger transition-colors hover:bg-danger/10">
              <Trash2 size={15} /> {t('settings.deleteData')}
            </button>
          </div>
          <p className="mt-2 text-[0.68rem] leading-relaxed text-muted">{t('settings.deleteWarning')}</p>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Cloud size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.cloud')}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted">{t('settings.cloudDesc')}</p>
          <div className="mt-3 rounded-xl border border-line/70 bg-parchment/30 px-3.5 py-3">
            <p className="flex items-center gap-1.5 text-xs font-medium text-ink">
              <Info size={13} className="text-gold" /> {t('settings.cloudNotConfigured')}
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <Database size={15} className="text-sage" />
            <p className="text-[0.68rem] text-muted">{bi('Local-first storage on this device', 'تخزين محلي أولًا على هذا الجهاز')}</p>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.ai')}</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted">{t('settings.aiDesc')}</p>
          <p className="mt-2 text-[0.68rem] leading-relaxed text-muted">
            {bi(
              'Configure AI_API_KEY on the server. The browser never receives or stores the key.',
              'اضبط AI_API_KEY على الخادم. لا يتلقى المتصفح المفتاح ولا يخزّنه.',
            )}
          </p>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Info size={16} className="text-sage" />
            <h2 className="font-display text-lg text-ink">{t('settings.about')}</h2>
          </div>
          <p className="font-display text-xl text-ink">{t('settings.tagline')}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{t('about.identity')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="chip">{t('settings.version')} 1.0.0</span>
            <span className="chip">WEB · SVD</span>
            <span className="chip">EN · AR</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {installed ? (
              <span className="chip border-sage/40 bg-sage/15 text-forest">
                <Check size={12} /> {t('settings.installed')}
              </span>
            ) : installEvent ? (
              <button onClick={() => void install()} className="btn-secondary btn-sm">
                <HardDriveDownload size={14} /> {t('settings.installBtn')}
              </button>
            ) : (
              <span className="text-[0.68rem] leading-relaxed text-muted">{t('settings.installDesc')}</span>
            )}
          </div>
          <div className="mt-4 border-t border-line/70 pt-3">
            <p className="text-[0.62rem] leading-relaxed text-muted">
              {bi(
                'Scripture: World English Bible and Smith–Van Dyke Arabic, both public domain. ABIDE does not reproduce copyrighted translations or commentaries.',
                'الكتاب المقدس: الترجمة الإنجليزية العالمية وسميث–فان دايك العربية، وكلتاهما ملك عام. لا يعيد ABIDE نشر ترجمات أو تفاسير محمية.',
              )}
            </p>
          </div>
        </section>
      </div>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title={t('settings.deleteData')}
        description={t('settings.deleteWarning')}
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setDeleteOpen(false)} className="btn-ghost">{t('common.cancel')}</button>
            <button onClick={() => resetWorkspace()} className="btn-primary">
              <Trash2 size={14} /> {t('common.delete')}
            </button>
          </div>
        }
      >
        <div className="rounded-xl border border-danger/30 bg-danger/5 px-3.5 py-3 text-sm text-danger">
          {t('settings.deleteWarning')}
        </div>
      </Modal>
    </div>
  )
}
