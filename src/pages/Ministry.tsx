import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Plus,
  Presentation,
  Trash2,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { EmptyState, PageHeader } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { excerpt, formatShortDate, nowISO, uid } from '@/lib/utils'
import type { TeachingPlan } from '@/lib/types'

export function Ministry() {
  const { data, settings, t, save, remove } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const [query, setQuery] = useState('')

  const plans = [...data.teaching]
    .filter(plan => {
      if (!query.trim()) return true
      const q = query.toLowerCase()
      return (
        plan.title.toLowerCase().includes(q) ||
        plan.passage.toLowerCase().includes(q) ||
        plan.objective.toLowerCase().includes(q)
      )
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))

  const createPlan = () => {
    const now = nowISO()
    const plan: TeachingPlan = {
      id: uid('teach'),
      title: bi('Untitled teaching plan', 'خطة تعليمية بلا عنوان'),
      objective: '',
      passage: '',
      audience: '',
      sections: [{ id: uid('section'), heading: bi('Introduction', 'مقدمة'), content: '' }],
      questions: '',
      applications: '',
      references: '',
      createdAt: now,
      updatedAt: now,
    }
    save('teaching', plan)
    navigate(`/ministry/${plan.id}`)
  }

  const removePlan = (plan: TeachingPlan) => {
    if (!confirm(bi('Delete this teaching plan?', 'حذف هذه الخطة التعليمية؟'))) return
    remove('teaching', plan.id)
    toast(t('common.delete'))
  }

  return (
    <div className="animate-fade-up">
      <PageHeader
        eyebrow={t('nav.ministry')}
        title={t('ministry.title')}
        description={t('ministry.subtitle')}
        actions={
          <button onClick={createPlan} className="btn-primary">
            <Plus size={15} /> {t('ministry.newPlan')}
          </button>
        }
      />

      <div className="mb-5 rounded-2xl border border-gold/25 bg-gold-soft/25 px-5 py-4">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold">{t('ministry.guidance')}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink/80">
          {bi(
            'A faithful teaching plan begins with the text, names one central aim, and sends listeners back to Scripture.',
            'تبدأ الخطة التعليمية الأمينة من النص، وتحدد هدفًا مركزيًا واحدًا، وتعيد المستمعين إلى الكتاب المقدس.',
          )}
        </p>
      </div>

      <div className="mb-4 flex items-center gap-2">
        <input
          className="input max-w-sm"
          placeholder={t('common.search')}
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label={t('common.search')}
        />
        <span className="text-xs text-muted">{data.teaching.length}</span>
      </div>

      {plans.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {plans.map(plan => (
            <article key={plan.id} className="card flex flex-col p-5">
              <div className="mb-2 flex items-start justify-between gap-2">
                <span className="chip">
                  <Presentation size={12} /> {t('ministry.myPlans')}
                </span>
                <span className="text-[0.62rem] text-muted">{formatShortDate(plan.updatedAt, lang)}</span>
              </div>
              <button onClick={() => navigate(`/ministry/${plan.id}`)} className="text-start">
                <h2 className="font-display text-xl leading-snug text-ink hover:text-forest">{plan.title}</h2>
                {plan.passage && (
                  <p className="mt-1 inline-flex items-center gap-1 text-[0.68rem] text-gold">
                    <BookOpen size={11} /> {plan.passage}
                  </p>
                )}
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {plan.objective || excerpt(plan.sections.map(s => s.content).join(' '), 120) || bi('No objective written yet.', 'لم يُكتب الهدف بعد.')}
                </p>
              </button>
              <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                <span className="text-[0.62rem] text-muted">
                  {plan.sections.length} {bi('sections', 'أقسام')}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => removePlan(plan)}
                    className="icon-btn h-7 w-7 hover:text-danger"
                    aria-label={t('common.delete')}
                  >
                    <Trash2 size={13} />
                  </button>
                  <button onClick={() => navigate(`/ministry/${plan.id}`)} className="link-quiet text-xs">
                    {t('common.open')} <ArrowRight size={11} className="inline" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<ClipboardList size={20} />}
          title={query ? t('common.empty') : t('ministry.noPlans')}
          description={t('ministry.noPlansDesc')}
          action={
            <button onClick={createPlan} className="btn-primary">
              <Plus size={14} /> {t('ministry.newPlan')}
            </button>
          }
        />
      )}
    </div>
  )
}
