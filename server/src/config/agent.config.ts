// config/agent.config.ts

// Defines execution limits and context settings for agents.

export const agentConfig = {
  maxInputTokens: 6000,

  maxIterations: 20,
  maxSubAgentIterations: 10,

  maxSubAgentDepth: 4,
  maxTotalAgents: 10,

  pinnedMessageCount: 2,
};
