// tools/definitions.ts

// Defines the tool schemas exposed to the LLM.

import {
  bashDescription,
  getWeatherDescription,
  subAgentDescription,
} from "../prompts/description.prompt";

import type { ChatFunctionTool } from "../types/groq.types";

// Tools available to both main agents and sub-agents.
export const baseTools: ChatFunctionTool[] = [
  {
    type: "function",
    function: {
      name: "bash",
      description: bashDescription,
      parameters: {
        type: "object",
        properties: {
          command: {
            type: "string",
            description: "The terminal command to execute.",
          },
        },
        required: ["command"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_weather",
      description: getWeatherDescription,
      parameters: {
        type: "object",
        properties: {
          city: {
            type: "string",
            description: "Name of the city.",
          },
        },
        required: ["city"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "write_file",
      description: "Create or overwrite a file.",
      parameters: {
        type: "object",
        properties: {
          path: {
            type: "string",
            description: "Relative file path.",
          },
          content: {
            type: "string",
            description: "Complete file content.",
          },
        },
        required: ["path", "content"],
      },
    },
  },
];

// Creates the delegation tool separately so it can be enabled by depth.
export function createSubAgentTool(): ChatFunctionTool {
  return {
    type: "function",
    function: {
      name: "sub_agent",
      description: subAgentDescription,
      parameters: {
        type: "object",
        properties: {
          task: {
            type: "string",
            description: "A complete standalone task for the child agent.",
          },
        },
        required: ["task"],
      },
    },
  };
}
