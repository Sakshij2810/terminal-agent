import { API_BASE_URL } from "../config/config";

export interface AgentResponse {
  success: boolean;
  answer?: string;
  duration?: number;
  totalAgents?: number;
  error?: string;
}

export async function executeAgent(prompt: string): Promise<AgentResponse> {
  const response = await fetch(`${API_BASE_URL}/api/agent/run`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ prompt }),
  });

  const result = (await response.json()) as AgentResponse;

  if (!response.ok || !result.success) {
    throw new Error(result.error || `Server error: ${response.status}`);
  }

  return result;
}
