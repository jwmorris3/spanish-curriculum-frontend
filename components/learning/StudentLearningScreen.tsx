'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { Topic, Background, EriExpressionRow, EriExpression } from '@/lib/types'
import { 
  startLearningSession, 
  submitSpokenIdea, 
  getEriResponse,
  saveStorySentence,
  type StorySentence as StorySentenceType,
  type EriResponse
} from '@/lib/mock-api'

import { CinematicBackground } from './CinematicBackground'
import { EriPresence } from './EriPresence'
import { EriDialoguePanel } from './EriDialoguePanel'
import { StoryBoard, type BoardState } from './StoryBoard'
import { MinimalLessonChrome } from './MinimalLessonChrome'

interface LearningAssets {
  background: Background | null
  eriExpression: EriExpressionRow | null
  topics: Topic[]
}

export function StudentLearningScreen() {
  // Asset loading state
  const [assets, setAssets] = useState<LearningAssets>({
    background: null,
    eriExpression: null,
    topics: []
  })
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  // Learning session state
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [boardState, setBoardState] = useState<BoardState>('topic_selection')
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
  const [sentences, setSentences] = useState<StorySentenceType[]>([])
  const [latestSentence, setLatestSentence] = useState<StorySentenceType | null>(null)
  const [isListening, setIsListening] = useState(false)

  // Eri dialogue state
  const [eriMessage, setEriMessage] = useState<EriResponse>({
    message_en: "What should we imagine today?",
    message_es: "¿Qué imaginamos hoy?",
    expression: 'greeting'
  })
  const [currentExpression, setCurrentExpression] = useState<EriExpression>('greeting')
  const [currentEriImage, setCurrentEriImage] = useState<string | null>(null)

  // Load assets from Supabase
  useEffect(() => {
    async function loadAssets() {
      try {
        setIsLoading(true)
        setLoadError(null)

        // Fetch all assets in parallel
        const [backgroundResult, eriResult, topicsResult] = await Promise.all([
          supabase
            .from('backgrounds')
            .select('*')
            .eq('is_default', true)
            .single(),
          supabase
            .from('eri_expressions')
            .select('*')
            .eq('expression_key', 'greeting')
            .single(),
          supabase
            .from('topics')
            .select('*')
            .eq('is_active', true)
            .limit(4)
        ])

        // Check for errors
        if (backgroundResult.error) {
          console.log('[v0] Background fetch error:', backgroundResult.error)
        }
        if (eriResult.error) {
          console.log('[v0] Eri expression fetch error:', eriResult.error)
        }
        if (topicsResult.error) {
          console.log('[v0] Topics fetch error:', topicsResult.error)
        }

        setAssets({
          background: backgroundResult.data || null,
          eriExpression: eriResult.data || null,
          topics: topicsResult.data || []
        })

        if (eriResult.data) {
          setCurrentEriImage(eriResult.data.image_url)
        }

      } catch (error) {
        console.log('[v0] Asset loading error:', error)
        setLoadError('Unable to load learning room')
      } finally {
        setIsLoading(false)
      }
    }

    loadAssets()
  }, [])

  // Fetch Eri expression image when expression changes
  useEffect(() => {
    async function fetchEriImage() {
      if (!currentExpression) return

      const { data, error } = await supabase
        .from('eri_expressions')
        .select('image_url')
        .eq('expression_key', currentExpression)
        .single()

      if (!error && data) {
        setCurrentEriImage(data.image_url)
      }
    }

    fetchEriImage()
  }, [currentExpression])

  // Handle topic selection
  const handleSelectTopic = useCallback(async (topic: Topic | null) => {
    setSelectedTopic(topic)
    setBoardState('speaking_prompt')

    // Start a learning session
    const session = await startLearningSession('mock-student-id', topic?.id || 'free-form')
    setSessionId(session.id)

    // Get Eri's response
    const response = await getEriResponse('topic_selected')
    setEriMessage(response)
    setCurrentExpression(response.expression as EriExpression)
  }, [])

  // Handle voice interaction
  const handleStartListening = useCallback(() => {
    setIsListening(true)
    setBoardState('listening')
  }, [])

  const handleStopListening = useCallback(() => {
    setIsListening(false)
    setBoardState('speaking_prompt')
  }, [])

  // Handle mock speech submission
  const handleMockSubmit = useCallback(async (text: string) => {
    if (!sessionId) return

    setIsListening(false)
    setBoardState('listening') // Show processing state

    // Submit to mock API
    const response = await submitSpokenIdea(sessionId, text)
    
    if (response.polishedSentence) {
      setLatestSentence(response.polishedSentence)
      await saveStorySentence(sessionId, response.polishedSentence)
    }

    setEriMessage(response)
    setCurrentExpression(response.expression as EriExpression)
    setBoardState('sentence_created')
  }, [sessionId])

  // Handle continuing the story
  const handleContinue = useCallback(async () => {
    if (latestSentence) {
      setSentences(prev => [...prev, latestSentence])
      setLatestSentence(null)
    }

    const response = await getEriResponse('continue')
    setEriMessage(response)
    setCurrentExpression(response.expression as EriExpression)
    setBoardState('story_growing')
  }, [latestSentence])

  // Loading state - warm and calm
  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-eri-cream flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-eri-pink/30 animate-pulse" />
          <p className="text-lg text-gray-600">Eri is preparing the room...</p>
          <p className="text-sm text-gray-400 mt-1">Eri está preparando la sala...</p>
        </div>
      </div>
    )
  }

  // Error state - gentle fallback
  if (loadError) {
    return (
      <div className="fixed inset-0 bg-eri-cream flex items-center justify-center">
        <div className="text-center max-w-sm px-6">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-eri-pink/20 flex items-center justify-center">
            <span className="text-3xl">🏠</span>
          </div>
          <p className="text-xl text-gray-700 mb-2">Eri is getting the room ready.</p>
          <p className="text-base text-gray-500">Please come back in a moment.</p>
        </div>
      </div>
    )
  }

  return (
    <CinematicBackground 
      imageUrl={assets.background?.image_url || null}
      isLoading={isLoading}
    >
      {/* Minimal chrome - settings & profile */}
      <MinimalLessonChrome />

      {/* Main learning area */}
      <div className="w-full h-full flex flex-col md:flex-row items-end md:items-stretch p-4 md:p-6 lg:p-8">
        
        {/* Left side: Eri */}
        <div className="w-full md:w-1/3 lg:w-2/5 flex flex-col items-center md:items-start justify-end md:justify-end order-2 md:order-1">
          {/* Eri dialogue panel - positioned above Eri */}
          <EriDialoguePanel
            messageEn={eriMessage.message_en}
            messageEs={eriMessage.message_es}
            className="mb-4 ml-0 md:ml-8 lg:ml-12"
          />
          
          {/* Eri character - grounded at bottom */}
          <EriPresence
            imageUrl={currentEriImage}
            expression={currentExpression}
            isLoading={isLoading}
          />
        </div>

        {/* Right side: Story Board */}
        <div className="w-full md:w-2/3 lg:w-3/5 flex items-center justify-center md:justify-end order-1 md:order-2 mb-4 md:mb-0 md:pr-4 lg:pr-8">
          <StoryBoard
            state={boardState}
            topics={assets.topics}
            selectedTopic={selectedTopic}
            sentences={sentences}
            latestSentence={latestSentence}
            isListening={isListening}
            onSelectTopic={handleSelectTopic}
            onStartListening={handleStartListening}
            onStopListening={handleStopListening}
            onMockSubmit={handleMockSubmit}
            onContinue={handleContinue}
          />
        </div>
      </div>
    </CinematicBackground>
  )
}
