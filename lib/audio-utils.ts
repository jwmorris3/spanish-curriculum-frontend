// Starts mic capture. Returns AudioContext and a stop function.
// Fires onAudioChunk with each PCM16-encoded chunk from the mic.
export async function startMicCapture(
  onAudioChunk: (chunk: ArrayBuffer) => void
): Promise<{ audioContext: AudioContext; stream: MediaStream; stop: () => void }> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false })
  const audioContext = new AudioContext({ sampleRate: 24000 })
  const source = audioContext.createMediaStreamSource(stream)

  // ScriptProcessorNode gives us raw float32 PCM from the mic.
  // bufferSize 4096 balances latency and chunk frequency.
  const processor = audioContext.createScriptProcessor(4096, 1, 1)

  processor.onaudioprocess = (e) => {
    const float32 = e.inputBuffer.getChannelData(0)
    const pcm16 = encodePCM16(float32)
    onAudioChunk(pcm16)
  }

  source.connect(processor)
  processor.connect(audioContext.destination)

  const stop = () => {
    processor.disconnect()
    source.disconnect()
    stream.getTracks().forEach((t) => t.stop())
    audioContext.close()
  }

  return { audioContext, stream, stop }
}

// Converts Web Audio API float32 samples (-1 to 1) into a PCM16 ArrayBuffer.
export function encodePCM16(float32Array: Float32Array): ArrayBuffer {
  const buffer = new ArrayBuffer(float32Array.length * 2)
  const view = new DataView(buffer)
  for (let i = 0; i < float32Array.length; i++) {
    const sample = Math.max(-1, Math.min(1, float32Array[i]))
    view.setInt16(i * 2, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true)
  }
  return buffer
}

// Creates a queue-based audio player for streaming PCM16 chunks.
// Schedules each chunk immediately after the previous to avoid gaps.
export function createAudioPlayer(sampleRate = 24000) {
  const audioContext = new AudioContext({ sampleRate })
  let nextStartTime = audioContext.currentTime

  function playChunk(pcm16: ArrayBuffer) {
    const int16 = new Int16Array(pcm16)
    const float32 = new Float32Array(int16.length)
    for (let i = 0; i < int16.length; i++) {
      float32[i] = int16[i] / (int16[i] < 0 ? 0x8000 : 0x7fff)
    }

    const audioBuffer = audioContext.createBuffer(1, float32.length, sampleRate)
    audioBuffer.copyToChannel(float32, 0)

    const source = audioContext.createBufferSource()
    source.buffer = audioBuffer
    source.connect(audioContext.destination)

    const startAt = Math.max(audioContext.currentTime, nextStartTime)
    source.start(startAt)
    nextStartTime = startAt + audioBuffer.duration
  }

  function stop() {
    audioContext.close()
  }

  return { playChunk, stop }
}
