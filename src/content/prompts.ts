export const REFLECTION_PROMPTS = [
  'Where did you notice God’s faithfulness this week — even in something small?',
  'What truth about God do you most need to remember today?',
  'Is there a command in Scripture you have been hearing but not obeying?',
  'What are you carrying that you have not yet placed in prayer?',
  'Who has God placed in front of you to love with practical mercy?',
  'Where are you tempted to measure your worth by productivity rather than grace?',
  'What does abiding in Christ look like in your ordinary Tuesday?',
  'Which promise of God feels hardest to trust right now, and why?',
  'What would repentance look like in one specific relationship this week?',
  'Where have you seen growth that you did not produce yourself?',
  'What is one thing you are grateful for that you have never thanked God for?',
  'How is your view of God being shaped by the text rather than by your circumstances?',
  'What would it mean to receive this season as a gift rather than a delay?',
  'Who needs your presence more than your advice?',
  'What are you afraid God might ask of you?',
  'Where do you need to forgive as you have been forgiven?',
  'What does it mean to seek first the kingdom in your decisions today?',
  'Which of Jesus’ parables has been unsettling you lately?',
  'What is one way you can serve your church family this week?',
  'Where is pride quietly shaping your words or ambitions?',
  'What do you want to be true of your life ten years from now, and how does Scripture shape that?',
  'What is one simple act of obedience you can do today?',
  'Where have you confused knowledge about God with knowing Him?',
  'What would rest look like as an act of trust this week?',
  'Who is the person you least want to love — and what would mercy look like?',
  'How does the resurrection change the way you face disappointment?',
  'What are you holding too tightly?',
  'Where has God been patient with you in a way you have not been patient with others?',
  'What would it mean to pray honestly rather than impressively?',
  'What is one thing you want to remember about God from this week?',
]

export const GUIDED_QUESTIONS: { id: string; stage: string; stageAr: string; title: string; questions: string[] }[] = [
  {
    id: 'observe',
    stage: 'Observation',
    stageAr: 'الملاحظة',
    title: 'What does the text say?',
    questions: [
      'Who is speaking, and who is being addressed?',
      'What happens in this passage, in order?',
      'Which words or phrases are repeated, and why might that be?',
      'What commands, promises, warnings, or contrasts do you see?',
      'How is the passage structured? Where does it turn or climax?',
      'What details would a first-century hearer notice that you might miss?',
    ],
  },
  {
    id: 'interpret',
    stage: 'Interpretation',
    stageAr: 'التفسير',
    title: 'What does the text mean?',
    questions: [
      'What is the immediate literary context — before and after?',
      'What historical or cultural setting matters here?',
      'Why did the author write this, and what response did he seek?',
      'Which other biblical passages illuminate this one?',
      'Does a key word or grammatical feature change the sense? Verify with a lexicon.',
      'How does this passage fit the Bible’s story and point to Christ?',
    ],
  },
  {
    id: 'apply',
    stage: 'Application',
    stageAr: 'التطبيق',
    title: 'How should I respond?',
    questions: [
      'What does this teach me about God?',
      'What does it reveal about humanity and about me?',
      'Is there a belief I need to correct?',
      'Is there a command to obey or a promise to trust?',
      'What concrete response should follow this week?',
      'Who could I invite to pray with me about this?',
    ],
  },
  {
    id: 'theology',
    stage: 'Theological reflection',
    stageAr: 'التأمل اللاهوتي',
    title: 'What does this reveal about God?',
    questions: [
      'Which attribute or action of God is most prominent?',
      'How does this passage connect to creation, fall, redemption, and new creation?',
      'How does it relate to the person and work of Jesus Christ?',
      'What theological questions does it raise?',
      'Are there different evangelical interpretations? How would you weigh them?',
      'What would it be dangerous to conclude from this text?',
    ],
  },
]

export const QUIET_SEGMENTS = [
  { id: 'prepare', label: 'Prepare your heart', minutes: 2, required: true },
  { id: 'read', label: 'Read the passage', minutes: 4, required: true },
  { id: 'observe', label: 'Read and observe', minutes: 4, required: false },
  { id: 'reflect', label: 'Personal reflection', minutes: 4, required: false },
  { id: 'prayer', label: 'Prayer', minutes: 4, required: true },
  { id: 'apply', label: 'One practical application', minutes: 2, required: false },
  { id: 'closing', label: 'Closing reflection', minutes: 1, required: false },
] as const

export const QUIET_STRUCTURES: Record<number, string[]> = {
  5: ['prepare', 'read', 'prayer'],
  10: ['prepare', 'read', 'observe', 'prayer'],
  20: ['prepare', 'read', 'observe', 'reflect', 'prayer', 'apply', 'closing'],
  30: ['prepare', 'read', 'observe', 'reflect', 'prayer', 'apply', 'closing'],
}

export const GOALS = [
  { id: 'consistency', en: 'A consistent quiet time', ar: 'وقت خلوة منتظم' },
  { id: 'depth', en: 'Deeper study of Scripture', ar: 'دراسة أعمق للكتاب المقدس' },
  { id: 'prayer', en: 'A more honest prayer life', ar: 'حياة صلاة أكثر صدقًا' },
  { id: 'theology', en: 'Understanding theology', ar: 'فهم اللاهوت' },
  { id: 'teaching', en: 'Preparing to teach or serve', ar: 'الإعداد للتعليم أو الخدمة' },
  { id: 'luke', en: 'Walking through Luke', ar: 'السير عبر لوقا' },
]

export const PRAYER_CATEGORIES = ['Gratitude', 'Family', 'Church', 'Work', 'Healing', 'Guidance', 'Mission', 'Personal']

export const JOURNAL_KINDS = [
  { id: 'reflection', en: 'Reflection', ar: 'تأمل' },
  { id: 'gratitude', en: 'Gratitude', ar: 'امتنان' },
  { id: 'lesson', en: 'Lesson learned', ar: 'درس تعلّمته' },
  { id: 'question', en: 'Question', ar: 'سؤال' },
  { id: 'milestone', en: 'Milestone', ar: 'محطة' },
  { id: 'note', en: 'Note', ar: 'ملاحظة' },
] as const

export const HIGHLIGHT_COLORS: { id: 'gold' | 'sage' | 'olive' | 'rose'; en: string; ar: string; hex: string }[] = [
  { id: 'gold', en: 'Gold', ar: 'ذهبي', hex: '#e8d7a8' },
  { id: 'sage', en: 'Sage', ar: 'مريمي', hex: '#c8d8c0' },
  { id: 'olive', en: 'Olive', ar: 'زيتوني', hex: '#d8d6b4' },
  { id: 'rose', en: 'Rose', ar: 'وردي', hex: '#e8cdbf' },
]
