// providers/groq.ts

// Implements the LLM provider interface using the Groq SDK.

import Groq from "groq-sdk";

import { env } from "../config/env";
import type { LLMProvider } from "../llm/provider.interface";

const client = new Groq({
  apiKey: env.GROQ_API_KEY,
});

export const groqProvider: LLMProvider = {
  createChatCompletion(request) {
    return client.chat.completions.create(request);
  },
};
