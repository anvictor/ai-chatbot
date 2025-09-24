# AI Chatbot with OpenAI API

Next.js application with OpenAI API integration for creating an AI chatbot.

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Setup for testing (MOCK MODE)

**For testing WITHOUT OpenAI API key:**

Create `.env.local` file in the project root:

```bash
cp env.example .env.local
```

Edit `.env.local`:

```env
# Leave empty or don't add
# OPENAI_API_KEY=

# Enable mock mode
MOCK_MODE=true

# Optional: Add Claude API key for free responses to unknown questions
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

**Mock mode automatically activates if:**

- `MOCK_MODE=true` or
- `OPENAI_API_KEY` is not configured

**Claude API integration:**

- For known questions (hello, programming, react, etc.) → Mock responses
- For unknown questions → Claude API (if configured) or fallback responses

### 3. OpenAI API setup (OPTIONAL)

**For real AI work:**

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
MOCK_MODE=false
```

**Get API key at:** https://platform.openai.com/api-keys

### 4. Start the application

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🎯 Testing in mock mode

### **What to write for testing:**

| Message            | Expected response                                          |
| ------------------ | ---------------------------------------------------------- |
| `hello`            | "Hello! I'm an AI assistant. Nice to meet you! 👋"         |
| `what's your name` | "My name is AI Assistant. I was created to help users! 🤖" |
| `what can you do`  | Description of AI assistant capabilities                   |
| `programming`      | Explanation of what programming is                         |
| `react`            | Explanation of React library                               |
| `typescript`       | Explanation of TypeScript                                  |
| `next.js`          | Explanation of Next.js framework                           |

### **For other messages:**

- **With Claude API key:** Real AI responses from Anthropic Claude
- **Without Claude API key:** Fallback responses with emojis

---

## 🏗️ Architecture

```
src/
├── components/
│   └── ChatInterface.tsx    # UI chat component
├── pages/
│   ├── api/
│   │   ├── chat.ts         # Main chat API with mock/Claude/OpenAI
│   │   └── claude.ts       # Claude API integration
│   └── index.tsx           # Main page
├── types/
│   └── api.ts              # API types
└── utils/
    └── api.ts              # API utilities
```

## 🔧 Configuration

### Mock mode parameters

In `.env.local` you can configure:

```env
MOCK_MODE=true              # Enable mock mode
ANTHROPIC_API_KEY=key      # Claude API key for unknown questions
```

### OpenAI API parameters (optional)

```env
OPENAI_MODEL=gpt-3.5-turbo      # AI model
OPENAI_MAX_TOKENS=1000          # Maximum tokens
OPENAI_TEMPERATURE=0.7          # Creativity (0-1)
```

### Claude API parameters

```env
ANTHROPIC_API_KEY=your_key      # Claude API key
# Uses claude-3-haiku-20240307 model (fastest & cheapest)
```

### Security

- API keys stored only on server
- Input data validation
- Error handling
- Request logging
- Mock mode for safe testing
- Claude integration for free responses

## 📱 Usage

1. Enter message in textarea
2. Click "Send" or press Enter
3. Get AI response:
   - **Known questions:** Mock responses
   - **Unknown questions:** Claude API (if configured) or fallback

## 🛠️ Development

### API structure

- **POST** `/api/chat` - send message (routes to appropriate AI)
- **POST** `/api/claude` - direct Claude API access
- **Input:** `{ message: string, conversationHistory?: array }`
- **Output:** `{ reply: string, error?: string }`

### Operation modes

1. **Mock mode** - for testing without API keys
2. **Mock + Claude mode** - mock responses + Claude for unknown questions
3. **Real mode** - with OpenAI API

### Types

```typescript
interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}
```

## 🚨 Important

- **DO NOT commit** `.env.local` to Git
- **Add** `.env.local` to `.gitignore`
- **Mock mode** automatically activates without API keys
- **Claude API** provides free responses to unknown questions
- **Restrict** access to API keys (if using)
- **Monitor** token usage (in real mode)

## 📚 Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic Claude API Documentation](https://docs.anthropic.com/)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)
- [TypeScript](https://www.typescriptlang.org/)
