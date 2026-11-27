# Future Implementation Tasks

Repository: [terminal-agent](https://github.com/Sakshij2810/terminal-agent)

## 1. Four-Level Sub-Agent Hierarchy

### Already Implemented

- [x] Recursive sub-agent delegation: Main Agent → Sub-Agent 1 → 2 → 3 → 4.
- [x] Maximum sub-agent depth limit (`maxSubAgentDepth: 4`).
- [x] Maximum total agent limit (`maxTotalAgents: 10`).
- [x] Fresh conversation history for child agents.
- [x] Parent waits for child execution to complete.
- [x] One-child delegation limit.
- [x] Stale-file cleanup and output-content verification.
- [x] Maximum iteration handling and depth-limit instructions.

### Remaining Improvements

- [ ] **Reliable parent-child context passing:** Ensure findings, decisions, changed files, errors, and unresolved tasks are returned to the parent.
- [ ] **Structured agent reports:** Standardize child-agent results instead of relying only on free-form text.
- [ ] **Context preservation:** Prevent important information from being lost when results pass through multiple agent levels.
- [ ] **Summarization reliability:** Test whether repeated context summarization preserves critical instructions and task progress.
- [ ] **Delegation control:** Ensure agents complete their own assigned work before delegating further.
- [ ] **Depth-limit handling:** Ensure depth-4 agents stop cleanly instead of repeatedly attempting invalid depth-5 delegation.
- [ ] **End-to-end hierarchy tests:** Verify actual tool execution, file ownership, file contents, and successful verification at every level.

## 2. Streaming and Provider Architecture

- [ ] Refactor the existing Groq-specific provider interface into a provider-independent contract.
- [ ] Introduce normalized streaming events (`text_delta`, `tool_call`, `done`, `error`).
- [ ] Implement Groq streaming with incremental text output.
- [ ] Reconstruct fragmented tool calls before executing them.
- [ ] Integrate streaming into the main agent loop without breaking existing tool execution.
- [ ] Preserve usage, finish reasons, and complete assistant messages.
- [ ] Add provider adapters for OpenAI-compatible APIs, Gemini, and other supported providers.
- [ ] Add provider selection through configuration.
- [ ] Test streaming responses, multiple tool calls, provider errors, sub-agents, and summarization.

## 3. Web Search

- [ ] Add a Web Search tool.
- [ ] Implement result filtering, deduplication, and relevance ranking.
- [ ] Return concise excerpts to avoid unnecessary context consumption.

## 4. Reliability and Testing

- [ ] Add integration tests for the complete agent lifecycle.
- [ ] Test nested sub-agent failures and retry behavior.
- [ ] Test context limits and summarization under long conversations.
- [ ] Improve error reporting across providers, tools, and sub-agents.
- [ ] Add execution logs for agent depth, delegation, tool calls, and token usage.

---

**Current focus:** Strengthen the four-level sub-agent hierarchy, then implement streaming and a provider-independent architecture.
