# MyPi – Local AI Coding Agent

MyPi is a local AI-powered coding agent built with **Bun, TypeScript, Groq, and React Ink**. It can understand coding tasks, execute terminal commands, create and modify files, and delegate work to sub-agents.

## Features

- **AI-powered coding:** Uses Groq LLMs to understand and execute coding tasks.
- **Terminal interface:** Interactive CLI built with React Ink.
- **Tool execution:** Supports Bash commands, file creation, and weather lookup.
- **Multi-agent architecture:** Delegates tasks to sub-agents for complex workflows.
- **Context management:** Estimates token usage and summarizes conversation history.
- **Execution limits:** Configurable iteration, agent, and delegation-depth limits.

## Tech Stack

| Technology              | Purpose                               |
| ----------------------- | ------------------------------------- |
| Bun                     | Runtime and package manager           |
| TypeScript              | Application development               |
| Groq API                | LLM inference                         |
| React Ink               | Terminal UI                           |
| Node.js-compatible APIs | Tool execution and HTTP communication |

## Project Structure

```text
terminal-agent/
├── server/
│   ├── src/
│   │   ├── agents/          # Main agent and sub-agents
│   │   ├── config/          # Agent and LLM configuration
│   │   ├── context/         # Context summarization
│   │   ├── helpers/         # Utility functions
│   │   ├── llm/             # LLM interfaces and calls
│   │   ├── orchestration/   # Agent orchestration
│   │   ├── prompts/         # System and tool prompts
│   │   ├── providers/       # LLM providers
│   │   ├── tools/           # Agent tools
│   │   └── types/           # TypeScript types
│   └── index.ts             # HTTP API server
│
└── client/
    ├── src/
    │   ├── components/      # Terminal UI components
    │   ├── hooks/           # Custom React hooks
    │   ├── services/        # Backend API communication
    │   ├── App.tsx          # Main terminal application
    │   └── index.tsx        # Client entry point
    └── index.ts
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/)
- Groq API key from [Groq Console](https://console.groq.com/)

### 1. Clone the repository

```bash
git clone https://github.com/Sakshij2810/terminal-agent.git
cd terminal-agent
```

### 2. Configure the server

```bash
cd server
bun install
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
PORT=3000
```

### 3. Configure the client

Open another terminal:

```bash
cd client
bun install
```

### 4. Start MyPi

Start the backend:

```bash
cd server
bun run dev
```

Start the terminal client in another terminal:

```bash
cd client
bun run dev
```

## API Endpoints

| Method | Endpoint         | Description           |
| ------ | ---------------- | --------------------- |
| GET    | `/health`        | Check server health   |
| POST   | `/api/agent/run` | Execute an agent task |

Example request:

```json
{
  "prompt": "Create a simple Todo application"
}
```

## Configuration

Agent behavior can be customized in:

```text
server/src/config/agent.config.ts
```

Configure maximum iterations, sub-agent depth, total agents, and input token limits.

## Roadmap

- [ ] Streaming AI responses in the terminal
- [ ] Improved terminal interaction and output rendering
- [ ] Conversation and execution history
- [ ] More development tools
- [ ] Improved multi-agent orchestration
- [ ] Support for additional LLM providers

## Author

**Sakshi Jadhav**

- GitHub: [@Sakshij2810](https://github.com/Sakshij2810)

---

_Built to explore AI agents, tool calling, multi-agent orchestration, and autonomous software development._
