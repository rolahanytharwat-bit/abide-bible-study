import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { Modal } from '@/components/ui/Modal'
import { VineMark } from '@/components/Logo'
import { GOALS } from '@/content/prompts'
import { cn } from '@/lib/utils'

export function Onboarding() {
  const { profile, settings, updateProfile, updateSettings, t } = useApp()
  const [name, setName] = useState(profile.name)
  const [goals, setGoals] = useState<string[]>(profile.goals)
  const [step, setStep] = useState(0)
  const open = !profile.onboardingComplete

  const finish = (skip = false) => {
    updateProfile({
      name: name.trim() || (settings.lang === 'ar' ? 'صديقي' : 'Friend'),
      goals,
      onboardingComplete: true,
    })
    if (skip) return
  }

  const toggleGoal = (id: string) => {
    setGoals(prev => (prev.includes(id) ? prev.filter(g => g !== id) : [...prev, id]))
  }

  if (!open) return null

  return (
    <Modal
      open={open}
      onClose={() => finish(true)}
      title={step === 0 ? t('onboarding.title') : t('onboarding.goals')}
      size="md"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-parchment text-forest">
            <VineMark size={34} />
          </div>
          <div>
            <p className="font-display text-lg text-ink">{t('app.tagline')}</p>
            <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">{t('app.supporting')}</p>
          </div>
        </div>
      </div>

      {step === 0 ? (
        <div className="animate-fade-up">
          <p className="text-sm leading-relaxed text-muted">{t('onboarding.subtitle')}</p>
          <div className="mt-5">
            <label className="label" htmlFor="onboarding-name">{t('onboarding.name')}</label>
            <input
              id="onboarding-name"
              autoFocus
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={t('onboarding.namePlaceholder')}
              className="input"
              maxLength={60}
            />
          </div>
          <div className="mt-4 rounded-xl border border-line/70 bg-parchment/50 p-3 text-xs leading-relaxed text-muted" dir="auto">
            {t('journal.privateNote')}
          </div>
          <div className="mt-6 flex items-center justify-between gap-3">
            <button onClick={() => finish(true)} className="btn-ghost text-xs">
              {t('onboarding.skip')}
            </button>
            <button onClick={() => setStep(1)} className="btn-primary">
              {t('common.continue')} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-up">
          <p className="text-sm leading-relaxed text-muted">{t('onboarding.goals')}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {GOALS.map(goal => {
              const active = goals.includes(goal.id)
              return (
                <button
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm transition-colors',
                    active ? 'border-sage/60 bg-sage/10 text-ink' : 'border-line bg-surface text-muted hover:border-sage/40',
                  )}
                >
                  <span className={cn('flex h-4 w-4 items-center justify-center rounded-full border', active ? 'border-forest bg-forest text-ivory' : 'border-line')}>
                    {active && <Check size={10} />}
                  </span>
                  {settings.lang === 'ar' ? goal.ar : goal.en}
                </button>
              )
            })}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button onClick={() => updateSettings({ lang: settings.lang === 'ar' ? 'en' : 'ar' })} className="chip">
              {settings.lang === 'ar' ? 'English' : 'العربية'}
            </button>
            <button onClick={() => updateSettings({ translation: 'web' })} className={cn('chip', settings.translation === 'web' && 'chip-active')}>
              World English Bible
            </button>
            <button onClick={() => updateSettings({ translation: 'svd' })} className={cn('chip', settings.translation === 'svd' && 'chip-active')}>
              فان دايك
            </button>
          </div>
          <div className="mt-6 flex items-center justify-between gap-3">
            <button onClick={() => setStep(0)} className="btn-ghost text-xs">
              {t('common.back')}
            </button>
            <button onClick={() => finish()} className="btn-primary">
              {t('onboarding.begin')} <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
