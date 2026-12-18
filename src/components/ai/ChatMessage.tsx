'use client'

import { useState } from 'react'
import { Copy, Check, Volume2, ExternalLink } from 'lucide-react'
import toast from 'react-hot-toast'

interface ChatMessageProps {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  language?: 'te' | 'en' | 'hi'
  sources?: Array<{ title: string; url: string | null }>
}

export default function ChatMessage({
  role,
  content,
  timestamp,
  language = 'te',
  sources = [],
}: ChatMessageProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(content).catch(() => {})
    setCopied(true)
    toast.success('Copied to clipboard')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      toast.error('Text-to-speech not supported in this browser')
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(content)
    utterance.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-IN'
    window.speechSynthesis.speak(utterance)
  }

  const isUser = role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-ae p-4 ${
          isUser
            ? 'bg-linear-to-br from-brand-600 to-brand-800 text-white shadow-ae-glow'
            : 'card-ae bg-[var(--bg-card)] border-[var(--border-color)]'
        }`}
      >
        {!isUser && (
          <div className="flex items-center justify-between gap-4 mb-2">
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400">
              AE Assistant
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleSpeak}
                className="p-1 rounded hover:bg-brand-500/10 text-[var(--text-muted)]"
                aria-label="Listen to response"
                title="Listen"
              >
                <Volume2 size={14} />
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="p-1 rounded hover:bg-brand-500/10 text-[var(--text-muted)]"
                aria-label="Copy response"
                title="Copy"
              >
                {copied ? <Check size={14} className="text-brand-500" /> : <Copy size={14} />}
              </button>
            </div>
          </div>
        )}

        <p className="text-sm whitespace-pre-wrap leading-relaxed">{content}</p>

        {sources && sources.length > 0 && (
          <div className="mt-3 pt-2 border-t border-[var(--border-color)] space-y-1">
            <div className="text-[11px] font-semibold text-[var(--text-muted)]">Sources:</div>
            {sources.map((src, i) => (
              <div key={i} className="text-xs flex items-center gap-1 text-brand-600 dark:text-brand-400">
                <span>&bull; {src.title}</span>
                {src.url && (
                  <a href={src.url} target="_blank" rel="noreferrer" className="inline-flex">
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        <div
          className={`mt-2 text-[10px] ${
            isUser ? 'text-brand-100/80 text-right' : 'text-[var(--text-muted)]'
          }`}
        >
          {timestamp}
        </div>
      </div>
    </div>
  )
}
