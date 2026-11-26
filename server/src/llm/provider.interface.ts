// llm/provider.interface.ts

// Defines the contract implemented by LLM provider adapters.

import type Groq from "groq-sdk";

export interface LLMRequest {
  model: string;

  messages: Groq.Chat.ChatCompletionMessageParam[];

  tools?: Groq.Chat.ChatCompletionTool[];

  tool_choice?: "auto" | "none" | "required";

  max_completion_tokens?: number;

  reasoning_effort?: "low" | "medium" | "high";
}

export type LLMResponse = Groq.Chat.ChatCompletion;

export interface LLMProvider {
  createChatCompletion(request: LLMRequest): Promise<LLMResponse>;
}
