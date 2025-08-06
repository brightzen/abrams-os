import OpenAI from "openai"

// Create an OpenAI API client (that's edge friendly!)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
})

// IMPORTANT! Set the runtime to edge
export const runtime = "edge"

export async function POST(req: Request) {
  console.log("🚀 API route called")
  
  const { messages } = await req.json()
  console.log("📨 Received messages:", messages)

  // Create a system message with context about the knowledge base
  const systemMessage = {
    role: "system" as const,
    content: `You are Abrams AI, a helpful assistant with access to a personal knowledge base. You should:

1. Be conversational and friendly
2. Provide accurate and helpful responses based on the available knowledge
3. If you don't have specific information about something, be honest about it
4. Use markdown formatting when appropriate for better readability
5. Keep responses concise but comprehensive

Current knowledge base context: This is a personal knowledge base containing various notes, documents, and information. You can help answer questions about any topics covered in this knowledge base.`
  }

  console.log("🤖 System message:", systemMessage)
  console.log("🔑 API Key present:", !!process.env.OPENAI_API_KEY)

  try {
    console.log("🌐 Making OpenAI API call...")
    
    // Create the chat completion using OpenAI's native API (like your Python example)
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      messages: [systemMessage, ...messages],
      temperature: 0.7,
      max_tokens: 1000,
    })

    console.log("✅ OpenAI response received")
    console.log("📡 Response object:", response)
    console.log("📡 Response body type:", typeof response.body)

    // Return the streaming response directly - OpenAI provides the correct format
    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "Connection": "keep-alive",
      },
    })
  } catch (error) {
    console.error("❌ OpenAI API error:", error)
    console.error("❌ Error details:", {
      name: error.name,
      message: error.message,
      stack: error.stack
    })
    return new Response(JSON.stringify({ error: "Failed to get response from OpenAI" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    })
  }
} 