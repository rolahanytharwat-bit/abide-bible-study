import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ClipboardList,
  Plus,
  Printer,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import { useApp } from '@/lib/AppContext'
import { EmptyState } from '@/components/ui/Primitives'
import { useToast } from '@/components/ui/Toast'
import { nowISO, uid } from '@/lib/utils'
import type { TeachingPlan } from '@/lib/types'

export function TeachingEditor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data, settings, t, save, remove } = useApp()
  const { toast } = useToast()
  const lang = settings.lang
  const bi = (en: string, ar: string) => (lang === 'ar' ? ar : en)

  const existing = useMemo(() => data.teaching.find(plan => plan.id === id), [data.teaching, id])
  const [draft, setDraft] = useState<TeachingPlan | null>(existing ?? null)

  useEffect(() => {
    setDraft(existing ?? null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  if (!draft) {
    return (
      <div className="mx-auto max-w-xl py-12">
        <EmptyState
          icon={<ClipboardList size={20} />}
          title={t('ministry.noPlans')}
          action={<Link to="/ministry" className="btn-primary">{t('ministry.myPlans')}</Link>}
        />
      </div>
    )
  }

  const update = <K extends keyof TeachingPlan>(key: K, value: TeachingPlan[K]) => {
    setDraft(prev => (prev ? { ...prev, [key]: value } : prev))
  }

  const updateSection = (sectionId: string, patch: Partial<TeachingPlan['sections'][number]>) => {
    setDraft(prev =>
      prev
        ? {
            ...prev,
            sections: prev.sections.map(section => (section.id === sectionId ? { ...section, ...patch } : section)),
          }
        : prev,
    )
  }

  const addSection = () => {
    setDraft(prev =>
      prev
        ? {
            ...prev,
            sections: [...prev.sections, { id: uid('section'), heading: '', content: '' }],
          }
        : prev,
    )
  }

  const moveSection = (index: number, direction: -1 | 1) => {
    setDraft(prev => {
      if (!prev) return prev
      const next = [...prev.sections]
      const target = index + direction
      if (target < 0 || target >= next.length) return prev
      ;[next[index], next[target]] = [next[target], next[index]]
      return { ...prev, sections: next }
    })
  }

  const removeSection = (sectionId: string) => {
    setDraft(prev => (prev ? { ...prev, sections: prev.sections.filter(section => section.id !== sectionId) } : prev))
  }

  const persist = () => {
    save('teaching', { ...draft, updatedAt: nowISO() })
    toast(t('common.saved'))
  }

  return (
    <div className="animate-fade-up print-page">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 no-print">
        <Link to="/ministry" className="btn-ghost btn-sm">
          <ArrowLeft size={14} /> {t('ministry.myPlans')}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => window.print()} className="btn-secondary btn-sm">
            <Printer size={13} /> {t('ministry.print')}
          </button>
          <button onClick={persist} className="btn-primary">
            <Save size={14} /> {t('common.save')}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_19rem]">
        <article>
          <input
            className="w-full border-0 bg-transparent font-display text-[1.9rem] font-medium leading-tight text-ink placeholder:text-muted/50 focus:outline-none focus:ring-0 sm:text-[2.35rem]"
            value={draft.title}
            onChange={e => update('title', e.target.value)}
            placeholder={bi('Teaching plan title', 'عنوان الخطة التعليمية')}
            aria-label={t('common.title')}
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="teach-passage">{t('study.passage')}</label>
              <input id="teach-passage" className="input" value={draft.passage} onChange={e => update('passage', e.target.value)} placeholder={t('ministry.passageHint')} />
            </div>
            <div>
              <label className="label" htmlFor="teach-audience">{t('ministry.audience')}</label>
              <input id="teach-audience" className="input" value={draft.audience} onChange={e => update('audience', e.target.value)} placeholder={bi('e.g. young adults, small group', 'مثال: شباب، مجموعة صغيرة')} />
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-gold/30 bg-gold-soft/25 p-4">
            <label className="label" htmlFor="teach-objective">{t('ministry.objective')}</label>
            <textarea
              id="teach-objective"
              className="input min-h-[4.5rem] resize-y bg-surface/80 leading-relaxed"
              value={draft.objective}
              onChange={e => update('objective', e.target.value)}
              placeholder={t('ministry.objectiveHint')}
            />
          </div>

          <section className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <h2 className="font-display text-xl text-ink">{t('ministry.outline')}</h2>
              <button onClick={addSection} className="btn-ghost btn-sm no-print">
                <Plus size={13} /> {t('ministry.addSection')}
              </button>
            </div>
            <div className="space-y-3">
              {draft.sections.map((section, index) => (
                <div key={section.id} className="card p-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-parchment text-[0.62rem] text-muted">
                      {index + 1}
                    </span>
                    <input
                      className="input py-1.5 text-sm font-medium"
                      value={section.heading}
                      onChange={e => updateSection(section.id, { heading: e.target.value })}
                      placeholder={t('ministry.sectionHeading')}
                      aria-label={t('ministry.sectionHeading')}
                    />
                    <div className="flex shrink-0 items-center gap-0.5 no-print">
                      <button onClick={() => moveSection(index, -1)} disabled={index === 0} className="icon-btn h-7 w-7 disabled:opacity-30" aria-label={t('common.previous')}>
                        <ArrowUp size={12} />
                      </button>
                      <button onClick={() => moveSection(index, 1)} disabled={index === draft.sections.length - 1} className="icon-btn h-7 w-7 disabled:opacity-30" aria-label={t('common.next')}>
                        <ArrowDown size={12} />
                      </button>
                      <button onClick={() => removeSection(section.id)} className="icon-btn h-7 w-7 hover:text-danger" aria-label={t('common.remove')}>
                        <X size={12} />
                      </button>
                    </div>
                  </div>
                  <textarea
                    className="input mt-2 min-h-[5rem] resize-y text-sm leading-relaxed"
                    value={section.content}
                    onChange={e => updateSection(section.id, { content: e.target.value })}
                    placeholder={`${t('ministry.sectionContent')}…`}
                  />
                </div>
              ))}
              {draft.sections.length === 0 && (
                <button onClick={addSection} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line py-8 text-sm text-muted hover:border-sage/50 hover:text-ink">
                  <Plus size={14} /> {t('ministry.addSection')}
                </button>
              )}
            </div>
          </section>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="teach-questions">{t('ministry.questions')}</label>
              <textarea id="teach-questions" className="input min-h-[6rem] resize-y text-sm leading-relaxed" value={draft.questions} onChange={e => update('questions', e.target.value)} placeholder={bi('One question per line.', 'سؤال واحد في كل سطر.')} />
            </div>
            <div>
              <label className="label" htmlFor="teach-apps">{t('ministry.applications')}</label>
              <textarea id="teach-apps" className="input min-h-[6rem] resize-y text-sm leading-relaxed" value={draft.applications} onChange={e => update('applications', e.target.value)} placeholder={bi('Concrete steps, not vague intentions.', 'خطوات ملموسة، لا نوايا غامضة.')} />
            </div>
          </div>

          <div className="mt-4">
            <label className="label" htmlFor="teach-refs">{t('ministry.references')}</label>
            <textarea id="teach-refs" className="input min-h-[4rem] resize-y text-sm leading-relaxed" value={draft.references} onChange={e => update('references', e.target.value)} placeholder="Luke 15:11–32; Romans 5:8" />
          </div>

          <div className="mt-5 flex justify-end no-print">
            <button onClick={persist} className="btn-primary">
              <Save size={14} /> {t('common.saveChanges')}
            </button>
          </div>
        </article>

        <aside className="space-y-4 no-print">
          <section className="card p-4">
            <p className="eyebrow mb-2">{t('ministry.guidance')}</p>
            <ul className="list-disc space-y-1.5 ps-4 text-[0.72rem] leading-relaxed text-muted">
              <li>{bi('One aim, stated in a single sentence.', 'هدف واحد في جملة واحدة.')}</li>
              <li>{bi('Explain the passage before applying it.', 'اشرح المقطع قبل تطبيقه.')}</li>
              <li>{bi('Ask questions that send people to the text.', 'اطرح أسئلة تعيد الناس إلى النص.')}</li>
              <li>{bi('Keep Christ and the Gospel central.', 'أبقِ المسيح والإنجيل في المركز.')}</li>
            </ul>
          </section>
          <section className="card p-4">
            <p className="label">{t('common.status')}</p>
            <p className="inline-flex items-center gap-1 text-sm text-forest">
              <Check size={13} /> {t('common.private')}
            </p>
            <p className="mt-2 text-[0.68rem] leading-relaxed text-muted">{t('study.privateNote')}</p>
          </section>
          <section className="card space-y-1 p-3">
            <button onClick={persist} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted hover:bg-parchment/60 hover:text-ink">
              <Save size={13} /> {t('common.save')}
            </button>
            <button onClick={() => window.print()} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-muted hover:bg-parchment/60 hover:text-ink">
              <Printer size={13} /> {t('ministry.print')}
            </button>
            <button
              onClick={() => {
                if (confirm(bi('Delete this teaching plan?', 'حذف هذه الخطة التعليمية؟'))) {
                  remove('teaching', draft.id)
                  navigate('/ministry')
                }
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-danger hover:bg-danger/10"
            >
              <Trash2 size={13} /> {t('common.delete')}
            </button>
          </section>
        </aside>
      </div>
    </div>
  )
}
