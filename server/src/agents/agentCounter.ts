// agents/agentCounter.ts
// Tracks the total number of agents created during an execution.

import { MAX_TOTAL_AGENTS } from "../types/constants";

let totalAgentsCreated = 1;

// Checks whether another agent can be created.
export function canCreateAgent(): boolean {
  return totalAgentsCreated < MAX_TOTAL_AGENTS;
}

// Records the creation of a new agent.
export function incrementAgentCount(): void {
  totalAgentsCreated++;
}

// Returns the total number of agents created.
export function getTotalAgentsCreated(): number {
  return totalAgentsCreated;
}
