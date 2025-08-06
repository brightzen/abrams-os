# Abrams AI - Personal Knowledge Base Assistant

An AI-powered personal knowledge base that allows real-time chat with your embedded knowledge, built with Next.js 14, OpenAI, and modern web technologies.

## Features

- 🤖 **AI-Powered Chat Interface** - Conversational AI powered by GPT-4o-mini
- 💬 **Real-time Streaming** - Instant responses with streaming text
- 📝 **Markdown Support** - Rich text formatting for better readability
- 🎨 **Modern UI** - Beautiful, responsive interface built with Tailwind CSS and Radix UI
- 📱 **Mobile Responsive** - Works perfectly on all devices
- 🌙 **Dark Mode Ready** - Built-in dark mode support

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd abrams-os
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
```

4. Add your OpenAI API key to `.env.local`:
```
OPENAI_API_KEY=your_actual_openai_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   └── chat/          # Chat API endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── chat/              # Chat-related components
│   │   ├── chat-container.tsx
│   │   ├── chat-input.tsx
│   │   └── chat-message.tsx
│   └── ui/                # Reusable UI components
│       ├── button.tsx
│       ├── input.tsx
│       └── scroll-area.tsx
└── lib/                   # Utility functions
    └── utils.ts
```

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **AI**: OpenAI GPT-4o-mini
- **Chat**: Vercel AI SDK
- **Markdown**: React Markdown

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding Knowledge Base Content

Currently, the AI uses a basic system prompt. To add your knowledge base:

1. **Phase 1 (Current)**: The AI responds based on the system prompt and general knowledge
2. **Phase 2 (Future)**: Will integrate with Notion and vector databases
3. **Phase 3 (Future)**: Will add voice input/output capabilities

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Roadmap

### Phase 1 ✅ (Current)
- [x] Custom coded UI
- [x] OpenAI integration
- [x] Chat interface with streaming
- [x] Markdown rendering
- [x] Responsive design

### Phase 2 🔄 (Next)
- [ ] Notion-to-vector sync
- [ ] Content chunking & embedding
- [ ] Vector database integration
- [ ] Knowledge base management

### Phase 3 🗣️ (Future)
- [ ] Voice input with Whisper
- [ ] Text-to-speech output
- [ ] Voice UI enhancements
