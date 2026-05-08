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
