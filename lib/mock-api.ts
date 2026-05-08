// Mock Express API functions
// These will be replaced with actual API calls to process.env.NEXT_PUBLIC_API_URL

export interface LearningSession {
  id: string
  studentId: string
  topicId: string
  startedAt: Date
  sentences: StorySentence[]
}

export interface StorySentence {
  id: string
  originalInput: string
  polishedSpanish: string
  englishMeaning: string
  createdAt: Date
}

export interface EriResponse {
  message_en: string
  message_es: string
  expression: string
  polishedSentence?: StorySentence
}

// Mock session storage (would be server-side in real implementation)
let mockSession: LearningSession | null = null

export async function startLearningSession(studentId: string, topicId: string): Promise<LearningSession> {
  // TODO: Replace with actual API call to ${process.env.NEXT_PUBLIC_API_URL}/sessions/start
  await simulateNetworkDelay()
  
  mockSession = {
    id: `session_${Date.now()}`,
    studentId,
    topicId,
    startedAt: new Date(),
    sentences: []
  }
  
  return mockSession
}

export async function submitSpokenIdea(sessionId: string, spokenText: string): Promise<EriResponse> {
  // TODO: Replace with actual API call to ${process.env.NEXT_PUBLIC_API_URL}/sessions/${sessionId}/speak
  // This would send audio to speech-to-text, then to AI for processing
  await simulateNetworkDelay(1500)
  
  // Mock AI response that gently improves the sentence
  const polished = polishSentence(spokenText)
  
  return {
    message_en: "That was a wonderful sentence! Let's add it to our story.",
    message_es: "¡Esa fue una oración maravillosa! Vamos a agregarla a nuestra historia.",
    expression: 'celebrating',
    polishedSentence: {
      id: `sentence_${Date.now()}`,
      originalInput: spokenText,
      polishedSpanish: polished.spanish,
      englishMeaning: polished.english,
      createdAt: new Date()
    }
  }
}

export async function getEriResponse(context: 'greeting' | 'topic_selected' | 'encouragement' | 'continue'): Promise<EriResponse> {
  // TODO: Replace with actual API call to ${process.env.NEXT_PUBLIC_API_URL}/eri/response
  await simulateNetworkDelay(500)
  
  const responses: Record<string, EriResponse> = {
    greeting: {
      message_en: "What should we imagine today?",
      message_es: "¿Qué imaginamos hoy?",
      expression: 'greeting'
    },
    topic_selected: {
      message_en: "I love that idea! Tell me one sentence about it.",
      message_es: "¡Me encanta esa idea! Dime una oración sobre eso.",
      expression: 'excited'
    },
    encouragement: {
      message_en: "You're doing a great job! Take your time.",
      message_es: "¡Lo estás haciendo muy bien! Tómate tu tiempo.",
      expression: 'celebrating'
    },
    continue: {
      message_en: "What happens next in our story?",
      message_es: "¿Qué pasa después en nuestra historia?",
      expression: 'curious'
    }
  }
  
  return responses[context] || responses.greeting
}

export async function saveStorySentence(sessionId: string, sentence: StorySentence): Promise<void> {
  // TODO: Replace with actual API call to ${process.env.NEXT_PUBLIC_API_URL}/sessions/${sessionId}/sentences
  await simulateNetworkDelay(300)
  
  if (mockSession) {
    mockSession.sentences.push(sentence)
  }
}

// Helper functions
function simulateNetworkDelay(ms: number = 800): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function polishSentence(input: string): { spanish: string; english: string } {
  // Mock sentence polishing - in reality this would be done by AI
  const mockPolishes: Record<string, { spanish: string; english: string }> = {
    'el gato corre rapido': {
      spanish: 'El gato corre rápido.',
      english: 'The cat runs fast.'
    },
    'la nina tiene un perro': {
      spanish: 'La niña tiene un perro.',
      english: 'The girl has a dog.'
    },
    'el sol es amarillo': {
      spanish: 'El sol es amarillo.',
      english: 'The sun is yellow.'
    }
  }
  
  const normalized = input.toLowerCase().trim()
  
  if (mockPolishes[normalized]) {
    return mockPolishes[normalized]
  }
  
  // Default polishing: capitalize first letter, add period, provide generic translation
  const capitalized = input.charAt(0).toUpperCase() + input.slice(1)
  const withPeriod = capitalized.endsWith('.') ? capitalized : `${capitalized}.`
  
  return {
    spanish: withPeriod,
    english: '(Your wonderful idea)'
  }
}
