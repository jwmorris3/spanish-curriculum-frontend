'use client'

import { cn } from '@/lib/utils'
import { AudioButton } from './AudioButton'

interface StorySentenceProps {
  spanishText: string
  englishText: string
  index: number
  isLatest?: boolean
  className?: string
}

export function StorySentence({ 
  spanishText, 
  englishText, 
  index,
  isLatest,
  className 
}: StorySentenceProps) {
  return (
    <div 
      className={cn(
        'flex items-start gap-3 p-3 rounded-lg transition-all duration-500',
        isLatest && 'bg-eri-pink/10 animate-in fade-in slide-in-from-bottom-2',
        className
      )}
    >
      {/* Sentence number */}
      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-eri-coral/20 text-eri-coral text-sm font-semibold">
        {index + 1}
      </span>
      
      {/* Sentence content */}
      <div className="flex-1 min-w-0">
        <p className="text-base md:text-lg font-medium text-gray-800 leading-relaxed">
          {spanishText}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">
          {englishText}
        </p>
      </div>
      
      {/* Audio button */}
      <AudioButton 
        textEn={englishText} 
        textEs={spanishText} 
        language="es"
        size="sm"
      />
    </div>
  )
}
