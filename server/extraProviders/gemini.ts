// provider/gemini.ts

import { GoogleGenAI } from "@google/genai";

const gemini = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function main() {
  console.log("Sending request to Gemini...");
  const startTime = Date.now();

  const stream = await gemini.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: "Explain the importance of fast language models",
    stream: true,
  });

  for await (const event of stream) {
    if (event.event_type === "step.delta") {
      if (event.delta.type === "text") {
        process.stdout.write(event.delta.text);
      }
    }

    if (event.event_type === "interaction.completed") {
      console.log("\n\nStream completed!");
    }
  }
  console.log(`Time taken Gemini: ${(Date.now() - startTime) / 1000} seconds`);
}
