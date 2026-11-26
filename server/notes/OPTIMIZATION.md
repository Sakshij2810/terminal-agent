# MyPi — Optimization Roadmap

> **Purpose:** This document records the optimization strategies to implement in MyPi as the project grows. It serves as a reference before making changes to context management, token consumption, tool execution, prompt caching, and API usage.
>
> **Core principle:** Reduce redundant context, not essential information. Never sacrifice correctness or the agent's understanding of the project just to save tokens.

---

## 1. Token Usage Tracking

**Status:** First optimization to implement.

Before optimizing token consumption, MyPi must measure its actual token usage.

### Track these metrics for every LLM request

- Input tokens (`prompt_tokens`)
- Output tokens (`completion_tokens`)
- Total tokens (`total_tokens`)
- Cached input tokens (`cached_tokens`)
- Agent label and depth
- Iteration number
- Model name
- Request duration
- Whether the request succeeded or failed

### Example usage logging

```ts
const usage = response.usage;

const promptTokens = usage?.prompt_tokens ?? 0;
const completionTokens = usage?.completion_tokens ?? 0;
const totalTokens = usage?.total_tokens ?? 0;

const cachedTokens = usage?.prompt_tokens_details?.cached_tokens ?? 0;

console.log(`[${label}] Token Usage`);
console.log(`Input tokens: ${promptTokens}`);
console.log(`Output tokens: ${completionTokens}`);
console.log(`Total tokens: ${totalTokens}`);
console.log(`Cached tokens: ${cachedTokens}`);
```

### Important

- Track usage for the main agent and every sub-agent.
- Track summarization requests separately.
- Include failed requests where usage information is available.
- Do not rely on `estimateTokens()` as the actual token count.
- Use provider-reported usage as the source of truth.

The existing `estimateTokens()` implementation based on `JSON.stringify(messages).length / 3` is only an approximation.

---

## 2. Conversation History Optimization

**Goal:** Reduce unnecessary historical context without making the LLM forget important decisions, calculations, or completed work.

### 2.1 Preserve conversation history by default

MyPi should not blindly delete old messages to reduce token usage.

The conversation history contains important information:

- Original user requirements.
- Assistant decisions.
- Tool calls and their arguments.
- Tool results.
- Calculations and previously established values.
- Implementation decisions.
- Test results.
- Errors and their resolutions.

Removing these messages without preserving their important information can cause the model to repeat work, make incorrect assumptions, or undo working implementations.

### 2.2 Divide information into three categories

| Information                                     | Recommended handling                |
| ----------------------------------------------- | ----------------------------------- |
| Original user task and requirements             | Always preserve                     |
| Recent assistant messages and tool interactions | Preserve                            |
| Older historical messages                       | Archive or summarize only when safe |

### 2.3 Introduce structured execution state

Before implementing automatic history pruning, introduce a structured execution-state mechanism.

It should preserve the important facts about the current task independently of the conversation history.

Suggested structure:

```ts
interface ExecutionState {
  originalTask: string;

  implementationStatus: {
    completed: string[];
    inProgress: string[];
    pending: string[];
  };

  importantDecisions: string[];

  verifiedFacts: string[];

  calculatedValues: Record<string, unknown>;

  testResults: string[];

  knownErrors: string[];

  remainingWork: string[];

  importantConstraints: string[];
}
```

This is a conceptual structure. Adapt it to MyPi's existing architecture before implementation.

### 2.4 Execution-state example

```text
ORIGINAL TASK:
Build a Daily Journal application.

IMPLEMENTATION STATUS:
- index.html created.
- style.css created.
- script.js created.
- LocalStorage persistence implemented.

VERIFIED:
- All three files exist.
- JavaScript syntax check passed.
- Task filtering works.

IMPORTANT DECISIONS:
- Vanilla JavaScript only.
- No external dependencies.
- Existing HTML structure must be preserved.

CURRENT STATE:
- Core implementation is complete.
- Responsive design still needs verification.

DO NOT:
- Recreate existing files unnecessarily.
- Replace working functionality without a reason.
```

### 2.5 Safe history summarization

When the conversation becomes too large:

1. Preserve the original user task.
2. Preserve recent conversation messages.
3. Generate an execution-state summary.
4. Preserve important decisions, calculations, tool outcomes, and test results.
5. Verify that the summary contains the information required to continue.
6. Only then consider removing older messages from the active context.

Never summarize only the general topic of a conversation. Preserve concrete facts and values.

### 2.6 Filesystem as a source of truth

