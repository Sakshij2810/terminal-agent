// agents/subAgent.ts
// Creates sub-agent conversations and runs them through the shared agent loop.

import { agentConfig } from "../config/agent.config";
import { systemPromptContent } from "../prompts/content.prompt";
import { MAX_SUB_AGENT_DEPTH } from "../types/constants";

import type { ChatMessages } from "../types/groq.types";

import { runAgentLoop } from "./mainAgentLoop";

export async function runSubAgent(
  task: string,
  depth: number,
): Promise<string> {
  const subMessages: ChatMessages = [
    {
      role: "system",
      content: `
${systemPromptContent}

You are currently operating as a sub-agent.

Your current delegation depth is ${depth}.

Your responsibility is limited to the task provided in the user message.

Modify only files necessary for your assigned task.
If another file must change, explain why and avoid conflicting with other agents.

Return a report containing:
- Your depth.
- Files created or modified, with exact paths.
- Commands actually executed.
- Verification results.
- Results returned by child agents, if any.
- Remaining work or blockers.

Never fabricate execution results.

${
  depth >= MAX_SUB_AGENT_DEPTH
    ? "You are at maximum depth. Do not delegate further."
    : "You may delegate independent subtasks when genuinely useful."
}
`,
    },
    {
      role: "user",
      content: task,
    },
  ];

  const result = await runAgentLoop(
    subMessages,
    agentConfig.maxSubAgentIterations,
    `sub-agent-level-${depth}`,
    depth,
    runSubAgent,
  );

  console.log(`[sub-agent-level-${depth}] Finished.`);

  return result;
}
