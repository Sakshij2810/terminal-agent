//agents/mainAgentLoop.ts
// Runs the agent's LLM and tool-execution loop.

import { estimateTokens } from "../helpers";

import { baseTools, createSubAgentTool } from "../tools/definitions";
import { getToolResponse } from "../tools/executor";
import type { SubAgentRunner } from "../tools/executor";

import { MAX_INPUT_TOKENS, MAX_SUB_AGENT_DEPTH } from "../types/constants";

import type { ChatFunctionTool, ChatMessages } from "../types/groq.types";

import { callLLM } from "../llm/callLLM";
import { summarizeMessages } from "../context/summarization";

/*

Your architecture versus the documented pattern

1. Send request
-> callLLM.ts

2. Receive assistant response
-> mainAgentLoop.ts

3. Append assistant tool-call message
-> messages.push(choice.message)

4. Execute local tool
-> executor.ts → bash.ts / writeFile.ts / sub-agent

5. Append tool response
-> getToolResponse() with matching tool_call_id

6. Repeat until final answer
-> while loop in mainAgentLoop.ts

*/

export async function runAgentLoop(
  messages: ChatMessages,
  maxIterations: number,
  label: string,
  depth: number = 0,
  runSubAgent?: SubAgentRunner,
): Promise<string> {
  console.log(
    `\n[AGENT START] label=${label} | depth=${depth} | maxDepth=${MAX_SUB_AGENT_DEPTH}`,
  );

  let iterationCount = 0;

  // Enable delegation only when a runner is available and depth allows it.
  const canDelegate = depth < MAX_SUB_AGENT_DEPTH && runSubAgent !== undefined;

  const tools: ChatFunctionTool[] = canDelegate
    ? [...baseTools, createSubAgentTool()]
    : baseTools;

  // 6. Repeat until final answer
  while (iterationCount < maxIterations) {
    iterationCount++;

    console.log(
      `\n========== ${label.toUpperCase()} ITERATION ${iterationCount} ==========`,
    );

    const estimatedTokens = estimateTokens(messages, tools);

    console.log(`[${label}] Estimated input tokens: ${estimatedTokens}`);

    // Compact the conversation before it exceeds the context limit.
    if (estimatedTokens > MAX_INPUT_TOKENS) {
      console.log(`[${label}] Context limit reached. Summarizing...`);

      await summarizeMessages(messages);

      if (estimateTokens(messages, tools) > MAX_INPUT_TOKENS) {
        throw new Error(
          `[${label}] Context is still too large after summarization.`,
        );
      }
    }

    // 1. Send request
    const response = await callLLM(messages, tools);

    const usage = response.usage;

    console.log(`[${label}] Actual token usage:`, {
      prompt: usage?.prompt_tokens,
      completion: usage?.completion_tokens,
      total: usage?.total_tokens,
    });

    // 2. Receive assistant response
    const choice = response.choices[0];

    console.log(`[${label}] Finish reason: ${choice?.finish_reason}`);

    console.log(`[${label}] Completion usage:`);
    console.dir(response.usage, { depth: null });

    console.log(`[${label}] Assistant response:`);
    console.dir(choice?.message, { depth: null });

    if (!choice) {
      throw new Error("Expected LLM to return a choice.");
    }

    if (choice.finish_reason === "length") {
      throw new Error(`[${label}] Model reached its completion-token limit.`);
    }

    // 3. Append assistant tool-call message
    // Preserve the assistant message containing the tool calls.
    messages.push(choice.message);

    const toolCalls = choice.message.tool_calls;

    // Return the assistant's final response when no tools are requested.
    if (!toolCalls || toolCalls.length === 0) {
      const content = choice.message.content;

      if (typeof content === "string" && content.trim().length > 0) {
        console.log(`\n[${label}] Model finished its task.`);
        return content;
      }

      throw new Error(
        `Model returned neither tool calls nor text. Finish reason: ${choice.finish_reason}`,
      );
    }

    // Execute requested tools and append their results.
    for (const toolCall of toolCalls) {
      // 4. Execute local tool
      const toolResponse = await getToolResponse(toolCall, depth, runSubAgent);

      // 5. Append tool response
      messages.push(toolResponse);
    }
  }

  throw new Error(
    `${label} did not complete within ${maxIterations} iterations.`,
  );
}
