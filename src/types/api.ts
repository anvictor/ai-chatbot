// API Types
interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface ChatRequest {
  message: string;
  conversationHistory?: ChatMessage[];
}

interface ChatResponse {
  reply: string;
  error?: string;
}

interface ApiError {
  error: string;
  status: number;
}

interface OpenAIRequest {
  model: string;
  messages: ChatMessage[];
  max_tokens: number;
  temperature: number;
  stream: boolean;
}

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
  usage: {
    total_tokens: number;
    prompt_tokens: number;
    completion_tokens: number;
  };
}

// Chat Component Types
interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

interface ChatInterfaceProps {
  onSendMessage?: (message: string) => void;
  placeholder?: string;
  buttonText?: string;
  disabled?: boolean;
  loading?: boolean;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

// Export all interfaces
export type {
  ChatMessage,
  ChatRequest,
  ChatResponse,
  ApiError,
  OpenAIRequest,
  OpenAIResponse,
  Message,
  ChatInterfaceProps,
  ChatState,
};
