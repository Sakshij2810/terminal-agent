import React, { useState } from "react";
import { Box, Text } from "ink";

import Header from "./components/Header";
import PromptHistory from "./components/PromptHistory";
import PromptInput from "./components/PromptInput";
import StatusBar from "./components/StatusBar";

import { APP_CONFIG } from "./config/config";
import { executeAgent } from "./services/agentService";

import type { PromptEntry } from "./types";

export default function App() {
  const [history, setHistory] = useState<PromptEntry[]>([]);
  const [status, setStatus] = useState("Ready");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (content: string) => {
    const entry: PromptEntry = {
      id: Date.now(),
      content,
      timestamp: new Date(),
    };

    setHistory((previous) => [...previous, entry]);
    setBusy(true);
    setStatus("Running");

    try {
      const result = await executeAgent(content);

      setHistory((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          content: result.answer || "Agent returned an empty response.",
          timestamp: new Date(),
        },
      ]);

      setStatus("Ready");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";

      setHistory((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          content: `Error: ${message}`,
          timestamp: new Date(),
        },
      ]);

      setStatus("Error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box flexDirection="column" paddingX={1}>
      <Header
        version={APP_CONFIG.version}
        model={APP_CONFIG.model}
        cwd={process.cwd()}
      />

      <PromptHistory entries={history} />

      {busy && (
        <Box marginY={1}>
          <Text color="yellow">● Sakshi's code is working...</Text>
        </Box>
      )}

      <Box marginTop={1}>
        <PromptInput onSubmit={handleSubmit} disabled={busy} />
      </Box>

      <StatusBar
        provider={APP_CONFIG.provider}
        model="default"
        mode={`/${APP_CONFIG.mode}`}
        status={status}
      />
    </Box>
  );
}
