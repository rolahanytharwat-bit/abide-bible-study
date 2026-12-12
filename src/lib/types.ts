export type Lang = 'en' | 'ar'
export type Theme = 'light' | 'dark' | 'system'
export type TranslationId = 'web' | 'svd'

export interface Profile {
  id: string
  name: string
  email?: string
  createdAt: string
  goals: string[]
  onboardingComplete: boolean
}

export interface Settings {
  theme: Theme
  lang: Lang
  translation: TranslationId
  quietMinutes: number
  reminderEnabled: boolean
  reminderTime: string
  bibleFontSize: 'sm' | 'md' | 'lg'
  weeklyRhythmGoal: number
  reduceMotion: boolean
}

export interface Note {
  id: string
  bookId: string
  chapter: number
  verseStart?: number
  verseEnd?: number
  reference: string
  translation: TranslationId
  body: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface Bookmark {
  id: string
  bookId: string
  chapter: number
  verse: number
  reference: string
  translation: TranslationId
  label?: string
  createdAt: string
}

export type HighlightColor = 'gold' | 'sage' | 'olive' | 'rose'

export interface Highlight {
  id: string
  bookId: string
  chapter: number
  verseStart: number
  verseEnd: number
  reference: string
  translation: TranslationId
  color: HighlightColor
  createdAt: string
  updatedAt: string
}

export interface ReadingEvent {
  id: string
  bookId: string
  chapter: number
  reference: string
  date: string
  source: 'plan' | 'reader' | 'study' | 'quiet'
  createdAt: string
}

export interface PlanBook {
  bookId: string
  chapters: number[]
}

export type PlanStatus = 'active' | 'paused' | 'completed'

export interface Plan {
  id: string
  title: string
  description: string
  items: PlanBook[]
  startDate: string
  status: PlanStatus
  completedChapters: string[]
  chaptersPerDay: number
  pace: 'daily' | 'weekdays' | 'custom'
  customDays?: number[]
  createdAt: string
  updatedAt: string
  kind: 'luke' | 'recommended' | 'custom'
}

export interface StudyObservation {
  characters: string
  setting: string
  repeated: string
  commandsPromises: string
  structure: string
  notes: string
}

export interface StudyInterpretation {
  historical: string
  literary: string
  authorPurpose: string
  audience: string
  crossRefs: string
  keyWords: string
  meaning: string
  gospelConnection: string
}

export interface StudyApplication {
  aboutGod: string
  aboutHumanity: string
  beliefCorrect: string
  commandObey: string
  promiseTrust: string
  response: string
}

export interface StudyTheology {
  character: string
  story: string
  gospel: string
  questions: string
  perspectives: string
}

export type StudyStatus = 'draft' | 'in_progress' | 'complete'

export interface Study {
  id: string
  title: string
  passage: string
  bookId: string
  chapterStart: number
  verseStart?: number
  chapterEnd: number
  verseEnd?: number
  translation: TranslationId
  status: StudyStatus
  observation: StudyObservation
  interpretation: StudyInterpretation
  application: StudyApplication
  theology: StudyTheology
  sessionId?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export type JournalKind = 'reflection' | 'gratitude' | 'lesson' | 'question' | 'milestone' | 'note'

export interface JournalEntry {
  id: string
  kind: JournalKind
  title: string
  body: string
  date: string
  reference?: string
  tags: string[]
  createdAt: string
  updatedAt: string
}

export type PrayerStatus = 'ongoing' | 'waiting' | 'answered'

export interface PrayerUpdate {
  id: string
  date: string
  text: string
}

export interface PrayerRequest {
  id: string
  title: string
  detail: string
  status: PrayerStatus
  openedAt: string
  answeredAt?: string
  answeredNote?: string
  updates: PrayerUpdate[]
  tags: string[]
  createdAt: string
  updatedAt: string
}

export interface QuietSession {
  id: string
  date: string
  passage: string
  bookId?: string
  chapter?: number
  segments: { id: string; done: boolean }[]
  reflection: string
  prayer: string
  application: string
  gratitude: string
  minutes: number
  createdAt: string
  updatedAt: string
}

export interface LearningProgress {
  id: string
  courseId: string
  lessonId: string
  completedAt: string
  notes: string
  reviewAnswers: Record<string, string>
}

export interface TeachingPlan {
  id: string
  title: string
  objective: string
  passage: string
  audience: string
  sections: { id: string; heading: string; content: string }[]
  questions: string
  applications: string
  references: string
  createdAt: string
  updatedAt: string
}

export interface WordNote {
  id: string
  wordId: string
  body: string
  createdAt: string
  updatedAt: string
}

export interface SavedResource {
  id: string
  resourceId: string
  savedAt: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
}

export interface AssistantThread {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
}

export interface CollectionMap {
  notes: Note[]
  highlights: Highlight[]
  bookmarks: Bookmark[]
  readingLog: ReadingEvent[]
  plans: Plan[]
  studies: Study[]
  journal: JournalEntry[]
  prayers: PrayerRequest[]
  quiet: QuietSession[]
  learning: LearningProgress[]
  teaching: TeachingPlan[]
  wordNotes: WordNote[]
  savedResources: SavedResource[]
  assistantThreads: AssistantThread[]
}

export type CollectionName = keyof CollectionMap