The filesystem is an important source of truth for coding tasks.

Before repeating implementation work, the agent can inspect the relevant files and verify the current state.

However, filesystem inspection cannot recover every previous decision, calculation, or test result. Those must be preserved in execution state or other records.

**Rule:** Do not assume that inspecting the code replaces preserving important conversation knowledge.

---

## 3. Bash Output Optimization

**Goal:** Avoid sending unnecessarily large tool outputs to the LLM while preserving the ability to retrieve the complete original result.

### 3.1 Do not silently truncate tool output

Blindly truncating output can remove important information.

For example, truncating a test log might hide the actual failure. Truncating a configuration file might hide a required dependency.

The model must never be led to believe that a partial output is complete.

### 3.2 Prefer targeted commands

Instead of reading an entire file:

```bash
cat package-lock.json
```

Prefer retrieving the specific information required:

```bash
cat package.json
```

Or:

```bash
grep -n '"typescript"' package-lock.json | head -10
```

For large source files:

```bash
sed -n '100,180p' src/index.ts
```

For focused repository inspection:

```bash
find src -maxdepth 2 -type f
```

Avoid unnecessarily inspecting unrelated directories.

### 3.3 Preserve complete outputs when they matter

Important outputs should remain complete and accessible.

Examples:

- TypeScript errors.
- Test failures.
- Build errors.
- Database migration errors.
- Relevant Git diffs.
- Important configuration values.

Do not discard these results simply because they are large.

### 3.4 Store large outputs separately

For large command outputs, preserve the original output in a log file and send a useful summary to the LLM.

Example:

```text
Command: npm test

Exit code: 1

Summary:
- 198 tests passed.
- 2 tests failed.

Failures:

1. faces.test.ts
   Expected 200, received 500.

2. people.test.ts
   Expected person to be deleted.

Full output:
.agent-logs/test-run-001.log
```

The agent should be able to retrieve the complete log when necessary.

### 3.5 Clearly identify partial outputs

If an output is shortened, include an explicit marker:

```text
[OUTPUT PARTIALLY OMITTED]

First 100 lines:
...

Last 100 lines:
...

Full output saved at:
.agent-logs/output-001.log
```

The agent must understand that it has received only an excerpt.

### 3.6 Recommended output-handling strategy

| Output type              | Recommended handling                                     |
| ------------------------ | -------------------------------------------------------- |
| Small command output     | Preserve completely                                      |
| TypeScript errors        | Preserve relevant complete errors                        |
| Test failures            | Preserve failure summaries and full logs                 |
| Large JSON files         | Query specific properties                                |
| Large source files       | Read relevant line ranges                                |
| Large directory listings | Use targeted directory inspection                        |
| Git diffs                | Preserve relevant changes; retrieve full diff if needed  |
| Build logs               | Summarize, retain original, retrieve details when needed |

**Important distinction:**

- Actual tool output = what the command really returned.
- Context representation = what MyPi sends to the LLM.

These do not need to be identical, but the context representation must accurately disclose omissions and provide a way to retrieve the original output.

---

## 4. System Prompt and Tool Description Optimization

**Goal:** Reduce unnecessary instructions and tool-description tokens without removing important behavioral rules.

### 4.1 Keep the system prompt generic

The system prompt should describe MyPi's general responsibilities and operating principles.

It should cover:

- Autonomous coding behavior.
- Codebase inspection.
- Implementation standards.
- Tool usage.
- Security.
- Testing and verification.
- Error handling.
- Delegation.
- Context management.
- Completion criteria.

Task-specific requirements should remain in the user prompt.

For example, instructions for building a To-do application should not be permanently included in the generic system prompt.

### 4.2 Optimize tool descriptions

Tool descriptions should explain:

- What the tool does.
- When to use it.
- Required parameters.
- Important constraints.
- Expected output.

Avoid repeating instructions already present in the system prompt.

### 4.3 Avoid unnecessary tool definitions

Only provide the tools needed for the current agent's responsibilities.

For example:

- Main agent: Bash, file writing, and delegation when permitted.
- Sub-agent: Only the tools required for its assigned task.

Do not expose unnecessary tools to every agent.

### 4.4 Avoid conflicting instructions

Keep one authoritative instruction for each behavior.

For example, filesystem inspection restrictions should not contradict one another across the system prompt and Bash tool description.

---

## 5. Groq Prompt Caching Optimization

**Goal:** Monitor automatic prompt caching and improve cache efficiency.

Groq supports automatic prompt caching for `openai/gpt-oss-20b`.

