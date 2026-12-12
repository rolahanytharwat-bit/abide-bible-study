import { BOOKS, bookById, type BookMeta } from '@/data/books'
import type { Plan } from './types'
import { bookChapterKey, todayISO } from './utils'

export interface PlanChapter {
  bookId: string
  bookName: string
  bookNameAr: string
  chapter: number
  key: string
}

export function flattenPlan(plan: Plan, lang: 'en' | 'ar' = 'en'): PlanChapter[] {
  const list: PlanChapter[] = []
  for (const item of plan.items) {
    const meta = bookById(item.bookId)
    if (!meta) continue
    for (const chapter of item.chapters) {
      list.push({
        bookId: item.bookId,
        bookName: meta.name,
        bookNameAr: meta.nameAr,
        chapter,
        key: bookChapterKey(item.bookId, chapter),
      })
    }
  }
  return list
}

export function planProgress(plan: Plan) {
  const all = flattenPlan(plan)
  const done = new Set(plan.completedChapters)
  const completed = all.filter(c => done.has(c.key)).length
  return { completed, total: all.length, percent: all.length ? Math.round((completed / all.length) * 100) : 0 }
}

export function nextPlanChapters(plan: Plan, count = 1): PlanChapter[] {
  const done = new Set(plan.completedChapters)
  return flattenPlan(plan).filter(c => !done.has(c.key)).slice(0, Math.max(1, count))
}

export function nextPlanChapter(plan: Plan): PlanChapter | null {
  return nextPlanChapters(plan, 1)[0] ?? null
}

export function isScheduledDay(plan: Plan, date = todayISO()) {
  const d = new Date(`${date}T12:00:00`)
  const day = d.getDay()
  if (plan.pace === 'daily') return true
  if (plan.pace === 'weekdays') return day >= 1 && day <= 5
  return (plan.customDays ?? [1, 3, 5]).includes(day)
}

export function chapterLabel(bookId: string, chapter: number, lang: 'en' | 'ar' = 'en') {
  const book = bookById(bookId)
  const name = book ? (lang === 'ar' ? book.nameAr : book.name) : bookId
  return `${name} ${chapter}`
}

export function recommendedSequence() {
  const ids = ['Luke', 'John', 'Acts', 'Gen', 'Rom', 'Eph', 'Phil', 'Jas', 'Ps', 'Prov']
  return ids.map(id => BOOKS.find(b => b.id === id)).filter((book): book is BookMeta => Boolean(book))
}

export function formatChapterRange(ids: number[]) {
  if (!ids.length) return ''
  const sorted = [...ids].sort((a, b) => a - b)
  const groups: string[] = []
  let start = sorted[0]
  let prev = sorted[0]
  for (let i = 1; i <= sorted.length; i++) {
    const cur = sorted[i]
    if (cur === prev + 1) {
      prev = cur
      continue
    }
    groups.push(start === prev ? `${start}` : `${start}–${prev}`)
    start = cur
    prev = cur
  }
  return groups.join(', ')
}

export function commentsForPlan(plan: Plan) {
  if (plan.status === 'completed') return 'Completed — return to any chapter at your pace.'
  if (plan.pace === 'weekdays') return 'Weekdays only. Weekends are open for rest or free reading.'
  if (plan.pace === 'custom') return 'Custom rhythm. Read on the days you have chosen.'
  return 'A daily rhythm. Miss a day and simply continue where you left off.'
}
