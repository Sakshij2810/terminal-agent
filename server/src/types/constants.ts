// types/constants.ts

// Exposes agent configuration values as shared runtime constants.

import { agentConfig } from "../config/agent.config";

export const MAX_INPUT_TOKENS = agentConfig.maxInputTokens;

export const PINNED_MESSAGE_COUNT = agentConfig.pinnedMessageCount;

export const MAX_SUB_AGENT_DEPTH = agentConfig.maxSubAgentDepth;

export const MAX_TOTAL_AGENTS = agentConfig.maxTotalAgents;
