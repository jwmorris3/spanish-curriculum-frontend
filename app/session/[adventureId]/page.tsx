'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useEriSession } from '@/hooks/useEriSession'
import { supabase } from '@/lib/supabase'
import type { SessionParams } from '@/lib/types'

export default function AdventureWorkspacePage() {
  const params = useParams<{ adventureId: string }>()
  const { status, eriTranscript, startSession, endSession, isMicActive } = useEriSession()
  const [sessionParams, setSessionParams] = useState<SessionParams | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadAdventure() {
      const { data, error } = await supabase
        .from('adventures')
        .select('id, title, key_word')
        .eq('id', params.adventureId)
        .single()

      if (error || !data) {
        setError('Adventure not found')
        setLoading(false)
        return
      }

      setSessionParams({
        adventureId: data.id,
        adventureTitle: data.title,
        currentKeyWord: data.key_word ?? '',
        studentId: 'placeholder-student-id',
        studentName: 'Olivia',
        sentencesSoFar: [],
        languageMode: 'bilingual',
      })
      setLoading(false)
    }

    loadAdventure()
  }, [params.adventureId])

  if (loading) return <div className="p-8 text-center">Loading adventure...</div>
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-semibold text-amber-900">
        {sessionParams?.adventureTitle ?? 'Adventure'}
      </h1>

      <div className="bg-white rounded-2xl shadow p-6 max-w-lg w-full text-center">
        <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Eri says</p>
        <p className="text-lg text-gray-800 min-h-[3rem]">
          {eriTranscript || '...'}
        </p>
      </div>

      <div className="text-sm text-gray-500">Status: <strong>{status}</strong></div>

      {!isMicActive ? (
        <button
          onClick={() => sessionParams && startSession(sessionParams)}
          className="bg-green-600 text-white rounded-full px-8 py-4 text-lg font-medium hover:bg-green-700 transition"
        >
          Start Session with Eri
        </button>
      ) : (
        <button
          onClick={endSession}
          className="bg-red-500 text-white rounded-full px-8 py-4 text-lg font-medium hover:bg-red-600 transition"
        >
          End Session
        </button>
      )}
    </div>
  )
}
