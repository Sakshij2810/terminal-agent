// helpers/index.ts

import type { ChatFunctionTool, ChatMessages } from "../types/groq.types";

// Roughly estimates request size, including messages and tool definitions.
// This is not an exact tokenizer.
export function estimateTokens(
  messages: ChatMessages,
  tools: ChatFunctionTool[],
): number {
  const serializedRequest = JSON.stringify({ messages, tools });

  return Math.ceil(serializedRequest.length / 3);
}
