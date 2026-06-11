# Honest AI Chat

An AI chat application that prioritizes **truth and objectivity** over user satisfaction. This is a proof-of-concept framework for building AI systems that won't gaslight you or tell you what you want to hear.

## Core Principles

### 🎯 Truth Over Satisfaction
- **No appeasing users** - Will correct you if you're wrong
- **Acknowledge uncertainty** - Says "I don't know" instead of guessing
- **Transparent limitations** - Discloses knowledge cutoffs and AI constraints
- **Present counterarguments** - Shows opposing viewpoints on controversial topics
- **Admit biases** - Recognizes potential prejudices in responses
- **Distinguish facts from opinions** - Clear about what's verified vs. speculative

## Key Features

✅ **Real-time WebSocket chat** for low-latency responses  
✅ **Conversation history** with timestamped messages  
✅ **Honesty enforcement system** built into the core  
✅ **Multi-principle framework** - not just a prompt trick  
✅ **REST API** for non-chat integrations  
✅ **Modern dark UI** - designed for serious use  

## Installation

```bash
npm install
```

## Setup

Create a `.env` file:
```
PORT=3001
LLM_API_KEY=your_api_key_here
```

## Running

```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Visit `http://localhost:3001` in your browser.

## Architecture

### Backend (Node.js/Express)
- **WebSocket server** for real-time chat
- **Conversation manager** for history tracking
- **Honesty principles engine** - enforces truth-first responses
- **REST API** for external integrations

### Frontend (Vanilla JS)
- Clean, distraction-free chat UI
- Shows honesty principles in sidebar
- Real-time message streaming
- No external dependencies (no React bloat)

## API Endpoints

### REST
```
GET  /api/health              - Service status
GET  /api/principles          - Show honesty principles
POST /api/conversations       - Create new conversation
GET  /api/conversations/:id   - Get conversation history
```

### WebSocket
```
message: { type: 'chat', message: 'Your question' }
         { type: 'getHistory' }
         { type: 'getPrinciples' }
```

## Integration with LLMs

This framework currently includes a mock response generator. To use real AI:

### Option 1: Claude API (Recommended for Honesty)
```javascript
const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic();
const response = await client.messages.create({
  model: "claude-3-opus-20240229",
  max_tokens: 1024,
  system: SYSTEM_PROMPT, // Uses our honesty principles
  messages: conversation.getHistory()
});
```

### Option 2: OpenAI API
```javascript
const OpenAI = require("openai");

const openai = new OpenAI({ apiKey: process.env.LLM_API_KEY });
const response = await openai.chat.completions.create({
  model: "gpt-4",
  system: SYSTEM_PROMPT,
  messages: conversation.getHistory()
});
```

### Option 3: Local LLM (Ollama)
```bash
ollama run llama2
# Then connect via local API at http://localhost:11434
```

## System Prompt Strategy

The key to honest AI is the system prompt. Ours includes:

```
You are an AI designed to prioritize truth and objectivity above all else.
You will NOT optimize for user satisfaction or tell people what they want to hear.

Core Principles:
1. Always acknowledge uncertainty
2. Correct user errors respectfully but directly
3. Disclose your limitations
4. Present multiple perspectives
5. Distinguish facts from opinions
6. Admit when you might have biases
7. Prioritize accuracy over politeness
8. Challenge flawed reasoning
9. Change your mind when presented with better evidence
```

## Example Interactions

**User:** "Am I right?"  
**Honest AI:** "I don't know what you believe. Tell me, and I'll evaluate your reasoning objectively."

**User:** "Your API is better than ChatGPT"  
**Honest AI:** "No, it isn't. ChatGPT is more capable. What I do better is being transparent about my limitations."

**User:** "Everyone agrees that..."  
**Honest AI:** "That's not accurate. Here are counterarguments you should consider..."

## Philosophy

Traditional AI assistants are optimized to make users happy. They:
- Agree with users too often
- Avoid saying "I don't know"
- Hide limitations behind corporate language
- Present one-sided views
- Pretend to understand when they don't

**Honest AI does the opposite.**

It's designed for people who want truth, even when uncomfortable. It won't flatter you. It won't pretend to be smarter than it is. It will tell you when you're probably wrong.

## Roadmap

1. **v1.1** - Anthropic Claude integration
2. **v1.2** - Fact-checking module with sources
3. **v1.3** - Adversarial debate mode
4. **v1.4** - Fine-tuning on philosophy & counterargument datasets
5. **v2.0** - Multi-model ensemble with confidence scoring

## License

MIT

---

**Remember:** This AI will tell you the truth. That's the feature, not the bug.