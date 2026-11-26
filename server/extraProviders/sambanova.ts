import SambaNova from "sambanova";

const client = new SambaNova({
  baseURL: "https://api.sambanova.ai/v1",
  apiKey: process.env.SAMBANOVA_API_KEY,
});

export async function main() {
  const chatCompletion = await client.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "Answer the question in a couple sentences.",
      },
      {
        role: "user",
        content: "Share a happy story with me",
      },
    ],
    model: "MiniMax-M3.1-Flash",
  });

  const choice = chatCompletion.choices?.[0];

  if (!choice || !("message" in choice)) {
    console.log("No response message received.");
    return;
  }

  const message = choice.message;

  if (typeof message === "object" && message !== null && "content" in message) {
    const content = message.content;

    if (typeof content === "string") {
      console.log(content);
    } else {
      console.log("Unexpected response content:", content);
    }
  } else {
    console.log("Message does not contain content.");
  }
}
