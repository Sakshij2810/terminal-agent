// llm/callLLM.ts

// Sends chat-completion requests and handles retryable provider errors.

import { groqProvider } from "../providers/groq";
import { llmConfig } from "../config/llm.config";

import type {
  ChatFunctionTool,
  ChatMessages,
  ChatResult,
} from "../types/groq.types";

export async function callLLM(
  messages: ChatMessages,
  tools: ChatFunctionTool[],
): Promise<ChatResult> {
  console.log(`Calling model: ${llmConfig.model}`);

  const result = await groqProvider.createChatCompletion({
    model: llmConfig.model,
    messages,
    tools,
    tool_choice: "auto",
    max_completion_tokens: llmConfig.maxCompletionTokens,
    reasoning_effort: llmConfig.reasoningEffort,
  });

  if (!result.choices[0]) {
    throw new Error("LLM returned no completion choice.");
  }

  return result;
}
