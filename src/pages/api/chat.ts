import type { NextApiRequest, NextApiResponse } from "next";
import { ChatMessage, ChatRequest, ChatResponse } from "../../types/api";

// Mock responses for testing
const MOCK_RESPONSES = {
  hello: "Hello! I'm an AI assistant. Nice to meet you! 👋",
  "what's your name":
    "My name is AI Assistant. I was created to help users! 🤖",
  "what can you do":
    "I can answer questions, help with programming, explain complex concepts and much more. Just ask! 💡",
  programming:
    "Programming is the art of creating instructions for computers. It allows us to automate tasks, create applications and solve complex problems! 💻",
  react:
    "React is a JavaScript library for creating user interfaces. It allows you to create interactive components and efficiently update the DOM! ⚛️",
  typescript:
    "TypeScript is a superset of JavaScript that adds static typing. This makes the code more reliable and easier to maintain! 🔷",
  "next.js":
    "Next.js is a React framework for creating full-stack applications. It provides server-side rendering, API routes and many other features! 🚀",
};

// Function to check if message matches mock responses
function hasMockResponse(message: string): boolean {
  const lowerMessage = message.toLowerCase();

  for (const key of Object.keys(MOCK_RESPONSES)) {
    if (lowerMessage.includes(key)) {
      return true;
    }
  }

  return false;
}

// Function to generate mock response
function generateMockResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  // Check for exact match
  for (const [key, response] of Object.entries(MOCK_RESPONSES)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }

  // This should not happen as we check before calling this function
  return "No mock response available for this message.";
}

// Function to call Claude API
async function callClaudeAPI(
  message: string,
  conversationHistory: ChatMessage[]
): Promise<string> {
  try {
    const response = await fetch(
      `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/api/claude`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          conversationHistory,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.error || `Claude API error: ${response.status}`
      );
    }

    const data = await response.json();
    return data.reply;
  } catch (error) {
    console.error("Error calling Claude API:", error);
    throw error;
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ChatResponse>
) {
  // Check request method
  if (req.method !== "POST") {
    return res.status(405).json({ reply: "", error: "Method not allowed" });
  }

  try {
    const { message, conversationHistory = [] }: ChatRequest = req.body;

    // Validate input data
    if (!message || typeof message !== "string") {
      return res.status(400).json({ reply: "", error: "Message is required" });
    }

    // Check if mock mode is enabled
    const isMockMode =
      process.env.MOCK_MODE === "true" || !process.env.OPENAI_API_KEY;

    if (isMockMode) {
      // Mock mode: check if we have a mock response or need to use Claude
      if (hasMockResponse(message)) {
        // Use mock response
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate 1 second delay
        const mockReply = generateMockResponse(message);
        console.log(`Mock mode: Generated response for "${message}"`);
        return res.status(200).json({ reply: mockReply });
      } else {
        // Use Claude API for unknown messages
        try {
          console.log(`Mock mode: Using Claude for "${message}"`);
          const claudeReply = await callClaudeAPI(message, conversationHistory);
          return res.status(200).json({ reply: claudeReply });
        } catch (claudeError) {
          // Fallback to general response if Claude fails
          const generalResponses = [
            "That's an interesting question! Let me think... 🤔",
            "Thank you for your message! I'm processing the information... 💭",
            "This is a good topic for discussion! Let's break it down in detail... 📚",
            "Your message received! I'm preparing a useful answer... ⚡",
            "Interesting! Let me provide you with detailed information... 🔍",
          ];

          const fallbackReply =
            generalResponses[
              Math.floor(Math.random() * generalResponses.length)
            ];
          console.log(`Mock mode: Fallback response for "${message}"`);
          return res.status(200).json({ reply: fallbackReply });
        }
      }
    }

    // Real mode: call OpenAI API
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("OPENAI_API_KEY is not configured");
      return res
        .status(500)
        .json({ reply: "", error: "OpenAI API key not configured" });
    }

    // Form message array for OpenAI
    const messages: ChatMessage[] = [
      {
        role: "system",
        content:
          "You are a helpful AI assistant. Respond in the same language as the user.",
      },
      ...conversationHistory,
      { role: "user", content: message },
    ];

    // Call OpenAI API
    const openaiResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages,
          max_tokens: 1000,
          temperature: 0.7,
          stream: false,
        }),
      }
    );

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.json();
      console.error("OpenAI API error:", errorData);
      return res.status(openaiResponse.status).json({
        reply: "",
        error: `OpenAI API error: ${
          errorData.error?.message || "Unknown error"
        }`,
      });
    }

    const data = await openaiResponse.json();
    const reply = data.choices[0]?.message?.content || "No response from AI";

    // Log successful request (without confidential data)
    console.log(
      `Chat request processed successfully. Tokens used: ${
        data.usage?.total_tokens || "unknown"
      }`
    );

    res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    res.status(500).json({
      reply: "",
      error: "Internal server error",
    });
  }
}
