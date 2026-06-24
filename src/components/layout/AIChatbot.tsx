import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { mockChatResponses } from '@/lib/mockData'
import { generateId } from '@/lib/utils'
import type { ChatMessage } from '@/types'

const SUGGESTED_PROMPTS = [
  'Moving checklist', 'Budget tips', 'Housing advice',
  'Safety info', 'Schools', 'Transport'
]

const STORAGE_KEY = 'newhome-chat-history'

function matchResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const [key, response] of Object.entries(mockChatResponses)) {
    if (lower.includes(key)) return response
  }
  return mockChatResponses.default
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : [
        { id: generateId(), role: 'assistant', content: "Hi! I'm your AI relocation assistant. How can I help you today?", timestamp: new Date().toISOString() }
      ]
    } catch {
      return [{ id: generateId(), role: 'assistant', content: "Hi! I'm your AI relocation assistant. How can I help you today?", timestamp: new Date().toISOString() }]
    }
  })
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = (text: string) => {
    if (!text.trim()) return
    const userMsg: ChatMessage = { id: generateId(), role: 'user', content: text, timestamp: new Date().toISOString() }
    const assistantMsg: ChatMessage = { id: generateId(), role: 'assistant', content: matchResponse(text), timestamp: new Date().toISOString() }
    setMessages(prev => [...prev, userMsg, assistantMsg])
    setInput('')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute bottom-16 right-0 w-80 sm:w-96 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl"
          >
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border bg-gradient-to-r from-primary/5 to-secondary/5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">AI Assistant</p>
                  <p className="text-xs text-muted-foreground">Relocation expert</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-muted/80 transition-colors text-muted-foreground">
                <X size={16} />
              </button>
            </div>

            <div className="h-80 overflow-y-auto p-4 space-y-3 bg-background/50">
              {messages.map(m => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-2 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-primary/10' : 'bg-secondary/10'}`}>
                      {m.role === 'user' ? <User size={14} className="text-primary" /> : <Bot size={14} className="text-secondary" />}
                    </div>
                    <div className={`px-3.5 py-2.5 rounded-xl text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-primary text-white rounded-tr-sm'
                        : 'bg-muted/80 text-foreground rounded-tl-sm'
                    }`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 border-t border-border bg-background/80">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {SUGGESTED_PROMPTS.map(p => (
                  <button
                    key={p}
                    onClick={() => handleSend(p)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/5 text-primary text-xs font-medium hover:bg-primary/10 transition-colors"
                  >
                    <Sparkles size={10} /> {p}
                  </button>
                ))}
              </div>
              <form onSubmit={e => { e.preventDefault(); handleSend(input) }} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask anything..."
                  className="flex-1 rounded-lg border border-border bg-background/80 px-3.5 py-2.5 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-all"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                />
                <Button type="submit" size="sm" className="shrink-0">
                  <Send size={14} />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary-dark transition-colors"
      >
        {isOpen ? <X size={20} /> : <MessageCircle size={20} />}
      </motion.button>
    </div>
  )
}
