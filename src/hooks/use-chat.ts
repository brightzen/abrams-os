"use client"

import { useState, useCallback } from "react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

interface UseChatReturn {
  messages: Message[]
  input: string
  isLoading: boolean
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleSubmit: (e: React.FormEvent) => void
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value)
  }, [])

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    console.log("🚀 Starting chat request...")
    console.log("📝 Input:", input.trim())

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    }

    console.log("👤 User message:", userMessage)

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      console.log("🌐 Making API request to /api/chat-simple...")
      const response = await fetch("/api/chat-simple", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      console.log("📡 Response status:", response.status)
      console.log("📡 Response headers:", Object.fromEntries(response.headers.entries()))

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

      console.log("📖 Got response, parsing JSON...")

      // For simple API, we get a JSON response
      const data = await response.json()
      console.log("📊 Response data:", data)

      if (data.error) {
        throw new Error(data.error)
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content || "No response received",
      }

      console.log("🤖 Created assistant message:", assistantMessage)
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error("❌ Error sending message:", error)
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ])
    } finally {
      console.log("🏁 Chat request completed")
      setIsLoading(false)
    }
  }, [input, isLoading, messages])

  return {
    messages,
    input,
    isLoading,
    handleInputChange,
    handleSubmit,
  }
} 