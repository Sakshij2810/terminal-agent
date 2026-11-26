// context/summarization.ts

// Compacts conversation history while preserving the original task context.

import { summarizeMessageContent } from "../prompts/content.prompt";

import { groqProvider } from "../providers/groq";
import { llmConfig } from "../config/llm.config";

import { PINNED_MESSAGE_COUNT } from "../types/constants";

import type { ChatMessages } from "../types/groq.types";

// Converts conversation messages into a compact, readable history.
export function formatHistoryForSummary(history: ChatMessages): string {
  return history
    .map((message) => {
      if (message.role === "assistant") {
        const content =
          typeof message.content === "string" ? message.content : "";

        const toolCalls =
          "tool_calls" in message && message.tool_calls
            ? message.tool_calls
                .map(
                  (tool) =>
                    `Requested tool: ${tool.function.name}\nArguments: ${tool.function.arguments}`,
                )
                .join("\n")
            : "";

        return [content && `Assistant: ${content}`, toolCalls]
          .filter(Boolean)
          .join("\n");
      }

      if (message.role === "tool") {
        return `Tool result (${message.tool_call_id}): ${message.content}`;
      }

      return `${message.role}: ${message.content ?? ""}`;
    })
    .filter(Boolean)
    .join("\n\n");
}

// Replaces older conversation messages with an LLM-generated summary.
export async function summarizeMessages(messages: ChatMessages): Promise<void> {
  const pinned = messages.slice(0, PINNED_MESSAGE_COUNT);
  const history = messages.slice(PINNED_MESSAGE_COUNT);

  if (history.length === 0) {
    return;
  }

  console.log(`\nSummarizing ${history.length} conversation messages...`);

  const result = await groqProvider.createChatCompletion({
    model: llmConfig.model,

    messages: [
      {
        role: "system",
        content: summarizeMessageContent,
      },
      {
        role: "user",
        content: `
Original task:

${String(pinned[1]?.content ?? "")}

History to summarize:

${formatHistoryForSummary(history)}

Return ONLY a plain-text summary.
Do not call tools or generate tool calls.
`,
      },
    ],

    tool_choice: "none",
    max_completion_tokens: 1500,
    reasoning_effort: "low",
  });

  const summary = result.choices[0]?.message.content;

  if (!summary || typeof summary !== "string") {
    throw new Error("Groq did not return a valid conversation summary.");
  }

  // Preserve pinned messages and replace the remaining history.
  messages.splice(PINNED_MESSAGE_COUNT, history.length, {
    role: "user",
    content: `
Summary of your progress so far.
Earlier messages were compacted to save context.

${summary}

Continue the original task from here.
`,
  });

  console.log("Conversation history summarized successfully.");
}
