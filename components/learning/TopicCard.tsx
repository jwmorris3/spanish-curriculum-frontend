'use client'

import { cn } from '@/lib/utils'
import { AudioButton } from './AudioButton'
import { Sparkles } from 'lucide-react'

interface TopicCardProps {
  nameEn: string
  nameEs: string
  imageUrl?: string | null
  isSpecial?: boolean // For "Something Else" option
  onSelect: () => void
  className?: string
}

export function TopicCard({ 
  nameEn, 
  nameEs, 
  imageUrl,
  isSpecial,
  onSelect,
  className 
}: TopicCardProps) {
  return (
    <div 
      className={cn(
        'group relative flex flex-col items-center',
        'bg-eri-cream/90 backdrop-blur-sm',
        'rounded-xl overflow-hidden',
        'border-2 transition-all duration-300',
        isSpecial 
          ? 'border-eri-coral/40 hover:border-eri-coral' 
          : 'border-eri-pink/30 hover:border-eri-pink',
        'shadow-md hover:shadow-xl hover:shadow-eri-pink/20',
        'cursor-pointer',
        'transform hover:scale-105 active:scale-100',
        className
      )}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect()}
    >
      {/* Image area */}
      <div className="relative w-full aspect-square overflow-hidden bg-eri-pink/10">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={nameEn}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {isSpecial ? (
              <Sparkles className="w-12 h-12 text-eri-coral/60" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-eri-pink/30 animate-pulse" />
            )}
          </div>
        )}
        
        {/* Warm overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-eri-coral/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      
      {/* Text content */}
      <div className="w-full p-3 md:p-4 flex flex-col items-center gap-1">
        {/* Spanish name (primary) */}
        <p className="text-base md:text-lg font-semibold text-gray-800 text-center leading-tight">
          {nameEs}
        </p>
        
        {/* English name (secondary) */}
        <p className="text-xs md:text-sm text-gray-500 text-center">
          {nameEn}
        </p>
        
        {/* Audio button - stop propagation so it doesn't trigger card selection */}
        <div 
          className="mt-2"
          onClick={(e) => e.stopPropagation()}
        >
          <AudioButton 
            textEn={nameEn} 
            textEs={nameEs} 
            language="es"
            size="sm"
          />
        </div>
      </div>
      
      {/* Special indicator for "Something Else" */}
      {isSpecial && (
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 text-xs font-medium bg-eri-coral/20 text-eri-coral rounded-full">
            Creative
          </span>
        </div>
      )}
    </div>
  )
}
