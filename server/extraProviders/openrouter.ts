// provider/openrouter.ts
import { OpenRouter } from "@openrouter/sdk";

const client = new OpenRouter({ apiKey: process.env.OPENROUTER_API_KEY });

export async function main() {
  console.log("Sending request to OpenRouter...");
  const startTime = Date.now();

  const response = await client.responses.send({
    responsesRequest: {
      model: "openai/gpt-5.2",
      input: "Explain the importance of fast language models",
      maxOutputTokens: 110,
    },
  });

  if (!("output" in response)) {
    throw new Error("Expected a non-streaming response.");
  }

  if (response.status !== "completed") {
    throw new Error(
      response.error?.message ?? `Response ended as ${response.status}`,
    );
  }

  const message = [...response.output].find((item) => item.type === "message");
  console.log(
    message?.content.find((part) => part.type === "output_text")?.text,
  );

  console.log(
    `Time taken OpenRouter: ${(Date.now() - startTime) / 1000} seconds`,
  );
}
