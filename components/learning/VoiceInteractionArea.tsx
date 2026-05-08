'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { AudioButton } from './AudioButton'
import { Mic, MicOff } from 'lucide-react'

interface VoiceInteractionAreaProps {
  isListening: boolean
  onStartListening: () => void
  onStopListening: () => void
  // Developer placeholder for mock input
  onMockSubmit?: (text: string) => void
  showMockInput?: boolean
  className?: string
}

export function VoiceInteractionArea({ 
  isListening,
  onStartListening,
  onStopListening,
  onMockSubmit,
  showMockInput = true,
  className 
}: VoiceInteractionAreaProps) {
  const [mockText, setMockText] = useState('')

  const instructionEn = isListening 
    ? "Eri is listening..." 
    : "Press the microphone and tell Eri your idea."
  
  const instructionEs = isListening 
    ? "Eri está escuchando..." 
    : "Presiona el micrófono y cuéntale a Eri tu idea."

  const handleMockSubmit = () => {
    if (mockText.trim() && onMockSubmit) {
      onMockSubmit(mockText.trim())
      setMockText('')
    }
  }

  return (
    <div className={cn('flex flex-col items-center gap-4', className)}>
      {/* Instruction text */}
      <div className="text-center">
        <p className="text-lg md:text-xl font-medium text-gray-800 mb-1">
          {instructionEs}
        </p>
        <p className="text-sm text-gray-500">
          {instructionEn}
        </p>
        <div className="mt-2 flex justify-center">
          <AudioButton 
            textEn={instructionEn} 
            textEs={instructionEs} 
            language="es"
            size="sm"
          />
        </div>
      </div>

      {/* Large microphone button */}
      <button
        onClick={isListening ? onStopListening : onStartListening}
        className={cn(
          'w-24 h-24 md:w-28 md:h-28 rounded-full',
          'flex items-center justify-center',
          'transition-all duration-300 transform',
          'focus:outline-none focus:ring-4 focus:ring-eri-pink/50',
          isListening 
            ? 'bg-eri-coral scale-110 shadow-xl shadow-eri-coral/40 animate-pulse' 
            : 'bg-eri-pink hover:bg-eri-coral hover:scale-105 shadow-lg shadow-eri-pink/30',
        )}
        aria-label={isListening ? 'Stop listening' : 'Start listening'}
      >
        {isListening ? (
          <MicOff className="w-10 h-10 md:w-12 md:h-12 text-white" />
        ) : (
          <Mic className="w-10 h-10 md:w-12 md:h-12 text-white" />
        )}
      </button>

      {/* Listening indicator */}
      {isListening && (
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-eri-coral rounded-full animate-ping" />
          <span className="w-2 h-2 bg-eri-coral rounded-full animate-ping delay-75" />
          <span className="w-2 h-2 bg-eri-coral rounded-full animate-ping delay-150" />
        </div>
      )}

      {/* Developer placeholder: text input for testing */}
      {showMockInput && !isListening && (
        <div className="w-full max-w-sm mt-4 p-3 bg-amber-50/80 rounded-lg border border-amber-200">
          <p className="text-xs text-amber-700 mb-2 font-medium">
            Developer Placeholder: Type to simulate speech
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={mockText}
              onChange={(e) => setMockText(e.target.value)}
              placeholder="el gato corre rapido"
              className="flex-1 px-3 py-2 text-sm border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eri-pink/50"
              onKeyDown={(e) => e.key === 'Enter' && handleMockSubmit()}
            />
            <button
              onClick={handleMockSubmit}
              disabled={!mockText.trim()}
              className="px-4 py-2 text-sm font-medium bg-eri-coral text-white rounded-lg hover:bg-eri-coral/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
