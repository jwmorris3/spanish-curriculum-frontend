'use client'

import { useState, useCallback } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AudioButtonProps {
  textEn: string
  textEs: string
  language?: 'en' | 'es'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function AudioButton({ 
  textEn, 
  textEs, 
  language = 'es',
  size = 'md',
  className 
}: AudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel()
    
    const text = language === 'es' ? textEs : textEn
    const utterance = new SpeechSynthesisUtterance(text)
    
    // Set language for proper pronunciation
    utterance.lang = language === 'es' ? 'es-ES' : 'en-US'
    utterance.rate = 0.85 // Slightly slower for children
    utterance.pitch = 1.1 // Slightly higher pitch, warmer tone
    
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    
    window.speechSynthesis.speak(utterance)
  }, [textEn, textEs, language])

  const stop = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [])

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }

  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 22
  }

  return (
    <button
      onClick={isSpeaking ? stop : speak}
      className={cn(
        'rounded-full flex items-center justify-center transition-all duration-200',
        'bg-eri-cream/80 hover:bg-eri-pink/30 active:bg-eri-pink/50',
        'border border-eri-pink/30 hover:border-eri-pink/50',
        'shadow-sm hover:shadow-md',
        'focus:outline-none focus:ring-2 focus:ring-eri-pink/50 focus:ring-offset-2',
        isSpeaking && 'bg-eri-pink/40 border-eri-coral/50 animate-pulse',
        sizeClasses[size],
        className
      )}
      aria-label={isSpeaking ? 'Stop speaking' : `Listen to ${language === 'es' ? 'Spanish' : 'English'}`}
    >
      {isSpeaking ? (
        <VolumeX size={iconSizes[size]} className="text-eri-coral" />
      ) : (
        <Volume2 size={iconSizes[size]} className="text-eri-coral/80" />
      )}
    </button>
  )
}
