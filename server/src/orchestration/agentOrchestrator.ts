// orchestration/agentOrchestrator.ts

// Initializes the main agent run and coordinates its execution.

import { runAgentLoop } from "../agents/mainAgentLoop";
import { runSubAgent } from "../agents/subAgent";
import { getTotalAgentsCreated } from "../agents/agentCounter";

import { systemPromptContent } from "../prompts/content.prompt";
import { agentConfig } from "../config/agent.config";

import type { ChatMessages } from "../types/groq.types";

export interface AgentRunResult {
  answer: string;
  duration: number;
  totalAgents: number;
}

export async function main(prompt: string): Promise<AgentRunResult> {
  const startTime = Date.now();

  if (!prompt.trim()) {
    throw new Error("Prompt cannot be empty.");
  }

  const messages: ChatMessages = [
    {
      role: "system",
      content: systemPromptContent,
    },
    {
      role: "user",
      content: prompt,
    },
  ];

  console.log("\n========================================");
  console.log("          LOCAL GROQ CODING AGENT");
  console.log("========================================");
  console.log(`Model: ${process.env.GROQ_MODEL || "openai/gpt-oss-20b"}`);
  console.log(`Maximum depth: ${agentConfig.maxSubAgentDepth}`);
  console.log(`Maximum agents: ${agentConfig.maxTotalAgents}`);
  console.log(`Prompt: ${prompt}`);

  try {
    const answer = await runAgentLoop(
      messages,
      agentConfig.maxIterations,
      "main",
      0,
      runSubAgent,
    );

    const duration = (Date.now() - startTime) / 1000;

    return {
      answer,
      duration,
      totalAgents: getTotalAgentsCreated(),
    };
  } finally {
    console.log(
      `\nTotal execution time: ${(Date.now() - startTime) / 1000} sec`,
    );
  }
}
