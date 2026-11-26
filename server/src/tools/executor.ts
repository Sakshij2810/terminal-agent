// tools/executor.ts
// Dispatches LLM tool calls to their corresponding implementations.

import { runBash } from "./bash";
import { runGetWeather } from "./getWeather";
import { runWriteFile } from "./writeFile";

import { canCreateAgent, incrementAgentCount } from "../agents/agentCounter";

import { MAX_SUB_AGENT_DEPTH, MAX_TOTAL_AGENTS } from "../types/constants";

import type { ChatMessage, ChatToolCall } from "../types/groq.types";

// Receives the sub-agent implementation without importing it directly.
export type SubAgentRunner = (task: string, depth: number) => Promise<string>;

// Executes a tool call and returns its result.
export async function runTool(
  toolCall: ChatToolCall,
  depth: number,
  runSubAgent?: SubAgentRunner,
) {
  const name = toolCall.function.name;

  const args = JSON.parse(toolCall.function.arguments);

  switch (name) {
    case "bash": {
      const { command } = args as { command: string };

      console.log("\nTool: Bash");

      return runBash(command);
    }

    case "get_weather": {
      const { city } = args as { city: string };

      console.log(`\nTool: get_weather ${city}`);

      return runGetWeather(city);
    }

    case "write_file": {
      const { path: filePath, content } = args as {
        path: string;
        content: string;
      };

      return runWriteFile(filePath, content);
    }

    case "sub_agent": {
      if (depth >= MAX_SUB_AGENT_DEPTH) {
        return {
          success: false,
          error: `Maximum sub-agent depth (${MAX_SUB_AGENT_DEPTH}) reached.`,
        };
      }

      if (!runSubAgent) {
        return {
          success: false,
          error: "Sub-agent runner was not provided.",
        };
      }

      if (!canCreateAgent()) {
        return {
          success: false,
          error: `Maximum total agent limit (${MAX_TOTAL_AGENTS}) reached.`,
        };
      }

      const { task } = args as { task: string };

      console.log(`\n[DELEGATION] ${depth} -> ${depth + 1}`);
      console.log(`[SUB-AGENT TASK] ${task}`);

      incrementAgentCount();

      const result = await runSubAgent(task, depth + 1);

      return {
        success: true,
        delegatedToDepth: depth + 1,
        result,
      };
    }

    default:
      return {
        success: false,
        error: `Unknown tool: ${name}`,
      };
  }
}

// Converts tool execution results into LLM-compatible tool messages.
export async function getToolResponse(
  toolCall: ChatToolCall,
  depth: number,
  runSubAgent?: SubAgentRunner,
): Promise<ChatMessage> {
  try {
    const result = await runTool(toolCall, depth, runSubAgent);

    return {
      role: "tool",
      tool_call_id: toolCall.id,
      content: JSON.stringify(result),
    };
  } catch (error) {
    return {
      role: "tool",
      tool_call_id: toolCall.id,
      content: JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : String(error),
      }),
    };
  }
}
