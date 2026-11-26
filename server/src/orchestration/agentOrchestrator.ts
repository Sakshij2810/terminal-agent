// orchestration/agentOrchestrator.ts

// Initializes the main agent run and coordinates its execution.

import { runAgentLoop } from "../agents/mainAgentLoop";
import { runSubAgent } from "../agents/subAgent";
import { getTotalAgentsCreated } from "../agents/agentCounter";

import { systemPromptContent } from "../prompts/content.prompt";
import {
  prompt1,
  prompt4,
  prompt5,
  prompt6,
  prompt7,
} from "../prompts/prompts";

import { agentConfig } from "../config/agent.config";

import type { ChatMessages } from "../types/groq.types";

export async function main(): Promise<void> {
  const startTime = Date.now();

  const messages: ChatMessages = [
    {
      role: "system",
      content: systemPromptContent,
    },
    {
      role: "user",
      content: prompt7,
    },
  ];

  try {
    console.log("\n========================================");
    console.log("       LOCAL GROQ CODING AGENT");
    console.log("========================================");

    console.log(`Maximum depth: ${agentConfig.maxSubAgentDepth}`);

    console.log(`Maximum agents: ${agentConfig.maxTotalAgents}`);

    // Start the main agent and inject the sub-agent implementation.
    const finalAnswer = await runAgentLoop(
      messages,
      agentConfig.maxIterations,
      "main",
      0,
      runSubAgent,
    );

    console.log("\n========== FINAL ANSWER ==========\n");
    console.log(finalAnswer);

    console.log(`Total agents created: ${getTotalAgentsCreated()}`);
  } catch (error) {
    console.error("\nAgent execution failed:", error);
  } finally {
    console.log(
      `\nTotal execution time: ${(Date.now() - startTime) / 1000} sec`,
    );
  }
}
