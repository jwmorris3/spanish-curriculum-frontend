'use client'

import { cn } from '@/lib/utils'
import { AudioButton } from './AudioButton'

interface EriDialoguePanelProps {
  messageEn: string
  messageEs: string
  isVisible?: boolean
  className?: string
}

export function EriDialoguePanel({ 
  messageEn, 
  messageEs, 
  isVisible = true,
  className 
}: EriDialoguePanelProps) {
  if (!isVisible) return null

  return (
    <div 
      className={cn(
        'relative max-w-sm',
        'bg-eri-cream/95 backdrop-blur-sm',
        'rounded-2xl rounded-bl-sm',
        'border border-eri-pink/30',
        'shadow-lg shadow-black/10',
        'p-4 md:p-5',
        'animate-in fade-in slide-in-from-left-2 duration-500',
        className
      )}
    >
      {/* Speech bubble tail */}
      <div className="absolute -left-2 bottom-3 w-4 h-4 bg-eri-cream/95 border-l border-b border-eri-pink/30 transform rotate-45" />
      
      {/* Spanish message (primary) */}
      <p className="text-lg md:text-xl font-medium text-gray-800 leading-relaxed mb-2">
        {messageEs}
      </p>
      
      {/* English message (secondary) */}
      <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-3">
        {messageEn}
      </p>
      
      {/* Audio button */}
      <div className="flex justify-end">
        <AudioButton 
          textEn={messageEn} 
          textEs={messageEs} 
          language="es"
          size="sm"
        />
      </div>
    </div>
  )
}
