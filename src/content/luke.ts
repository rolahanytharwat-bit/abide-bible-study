import { BOOKS } from '@/data/books'
import { LUKE_STUDIES, type GuidedStudy, type KeyTerm } from './luke-part1'
import { LUKE_STUDIES_PART2 } from './luke-part2'

export type { GuidedStudy, KeyTerm }

/** All guided studies for the Gospel of Luke, in canonical order. */
export const LUKE_STUDIES_ALL: GuidedStudy[] = [...LUKE_STUDIES, ...LUKE_STUDIES_PART2]

export const LUKE_BOOK_ID = 'Luke'

export function lukeStudyById(id: string | undefined): GuidedStudy | undefined {
  if (!id) return undefined
  return LUKE_STUDIES_ALL.find(study => study.id === id)
}

export function lukeStudyForChapter(chapter: number): GuidedStudy | undefined {
  return (
    LUKE_STUDIES_ALL.find(
      study => study.chapterStart === chapter && study.verseStart === 1 && study.chapterEnd === chapter,
    ) ?? LUKE_STUDIES_ALL.find(study => study.chapterStart === chapter)
  )
}

export function nextLukeStudy(id: string): GuidedStudy | undefined {
  const index = LUKE_STUDIES_ALL.findIndex(study => study.id === id)
  if (index < 0) return undefined
  return LUKE_STUDIES_ALL[index + 1]
}

export function previousLukeStudy(id: string): GuidedStudy | undefined {
  const index = LUKE_STUDIES_ALL.findIndex(study => study.id === id)
  if (index <= 0) return undefined
  return LUKE_STUDIES_ALL[index - 1]
}

/** Split a reference such as "Luke 1:5–25" into reader coordinates. */
export function parseReference(reference: string): {
  bookId: string
  chapter: number
  verseStart?: number
  verseEnd?: number
} {
  const cleaned = reference.replace(/[–—]/g, '-').trim()
  const match = cleaned.match(/^((?:[1-3]\s)?[A-Za-z]+(?:\s+[A-Za-z]+){0,2})\s+(\d+)(?::(\d+)(?:-(\d+))?)?/)
  if (!match) return { bookId: 'Luke', chapter: 1 }
  const [, bookName, chapter, verseStart, verseEnd] = match
  const normalized = bookName.replace(/\s+/g, '').toLowerCase()
  const meta = BOOKS.find(book => book.name.replace(/\s+/g, '').toLowerCase() === normalized)
  const aliases: Record<string, string> = {
    psalm: 'Ps',
    psalms: 'Ps',
    songofsongs: 'Song',
    songofsolomon: 'Song',
    canticles: 'Song',
    firstcorinthians: '1Cor',
    secondcorinthians: '2Cor',
    firstthessalonians: '1Thess',
    secondthessalonians: '2Thess',
    firsttimothy: '1Tim',
    secondtimothy: '2Tim',
    firstpeter: '1Pet',
    secondpeter: '2Pet',
    firstjohn: '1John',
    secondjohn: '2John',
    thirdjohn: '3John',
    firstsamuel: '1Sam',
    secondsamuel: '2Sam',
    firstkings: '1Kgs',
    secondkings: '2Kgs',
    firstchronicles: '1Chr',
    secondchronicles: '2Chr',
    philemon: 'Phlm',
    ecclesiastes: 'Eccl',
    revelationofjohn: 'Rev',
  }
  return {
    bookId: meta?.id ?? aliases[normalized] ?? 'Luke',
    chapter: Number(chapter),
    verseStart: verseStart ? Number(verseStart) : undefined,
    verseEnd: verseEnd ? Number(verseEnd) : undefined,
  }
}