No manual cache implementation is required.

### 5.1 How it works

Groq can reuse computation for matching prompt prefixes.

Potentially cacheable content includes:

- System prompt.
- Tool definitions and schemas.
- Previous conversation history.
- Static instructions.

For example:

```text
Request 1:
System prompt + Tools + User message

Request 2:
System prompt + Tools + Previous history + New message

Request 3:
System prompt + Tools + Previous history + New message
```

When the beginning of the request matches a previously cached prefix, Groq may reuse that computation.

### 5.2 Important caching rules

- Keep static prompt sections consistent.
- Avoid unnecessarily changing the system prompt between requests.
- Keep tool definitions stable when possible.
- Preserve the order of static prompt content.
- Cache hits require exact prefix matching.
- Cache availability is not guaranteed.
- Groq manages cache expiration automatically.

Prompt caching does not replace context optimization. The model still needs relevant context to perform the task.

### 5.3 Track cache usage

Read:

```ts
const cachedTokens = response.usage?.prompt_tokens_details?.cached_tokens ?? 0;
```

Calculate:

```ts
const cacheHitPercentage =
  promptTokens > 0 ? (cachedTokens / promptTokens) * 100 : 0;
```

Log:

```text
Input tokens: 5000
Cached tokens: 4200
Cache hit rate: 84%
```

Track this across multiple requests rather than judging caching from a single request.

### 5.4 Important distinction

Cached tokens are still included in `prompt_tokens` in the usage response.

Do not subtract cached tokens from the reported total usage blindly.

Groq documents that cached tokens do not count toward rate limits, subject to its rate-limit processing behavior.

---

## 6. Groq API Rate Limits and Monitoring

**Goal:** Understand and monitor the limits that can interrupt MyPi executions.

### 6.1 Official Groq links

| Resource                             | Link                                         |
| ------------------------------------ | -------------------------------------------- |
| Groq Rate Limits Documentation       | https://console.groq.com/docs/rate-limits    |
| Groq Prompt Caching Documentation    | https://console.groq.com/docs/prompt-caching |
| Groq Console                         | https://console.groq.com/                    |
| Groq Usage and Billing Documentation | https://console.groq.com/docs/billing-faqs   |

Use the Groq Console's organization limits/settings page to check the exact limits currently assigned to your account. The documentation provides general model limits, which may differ from your organization's actual limits.

### 6.2 Understand the limit terminology

| Abbreviation | Meaning                  | Time window |
| ------------ | ------------------------ | ----------- |
| RPM          | Requests per minute      | 1 minute    |
| RPD          | Requests per day         | 1 day       |
| TPM          | Tokens per minute        | 1 minute    |
| TPD          | Tokens per day           | 1 day       |
| ITPM         | Input tokens per minute  | 1 minute    |
| OTPM         | Output tokens per minute | 1 minute    |

A request can fail when any applicable limit is exceeded.

### 6.3 MyPi's observed Groq limits

Based on the API error logs from the `openai/gpt-oss-20b` model:

| Limit | Observed value | Meaning                 |
| ----- | -------------: | ----------------------- |
| RPM   |             30 | 30 requests per minute  |
| RPD   |          1,000 | 1,000 requests per day  |
| TPM   |          8,000 | 8,000 tokens per minute |
| TPD   |        200,000 | 200,000 tokens per day  |

These values also appear in Groq's current published model table for `openai/gpt-oss-20b`. However, always verify the limits assigned to your organization in the Groq Console.

### 6.4 Understand the rate-limit headers

Groq provides useful response headers:

| Header                           | Meaning                                             |
| -------------------------------- | --------------------------------------------------- |
| `x-ratelimit-limit-requests`     | Requests-per-day limit                              |
| `x-ratelimit-remaining-requests` | Remaining requests per day                          |
| `x-ratelimit-reset-requests`     | Time until request quota resets                     |
| `x-ratelimit-limit-tokens`       | Tokens-per-minute limit                             |
| `x-ratelimit-remaining-tokens`   | Remaining tokens per minute                         |
| `x-ratelimit-reset-tokens`       | Time until token-per-minute quota resets            |
| `retry-after`                    | Suggested wait before retrying after a 429 response |

**Important:** The token headers above refer to TPM, not TPD. Do not interpret `x-ratelimit-remaining-tokens` as the remaining daily token allowance.

### 6.5 Handle rate-limit errors

When Groq returns HTTP 429:

1. Identify which limit was exceeded.
2. Read the error message and available headers.
3. Respect `retry-after` when provided.
4. Avoid immediately retrying the same request.
5. Preserve the current execution state.
6. Resume safely after the limit allows another request.

