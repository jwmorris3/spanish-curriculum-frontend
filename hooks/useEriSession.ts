'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { EriSession } from '@/lib/eri-session'
import { startMicCapture, createAudioPlayer } from '@/lib/audio-utils'
import { SessionParams, SessionStatus } from '@/lib/types'

interface UseEriSessionReturn {
  status: SessionStatus
  eriTranscript: string
  startSession: (params: SessionParams) => Promise<void>
  endSession: () => void
  isMicActive: boolean
}

export function useEriSession(): UseEriSessionReturn {
  const [status, setStatus] = useState<SessionStatus>('idle')
  const [eriTranscript, setEriTranscript] = useState('')
  const [isMicActive, setIsMicActive] = useState(false)

  const sessionRef = useRef<EriSession | null>(null)
  const stopMicRef = useRef<(() => void) | null>(null)
  const audioPlayerRef = useRef<ReturnType<typeof createAudioPlayer> | null>(null)

  useEffect(() => {
    return () => {
      stopMicRef.current?.()
      audioPlayerRef.current?.stop()
      sessionRef.current?.disconnect()
    }
  }, [])

  const startSession = useCallback(async (params: SessionParams) => {
    const relayUrl = process.env.NEXT_PUBLIC_RELAY_URL
    if (!relayUrl) throw new Error('NEXT_PUBLIC_RELAY_URL is not set')

    const session = new EriSession()
    sessionRef.current = session

    session.setOnStatusChange(setStatus)
    session.setOnTranscript(setEriTranscript)

    const player = createAudioPlayer(24000)
    audioPlayerRef.current = player
    session.setOnAudioReceived((chunk) => player.playChunk(chunk))

    await session.connect(relayUrl)

    const { stop } = await startMicCapture((chunk) => session.sendAudio(chunk))
    stopMicRef.current = stop
    setIsMicActive(true)

    session.startSession(params)
  }, [])

  const endSession = useCallback(() => {
    sessionRef.current?.endSession()
    stopMicRef.current?.()
    audioPlayerRef.current?.stop()
    stopMicRef.current = null
    audioPlayerRef.current = null
    setIsMicActive(false)
    setStatus('idle')
    sessionRef.current?.disconnect()
    sessionRef.current = null
  }, [])

  return { status, eriTranscript, startSession, endSession, isMicActive }
}
