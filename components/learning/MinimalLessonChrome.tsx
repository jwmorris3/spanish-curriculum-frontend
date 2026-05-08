'use client'

import { cn } from '@/lib/utils'
import { Settings, User } from 'lucide-react'

interface MinimalLessonChromeProps {
  onSettingsClick?: () => void
  onProfileClick?: () => void
  className?: string
}

export function MinimalLessonChrome({ 
  onSettingsClick, 
  onProfileClick,
  className 
}: MinimalLessonChromeProps) {
  return (
    <div className={cn('fixed top-0 right-0 p-3 md:p-4 z-50', className)}>
      <div className="flex items-center gap-2">
        <button
          onClick={onSettingsClick}
          className={cn(
            'w-10 h-10 rounded-full',
            'flex items-center justify-center',
            'bg-white/80 backdrop-blur-sm',
            'border border-gray-200',
            'shadow-sm hover:shadow-md',
            'transition-all duration-200',
            'hover:bg-eri-cream',
            'focus:outline-none focus:ring-2 focus:ring-eri-pink/50'
          )}
          aria-label="Settings"
        >
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
        
        <button
          onClick={onProfileClick}
          className={cn(
            'w-10 h-10 rounded-full',
            'flex items-center justify-center',
            'bg-white/80 backdrop-blur-sm',
            'border border-gray-200',
            'shadow-sm hover:shadow-md',
            'transition-all duration-200',
            'hover:bg-eri-cream',
            'focus:outline-none focus:ring-2 focus:ring-eri-pink/50'
          )}
          aria-label="Profile"
        >
          <User className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  )
}
