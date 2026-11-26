// config/env.ts

const groqApiKey = process.env.GROQ_API_KEY;

if (!groqApiKey) {
  throw new Error("GROQ_API_KEY is missing from your .env file.");
}

export const env = {
  GROQ_API_KEY: groqApiKey,
  GROQ_MODEL: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
};
