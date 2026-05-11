export type EriExpression =
  | 'greeting'
  | 'thinking'
  | 'curious'
  | 'eureka'
  | 'prompting'
  | 'celebrating'
  | 'excited'

export interface EriExpressionRow {
  id: string
  expression_key: EriExpression
  label: string
  image_url: string
}

export interface Background {
  id: string
  context: string
  label: string
  image_url: string
  is_default: boolean
}

export interface Topic {
  id: string
  name_en: string
  name_es: string
  description_en: string
  description_es: string
  image_url: string
  is_active: boolean
}

export interface StickerTheme {
  id: string
  name_en: string
  name_es: string
}

export interface Sticker {
  id: string
  theme_id: string
  name_en: string
  name_es: string
  image_url: string
  is_active: boolean
}

export interface StudentSticker {
  id: string
  student_id: string
  sticker_id: string
  trigger_event_id: string
  earned_at: string
}

export interface AIResponse {
  message: string
  eriExpression: EriExpression
  [key: string]: unknown
}

export type LanguageMode = 'bilingual' | 'immersion'

export type SessionStatus = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error'

export interface SessionParams {
  adventureId: string
  studentId: string
  studentName: string
  adventureTitle: string
  sentencesSoFar: string[]
  currentKeyWord: string
  languageMode: LanguageMode
}

export interface Session {
  id: string
  student_id: string
  adventure_id: string
  language_mode: LanguageMode
  started_at: string
  ended_at: string | null
  created_at: string
}

export interface Transcript {
  id: string
  session_id: string
  speaker: 'eri' | 'student'
  content: string
  created_at: string
}

export interface AdventureSentence {
  id: string
  session_id: string
  adventure_id: string
  student_id: string
  sentence_text: string
  sentence_index: number
  created_at: string
}
