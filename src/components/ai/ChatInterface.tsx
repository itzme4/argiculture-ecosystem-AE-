'use client'

import { useState, useRef, useEffect, type FormEvent } from 'react'
import { Send, Bot } from 'lucide-react'
import { ASSISTANT_QA } from '@/lib/static-data'
import ChatMessage from '@/components/ai/ChatMessage'
import VoiceButton from '@/components/ai/VoiceButton'

interface MessageItem {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  sources?: Array<{ title: string; url: string | null }>
}

const SUGGESTED_PROMPTS = ASSISTANT_QA.slice(0, 4).map((x) => x.q)

/** No AI is connected: replies are pre-written. Picks the closest sample answer by shared words. */
function staticReply(query: string): string {
  const words = query.toLowerCase().split(/\W+/).filter((w) => w.length > 3)
  let best = { score: 0, a: '' }
  for (const qa of ASSISTANT_QA) {
    const hay = (qa.q + ' ' + qa.a).toLowerCase()
    const score = words.filter((w) => hay.includes(w)).length
    if (score > best.score) best = { score, a: qa.a }
  }
  return best.a || 'This is a demo assistant with pre-written answers only. Please tap one of the suggested questions to see a sample reply.'
}

export default function ChatInterface({ language, initialQuestion = '' }: { language: 'te' | 'en' | 'hi'; initialQuestion?: string }) {
  const [messages, setMessages] = useState<MessageItem[]>([])
  const [input, setInput] = useState(initialQuestion)
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim()
    if (!query || loading) return

    const userMsg: MessageItem = {
      id: crypto.randomUUID(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMsg])
    if (!textToSend) setInput('')
    setLoading(true)

    await new Promise((r) => setTimeout(r, 500))
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: staticReply(query),
        timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        sources: [],
      },
    ])
    setLoading(false)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    sendMessage()
  }

  return (
    <div className="flex flex-col h-[calc(100dvh-260px)] min-h-[460px] card-ae p-0 overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-8">
            <div className="w-14 h-14 rounded-full bg-brand-500/15 text-brand-500 flex items-center justify-center mb-4">
              <Bot size={28} />
            </div>
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Ask Your Agriculture Ecosystem AI
            </h2>
            <p className="text-xs text-[var(--text-muted)] max-w-md mt-1 mb-6">
              Demo mode: tap a sample question to see a pre-written answer. No AI service is connected.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl w-full">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="p-3 rounded-ae-sm border border-[var(--border-color)] text-left text-xs text-[var(--text-secondary)] hover:border-brand-500 hover:bg-brand-500/5 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m) => (
            <ChatMessage
              key={m.id}
              role={m.role}
              content={m.content}
              timestamp={m.timestamp}
              language={language}
              sources={m.sources}
            />
          ))
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="card-ae py-3 px-4 text-xs text-[var(--text-muted)]">
              Preparing sample answer...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-3 sm:p-4 border-t border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center gap-2"
      >
        <input
          type="text"
          className="input-ae flex-1"
          placeholder={
            language === 'te'
              ? 'మీ వ్యవసాయ ప్రశ్నను అడగండి...'
              : 'Ask your farming question...'
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <VoiceButton
          language={language}
          disabled={loading}
          onTranscript={(txt) => setInput((prev) => (prev ? `${prev} ${txt}` : txt))}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn-primary py-3 px-4"
          aria-label="Send message"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}
