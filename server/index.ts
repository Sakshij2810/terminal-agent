// index.ts

import { main as gemini } from "./extraProviders/gemini";
import { main as openrouter } from "./extraProviders/openrouter";
import { main as sambanova } from "./extraProviders/sambanova";
// index.ts

import { main as groq } from "./src/orchestration/agentOrchestrator";

// Choose which provider to run:

await groq(); //  for now good among all of them
// await gemini(); // working very slow
// await openrouter(); // always giving not enough credit error
// await sambanova(); // SambaNova requires a payment method.
