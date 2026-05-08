'use client'

import { cn } from '@/lib/utils'
import type { EriExpression } from '@/lib/types'

interface EriPresenceProps {
  imageUrl: string | null
  expression: EriExpression
  isLoading?: boolean
  className?: string
}

export function EriPresence({ 
  imageUrl, 
  expression,
  isLoading,
  className 
}: EriPresenceProps) {
  return (
    <div 
      className={cn(
        'relative flex flex-col items-center justify-end',
        'transition-all duration-500',
        className
      )}
    >
      {/* Grounding shadow - makes Eri feel planted in the space */}
      <div 
        className={cn(
          'absolute bottom-0 w-32 md:w-48 lg:w-56 h-4 md:h-6',
          'bg-black/20 rounded-full blur-md',
          'transform scale-x-110',
          isLoading && 'opacity-0'
        )}
      />
      
      {/* Eri character image */}
      <div 
        className={cn(
          'relative transition-all duration-700 ease-out',
          'w-40 h-48 md:w-56 md:h-72 lg:w-72 lg:h-96',
          isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
        )}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`Eri looking ${expression}`}
            className="w-full h-full object-contain object-bottom drop-shadow-lg"
          />
        ) : (
          // Placeholder silhouette when loading
          <div className="w-full h-full bg-eri-pink/20 rounded-t-full animate-pulse" />
        )}
        
        {/* Warm ambient light on Eri */}
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-100/10 via-transparent to-transparent pointer-events-none" />
      </div>
    </div>
  )
}
