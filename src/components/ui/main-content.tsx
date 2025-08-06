"use client"

import { useChat } from "@/hooks/use-chat"
import { useEffect, useRef } from "react"

interface MainContentProps {
  className?: string
}

export function MainContent({ className = "" }: MainContentProps) {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  })

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  // Get current time for greeting
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Morning"
    if (hour < 17) return "Afternoon"
    return "Evening"
  }

  return (
    <div className={`flex flex-col h-full bg-background ${className}`}>
      {/* Top Right Upgrade */}
      <div className="flex justify-end p-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-text-muted">Free plan</span>
          <button className="text-accent-blue hover:underline">Upgrade</button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {messages.length === 0 ? (
          <div className="w-full max-w-4xl text-center">
            {/* Greeting */}
            <div className="mb-8">
              <h1 className="text-4xl font-serif text-foreground">
                {getGreeting()}, Jeff
              </h1>
            </div>

            {/* Input Box */}
            <div className="w-full max-w-3xl mx-auto">
              <form onSubmit={handleSubmit} className="relative">
                <div className="relative">
                  <textarea
                    value={input}
                    onChange={handleInputChange}
                    placeholder="How can I help you today?"
                    disabled={isLoading}
                    className="w-full min-h-[120px] p-4 rounded-xl border border-border-color bg-input-bg text-foreground placeholder:text-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  />
                </div>
              </form>

              {/* Tool Connection Prompt */}
              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-text-muted">
                <span>Upgrade to connect your tools to Claude</span>
              </div>

              {/* Model Selection */}
              <div className="mt-2 flex items-center justify-center gap-2 text-sm text-text-muted">
                <span>Sonnet</span>
                <span>4</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          /* Chat Messages */
          <div className="w-full max-w-4xl flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto" ref={scrollRef}>
              <div className="space-y-6 p-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-4 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-accent-blue text-white"
                          : "bg-white border border-border-color"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-border-color">
              <form onSubmit={handleSubmit} className="flex items-end gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={input}
                    onChange={handleInputChange}
                    placeholder="How can I help you today?"
                    disabled={isLoading}
                    className="w-full min-h-[60px] max-h-[200px] p-3 pr-12 rounded-xl border border-border-color bg-input-bg text-foreground placeholder:text-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:border-accent-blue"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  />
                  <button
                    type="submit"
                    disabled={!input?.trim() || isLoading}
                    className="absolute bottom-2 right-2 p-2 rounded-lg bg-accent-orange text-white hover:bg-accent-orange/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Send message"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
} 