Do not restart the entire coding task just because an API request was rate-limited.

---

## 7. Sub-Agent Token Optimization

**Goal:** Avoid unnecessary context and duplicated work across agents.

### Recommended practices

- Give each sub-agent a complete, standalone task.
- Pass only the context relevant to that task.
- Avoid sending the entire main-agent conversation unnecessarily.
- Define the expected output clearly.
- Ask sub-agents to report changed files, decisions, test results, and unresolved issues.
- Avoid assigning overlapping tasks to multiple agents.
- Track token usage separately for each sub-agent.
- Preserve important sub-agent results in the main execution state.

### Example sub-agent result

```text
TASK:
Implement the application's sidebar.

COMPLETED:
- Created Sidebar component.
- Added navigation items.
- Added active-state styling.

FILES CHANGED:
- src/components/Sidebar.tsx
- src/components/Sidebar.css

VERIFIED:
- TypeScript compilation passed.

IMPORTANT DECISIONS:
- Reused existing navigation configuration.

REMAINING:
- Mobile responsiveness requires verification.
```

The main agent should receive this concise, factual report rather than unnecessary internal discussion.

---

## 8. Context Budget Management

**Goal:** Keep requests within model context and provider limits.

### Recommended practices

- Measure actual prompt tokens.
- Monitor context growth across iterations.
- Keep the original user task available.
- Preserve recent interactions.
- Maintain structured execution state.
- Retrieve large tool outputs only when required.
- Avoid repeatedly reading unchanged files.
- Avoid repeatedly sending irrelevant historical information.
- Account for tool definitions and system instructions.
- Account for summarization requests separately.

### Important distinction

There are two different limits:

1. **Model context window:** Maximum context the model can process in a request.
2. **Groq rate limits:** Maximum requests or tokens permitted within a specific time window.

Optimizing the context window does not automatically solve daily or per-minute rate limits.

---

## 9. Reliability Rules

These rules must be followed during every optimization.

1. Never remove the original user task.
2. Never silently truncate tool output.
3. Never discard important calculations or established values.
4. Never claim that partial output represents the complete result.
5. Never remove test results without preserving their relevant facts.
6. Never assume filesystem inspection recovers every previous decision.
7. Never summarize execution state without preserving pending work.
8. Never repeat completed implementation work without a reason.
9. Never claim tests passed unless they were actually executed.
10. Always retain access to important original tool outputs.

---

## 10. Recommended Implementation Order

Optimization should be implemented incrementally. Measure before changing behavior.

| Priority | Optimization                   | Goal                                     |
| -------: | ------------------------------ | ---------------------------------------- |
|        1 | Token usage tracking           | Understand actual consumption            |
|        2 | Groq cache monitoring          | Measure cache efficiency                 |
|        3 | System prompt optimization     | Reduce unnecessary instructions          |
|        4 | Tool description optimization  | Reduce redundant tool context            |
|        5 | Targeted Bash output           | Avoid unnecessary tool-result tokens     |
|        6 | Large output storage           | Preserve complete original results       |
|        7 | Structured execution state     | Preserve important project knowledge     |
|        8 | Sub-agent context optimization | Reduce duplicated context                |
|        9 | Safe history summarization     | Manage long conversations                |
|       10 | Automatic history pruning      | Remove only safely preserved information |

**Do not implement automatic history pruning before structured execution state and safe summarization are working.**

---

## 11. Definition of Done

An optimization should be considered complete only when:

- [ ] Actual token usage is measurable.
- [ ] Main-agent and sub-agent usage is tracked.
- [ ] Summarization token usage is tracked.
- [ ] Cache hits and cache-hit percentage are measurable.
- [ ] Important conversation history is preserved.
- [ ] Execution state captures completed and pending work.
- [ ] Large Bash outputs remain retrievable.
- [ ] Partial outputs are clearly identified.
- [ ] System prompts and tool descriptions avoid unnecessary duplication.
- [ ] Rate-limit errors are handled without losing task progress.
- [ ] The agent does not unnecessarily repeat completed work.
- [ ] Existing coding-agent functionality continues to work.

---

## Final Principle

**MyPi should become more token-efficient without becoming less intelligent, less reliable, or less aware of its previous work.**

The objective is not to send the smallest possible prompt.

The objective is to send the smallest prompt that still contains everything the model needs to make the correct next decision.

Optimize context, preserve knowledge, retain original evidence, and measure every improvement.
