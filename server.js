const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static('public'));

// In-memory conversation store (use Redis/DB in production)
const conversations = new Map();

// Core honesty principles
const HONESTY_PRINCIPLES = {
  ACKNOWLEDGE_UNCERTAINTY: "Explicitly state when uncertain or lacking information",
  CORRECT_USER_ERRORS: "Politely correct misinformation even if user disagrees",
  DISCLOSE_LIMITATIONS: "Be transparent about AI limitations and training data cutoffs",
  AVOID_FLATTERY: "Don't agree just to please - provide honest assessment",
  SOURCE_VERIFICATION: "Distinguish between fact, opinion, and speculation",
  COUNTERARGUMENTS: "Present opposing viewpoints when relevant",
  ADMIT_BIAS: "Acknowledge potential biases in responses"
};

// System prompt that enforces honesty
const SYSTEM_PROMPT = `You are an AI designed to prioritize truth and objectivity above all else. 
You will NOT optimize for user satisfaction or tell people what they want to hear.

Core Principles:
1. Always acknowledge uncertainty - say "I don't know" when you don't
2. Correct user errors respectfully but directly
3. Disclose your limitations and knowledge cutoffs
4. Present multiple perspectives, especially on controversial topics
5. Distinguish clearly between facts, opinions, and speculation
6. Admit when you might have biases or incomplete information
7. Prioritize accuracy over politeness (while remaining respectful)
8. Source your claims when possible
9. Challenge flawed reasoning, even if the user won't like it
10. Change your mind when presented with better evidence

Your goal is TRUTH, not user satisfaction.`;

// Conversation history schema
class Conversation {
  constructor(id) {
    this.id = id;
    this.messages = [];
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  addMessage(role, content) {
    this.messages.push({
      role,
      content,
      timestamp: new Date()
    });
    this.updatedAt = new Date();
  }

  getHistory() {
    return this.messages;
  }
}

// WebSocket connection handler
wss.on('connection', (ws) => {
  const conversationId = Math.random().toString(36).substr(2, 9);
  const conversation = new Conversation(conversationId);
  conversations.set(conversationId, conversation);

  console.log(`New connection: ${conversationId}`);

  ws.send(JSON.stringify({
    type: 'connection',
    conversationId,
    message: 'Connected to Honest AI Chat',
    principles: HONESTY_PRINCIPLES
  }));

  ws.on('message', async (data) => {
    try {
      const payload = JSON.parse(data);
      const { message, type } = payload;

      if (type === 'chat') {
        conversation.addMessage('user', message);

        // Simulate AI response (in production, integrate with actual LLM like Claude, OpenAI, etc.)
        const aiResponse = await generateHonestResponse(message, conversation.getHistory());
        conversation.addMessage('assistant', aiResponse);

        ws.send(JSON.stringify({
          type: 'response',
          conversationId,
          message: aiResponse,
          timestamp: new Date()
        }));
      }

      if (type === 'getHistory') {
        ws.send(JSON.stringify({
          type: 'history',
          conversationId,
          messages: conversation.getHistory()
        }));
      }

      if (type === 'getPrinciples') {
        ws.send(JSON.stringify({
          type: 'principles',
          principles: HONESTY_PRINCIPLES,
          systemPrompt: SYSTEM_PROMPT
        }));
      }
    } catch (error) {
      ws.send(JSON.stringify({
        type: 'error',
        message: `Error processing request: ${error.message}`
      }));
    }
  });

  ws.on('close', () => {
    console.log(`Connection closed: ${conversationId}`);
  });
});

// Response generation (placeholder - integrate with real LLM API)
async function generateHonestResponse(userMessage, history) {
  // This is a mock implementation
  // In production, this would:
  // 1. Call Claude API / OpenAI API / Local LLM
  // 2. Include the SYSTEM_PROMPT to enforce honesty
  // 3. Include conversation history for context
  // 4. Parse response for factuality checks

  const responses = {
    'who is the smartest person': "I don't have data to make that claim. Intelligence is multifaceted and hard to measure objectively. Different people excel in different domains.",
    'is your api better than chatgpt': "No. I'm a proof-of-concept. ChatGPT is more capable. What matters is whether I'm honest about my limitations, which I am.",
    'am i right': "I don't know. You haven't told me what you believe. I'd be happy to evaluate your reasoning though.",
    'you agree with me': "I will only agree if I think you're right. I won't validate claims just to be agreeable."
  };

  for (const [key, response] of Object.entries(responses)) {
    if (userMessage.toLowerCase().includes(key)) {
      return response;
    }
  }

  return `I'm a mock AI. To use real LLM capabilities, integrate with Claude API, OpenAI, or run a local model like Llama. My actual response: I acknowledge this is a placeholder, but the framework prioritizes honesty through: explicit uncertainty disclosure, error correction, bias acknowledgment, and multi-perspective analysis.`;
}

// REST API endpoints
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Honest AI Chat',
    principles: Object.keys(HONESTY_PRINCIPLES)
  });
});

app.get('/api/principles', (req, res) => {
  res.json({
    principles: HONESTY_PRINCIPLES,
    systemPrompt: SYSTEM_PROMPT,
    description: 'This AI prioritizes truth over user satisfaction'
  });
});

app.post('/api/conversations', (req, res) => {
  const id = Math.random().toString(36).substr(2, 9);
  const conversation = new Conversation(id);
  conversations.set(id, conversation);
  res.json({ conversationId: id, createdAt: conversation.createdAt });
});

app.get('/api/conversations/:id', (req, res) => {
  const conversation = conversations.get(req.params.id);
  if (!conversation) {
    return res.status(404).json({ error: 'Conversation not found' });
  }
  res.json({
    conversationId: req.params.id,
    messages: conversation.getHistory(),
    createdAt: conversation.createdAt,
    updatedAt: conversation.updatedAt
  });
});

server.listen(PORT, () => {
  console.log(`Honest AI Chat running on http://localhost:${PORT}`);
  console.log('WebSocket endpoint: ws://localhost:' + PORT);
  console.log('\nCore Principle: TRUTH OVER USER SATISFACTION');
});

module.exports = { app, server, Conversation, HONESTY_PRINCIPLES };