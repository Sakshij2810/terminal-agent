// config/llm.config.ts

// Defines the model and request settings used by the LLM layer.

import { env } from "./env";

export const llmConfig = {
  provider: "groq",
  model: env.GROQ_MODEL,

  maxCompletionTokens: 4096,
  reasoningEffort: "low" as const,
};
