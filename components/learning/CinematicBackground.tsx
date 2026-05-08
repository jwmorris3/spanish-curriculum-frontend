'use client'

import { cn } from '@/lib/utils'

interface CinematicBackgroundProps {
  imageUrl: string | null
  isLoading?: boolean
  children: React.ReactNode
}

export function CinematicBackground({ 
  imageUrl, 
  isLoading,
  children 
}: CinematicBackgroundProps) {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className={cn(
          'absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000',
          isLoading ? 'opacity-0' : 'opacity-100'
        )}
        style={{ 
          backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
          backgroundColor: '#FDF6EC' // eri-cream fallback
        }}
      />
      
      {/* Warm overlay for readability - subtle, preserves room feeling */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />
      
      {/* Bottom gradient for grounding */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/30 to-transparent" />
      
      {/* Warm light effect from top-left (window simulation) */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-amber-100/10 to-transparent pointer-events-none" />
      
      {/* Content Layer */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  )
}
