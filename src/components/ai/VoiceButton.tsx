'use client'

import { useState } from 'react'
import { Mic, MicOff } from 'lucide-react'
import toast from 'react-hot-toast'

interface VoiceButtonProps {
  onTranscript: (text: string) => void
  language: 'te' | 'en' | 'hi'
  disabled?: boolean
}

interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

export default function VoiceButton({ onTranscript, language, disabled = false }: VoiceButtonProps) {
  const [recording, setRecording] = useState(false)

  const handleToggle = () => {
    if (disabled) return
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition

    if (!SpeechRec) {
      toast.error('Voice input requires a supported browser such as Chrome or Edge.')
      return
    }

    const recognition = new SpeechRec()
    recognition.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-IN'
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    setRecording(true)
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript
      if (transcript) onTranscript(transcript)
      setRecording(false)
    }
    recognition.onerror = () => {
      toast.error('Microphone unavailable or permission denied.')
      setRecording(false)
    }
    recognition.onend = () => {
      setRecording(false)
    }

    try {
      recognition.start()
    } catch {
      setRecording(false)
      toast.error('Could not start voice recognition.')
    }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={disabled}
      title={recording ? 'Listening...' : 'Voice input'}
      aria-label="Voice input"
      className={`p-3 rounded-ae-sm border transition-all ${
        recording
          ? 'bg-red-500/20 border-red-500 text-red-500 animate-pulse'
          : 'border-[var(--border-color)] text-[var(--text-secondary)] hover:border-brand-500'
      }`}
    >
      {recording ? <MicOff size={18} /> : <Mic size={18} />}
    </button>
  )
}
