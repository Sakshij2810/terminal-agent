import React, { useState } from "react";
import { Box, Text } from "ink";

import Header from "./components/Header";
import PromptHistory from "./components/PromptHistory";
import PromptInput from "./components/PromptInput";
import StatusBar from "./components/StatusBar";

import type { PromptEntry } from "./types";

export default function App() {
  const [history, setHistory] = useState<PromptEntry[]>([]);
  const [status, setStatus] = useState("Ready");

  const config = {
    version: "0.1.0",
    provider: "Groq",
    model: "openai/gpt-oss-20b",
    mode: "main",
  };

  const handleSubmit = (content: string) => {
    const entry: PromptEntry = {
      id: Date.now(),
      content,
      timestamp: new Date(),
    };

    setHistory((previous) => [...previous, entry]);
    setStatus("Ready");
  };

  return (
    <Box flexDirection="column" paddingX={1}>
      <Header
        version={config.version}
        model={config.model}
        cwd={process.cwd()}
      />

      <PromptHistory entries={history} />

      <Box marginTop={1}>
        <PromptInput onSubmit={handleSubmit} />
      </Box>

      <StatusBar
        provider={config.provider}
        model="default"
        mode={`/${config.mode}`}
        status={status}
      />
    </Box>
  );
}
