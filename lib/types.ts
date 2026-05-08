// Eri AI Tutor Expression Types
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

// Background Types
export interface Background {
  id: string
  context: string
  label: string
  image_url: string
  is_default: boolean
}

// Topic Types
export interface Topic {
  id: string
  name_en: string
  name_es: string
  description_en: string
  description_es: string
  image_url: string
  is_active: boolean
}

// Sticker Types
export interface Sticker {
  id: string
  theme_id: string
  name_en: string
  name_es: string
  image_url: string
  is_active: boolean
}

export interface StickerTheme {
  id: string
  name_en: string
  name_es: string
}
