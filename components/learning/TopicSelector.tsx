'use client'

import { cn } from '@/lib/utils'
import { TopicCard } from './TopicCard'
import type { Topic } from '@/lib/types'

interface TopicSelectorProps {
  topics: Topic[]
  onSelectTopic: (topic: Topic | null) => void
  className?: string
}

// The "Something Else" creative option
const SOMETHING_ELSE_TOPIC: Topic = {
  id: 'something-else',
  name_en: 'Something Else',
  name_es: 'Algo más',
  description_en: 'Create your own idea',
  description_es: 'Crea tu propia idea',
  image_url: '',
  is_active: true
}

export function TopicSelector({ 
  topics, 
  onSelectTopic,
  className 
}: TopicSelectorProps) {
  // Take first 3 active topics and add "Something Else"
  const displayTopics = topics.slice(0, 3)
  
  return (
    <div className={cn('w-full', className)}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {displayTopics.map((topic) => (
          <TopicCard
            key={topic.id}
            nameEn={topic.name_en}
            nameEs={topic.name_es}
            imageUrl={topic.image_url}
            onSelect={() => onSelectTopic(topic)}
          />
        ))}
        
        {/* "Something Else" - creativity invitation */}
        <TopicCard
          nameEn={SOMETHING_ELSE_TOPIC.name_en}
          nameEs={SOMETHING_ELSE_TOPIC.name_es}
          isSpecial
          onSelect={() => onSelectTopic(null)} // null indicates free-form
        />
      </div>
    </div>
  )
}
