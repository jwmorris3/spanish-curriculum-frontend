'use client'

import { cn } from '@/lib/utils'
import { StorySentence } from './StorySentence'
import { TopicSelector } from './TopicSelector'
import { VoiceInteractionArea } from './VoiceInteractionArea'
import type { Topic } from '@/lib/types'
import type { StorySentence as StorySentenceType } from '@/lib/mock-api'

export type BoardState = 'topic_selection' | 'speaking_prompt' | 'listening' | 'sentence_created' | 'story_growing'

interface StoryBoardProps {
  state: BoardState
  topics: Topic[]
  selectedTopic: Topic | null
  sentences: StorySentenceType[]
  latestSentence: StorySentenceType | null
  isListening: boolean
  onSelectTopic: (topic: Topic | null) => void
  onStartListening: () => void
  onStopListening: () => void
  onMockSubmit: (text: string) => void
  onContinue: () => void
  className?: string
}

export function StoryBoard({
  state,
  topics,
  selectedTopic,
  sentences,
  latestSentence,
  isListening,
  onSelectTopic,
  onStartListening,
  onStopListening,
  onMockSubmit,
  onContinue,
  className
}: StoryBoardProps) {
  return (
    <div 
      className={cn(
        'relative w-full max-w-2xl',
        'bg-eri-cream/95 backdrop-blur-sm',
        'rounded-2xl',
        'border-4 border-amber-800/20',
        'shadow-2xl shadow-black/20',
        'overflow-hidden',
        className
      )}
    >
      {/* Whiteboard frame effect */}
      <div className="absolute inset-0 border-8 border-amber-900/10 rounded-xl pointer-events-none" />
      
      {/* Board header */}
      <div className="px-4 py-3 md:px-6 md:py-4 border-b border-amber-800/10 bg-gradient-to-r from-amber-50/50 to-transparent">
        <h2 className="text-lg md:text-xl font-semibold text-gray-700">
          {state === 'topic_selection' && 'Choose Your Story'}
          {state === 'speaking_prompt' && (selectedTopic?.name_es || 'Tu Idea')}
          {state === 'listening' && 'Listening...'}
          {state === 'sentence_created' && 'Great Job!'}
          {state === 'story_growing' && 'Our Story'}
        </h2>
      </div>
      
      {/* Board content */}
      <div className="p-4 md:p-6 min-h-[300px] md:min-h-[400px]">
        {/* Topic Selection State */}
        {state === 'topic_selection' && (
          <TopicSelector 
            topics={topics} 
            onSelectTopic={onSelectTopic}
          />
        )}
        
        {/* Speaking Prompt State */}
        {(state === 'speaking_prompt' || state === 'listening') && (
          <div className="flex flex-col items-center justify-center h-full py-6">
            {selectedTopic && (
              <div className="mb-6 text-center">
                <p className="text-lg text-gray-600">
                  Topic: <span className="font-semibold text-eri-coral">{selectedTopic.name_es}</span>
                </p>
              </div>
            )}
            <VoiceInteractionArea
              isListening={isListening}
              onStartListening={onStartListening}
              onStopListening={onStopListening}
              onMockSubmit={onMockSubmit}
              showMockInput={state === 'speaking_prompt'}
            />
          </div>
        )}
        
        {/* Sentence Created State */}
        {state === 'sentence_created' && latestSentence && (
          <div className="flex flex-col items-center gap-6 py-4">
            <div className="w-full max-w-md p-4 bg-green-50/50 rounded-xl border border-green-200">
              <p className="text-xl md:text-2xl font-semibold text-gray-800 text-center mb-2">
                {latestSentence.polishedSpanish}
              </p>
              <p className="text-base text-gray-500 text-center">
                {latestSentence.englishMeaning}
              </p>
              <div className="flex justify-center mt-3">
                <AudioButton 
                  textEn={latestSentence.englishMeaning} 
                  textEs={latestSentence.polishedSpanish} 
                  language="es"
                  size="md"
                />
              </div>
            </div>
            
            <button
              onClick={onContinue}
              className={cn(
                'px-8 py-3 text-lg font-semibold',
                'bg-eri-coral text-white rounded-xl',
                'hover:bg-eri-coral/90 transition-colors',
                'shadow-lg shadow-eri-coral/30',
                'focus:outline-none focus:ring-4 focus:ring-eri-pink/50'
              )}
            >
              Continue Our Story
            </button>
          </div>
        )}
        
        {/* Story Growing State */}
        {state === 'story_growing' && (
          <div className="flex flex-col gap-2">
            {sentences.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                Your story will appear here...
              </p>
            ) : (
              <>
                <div className="space-y-1 mb-4">
                  {sentences.map((sentence, index) => (
                    <StorySentence
                      key={sentence.id}
                      spanishText={sentence.polishedSpanish}
                      englishText={sentence.englishMeaning}
                      index={index}
                      isLatest={index === sentences.length - 1}
                    />
                  ))}
                </div>
                
                {/* Continue adding to story */}
                <div className="pt-4 border-t border-gray-200">
                  <VoiceInteractionArea
                    isListening={isListening}
                    onStartListening={onStartListening}
                    onStopListening={onStopListening}
                    onMockSubmit={onMockSubmit}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
