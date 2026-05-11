import { SessionParams, SessionStatus } from './types'

type StatusCallback = (status: SessionStatus) => void
type TranscriptCallback = (text: string) => void
type AudioChunkCallback = (chunk: ArrayBuffer) => void

export class EriSession {
  private ws: WebSocket | null = null
  private onStatusChange: StatusCallback = () => {}
  private onTranscript: TranscriptCallback = () => {}
  private onAudioReceived: AudioChunkCallback = () => {}

  setOnStatusChange(cb: StatusCallback) { this.onStatusChange = cb }
  setOnTranscript(cb: TranscriptCallback) { this.onTranscript = cb }
  setOnAudioReceived(cb: AudioChunkCallback) { this.onAudioReceived = cb }

  connect(relayUrl: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.onStatusChange('connecting')
      const ws = new WebSocket(relayUrl)
      ws.binaryType = 'arraybuffer'
      this.ws = ws

      ws.onopen = () => {
        this.onStatusChange('idle')
        resolve()
      }

      ws.onerror = () => {
        this.onStatusChange('error')
        reject(new Error('WebSocket connection failed'))
      }

      ws.onclose = () => {
        this.onStatusChange('idle')
        this.ws = null
      }

      ws.onmessage = (event) => {
        if (event.data instanceof ArrayBuffer) {
          this.onAudioReceived(event.data)
          return
        }

        let msg: Record<string, unknown>
        try {
          msg = JSON.parse(event.data as string)
        } catch {
          return
        }

        if (msg.type === 'transcript' && typeof msg.text === 'string') {
          this.onTranscript(msg.text)
        }

        if (msg.type === 'input_audio_buffer.speech_started') {
          this.onStatusChange('listening')
        }

        if (msg.type === 'response.created') {
          this.onStatusChange('speaking')
        }

        if (msg.type === 'response.done') {
          this.onStatusChange('listening')
        }

        if (msg.type === 'response.audio.delta' && typeof msg.delta === 'string') {
          const binary = atob(msg.delta)
          const bytes = new Uint8Array(binary.length)
          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i)
          }
          this.onAudioReceived(bytes.buffer)
        }

        if (msg.type === 'error') {
          this.onStatusChange('error')
        }
      }
    })
  }

  startSession(params: SessionParams) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return
    this.ws.send(JSON.stringify({ type: 'session_start', ...params }))
  }

  endSession() {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return
    this.ws.send(JSON.stringify({ type: 'session_end' }))
  }

  sendAudio(chunk: ArrayBuffer) {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return
    const bytes = new Uint8Array(chunk)
    let binary = ''
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i])
    }
    const base64 = btoa(binary)
    this.ws.send(JSON.stringify({ type: 'audio_chunk', audio: base64 }))
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN
  }
}
