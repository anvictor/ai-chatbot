import type { NextApiRequest, NextApiResponse } from "next";

interface ClaudeRequest {
  message: string;
  conversationHistory?: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

interface ClaudeResponse {
  reply: string;
  error?: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ClaudeResponse>
) {
  // Check request method
  if (req.method !== "POST") {
    return res.status(405).json({ reply: "", error: "Method not allowed" });
  }

  try {
    const { message, conversationHistory = [] }: ClaudeRequest = req.body;

    // Validate input data
    if (!message || typeof message !== "string") {
      return res.status(400).json({ reply: "", error: "Message is required" });
    }

    // Check if Claude API key is configured
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      console.error("ANTHROPIC_API_KEY is not configured");
      return res.status(500).json({
        reply: "",
        error: "Claude API key not configured",
      });
    }

    // Form messages array for Claude
    const messages: Array<{
      role: "user" | "assistant";
      content: string;
    }> = [
      {
        role: "user",
        content: `You are a helpful AI assistant. Please respond to this message: ${message}`,
      },
    ];

    // Add conversation history if provided
    if (conversationHistory.length > 0) {
      messages.unshift(...conversationHistory);
    }

    // Call Anthropic Claude API
    const claudeResponse = await fetch(
      "https://api.anthropic.com/v1/messages",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-3-haiku-20240307",
          max_tokens: 1000,
          messages: messages,
        }),
      }
    );

    if (!claudeResponse.ok) {
      const errorData = await claudeResponse.json();
      console.error("Claude API error:", errorData);
      return res.status(claudeResponse.status).json({
        reply: "",
        error: `Claude API error: ${
          errorData.error?.message || "Unknown error"
        }`,
      });
    }

    const data = await claudeResponse.json();
    const reply = data.content[0]?.text || "No response from Claude";

    // Log successful request (without confidential data)
    console.log(`Claude request processed successfully. Model: ${data.model}`);

    res.status(200).json({ reply });
  } catch (error) {
    console.error("Claude API error:", error);
    res.status(500).json({
      reply: "",
      error: "Internal server error",
    });
  }
}

