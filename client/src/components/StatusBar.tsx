import React from "react";
import { Box, Text } from "ink";

interface StatusBarProps {
  provider: string;
  model: string;
  mode: string;
  status: string;
}

export default function StatusBar({
  provider,
  model,
  mode,
  status,
}: StatusBarProps) {
  return (
    <Box flexDirection="column" marginTop={1}>
      <Text color="gray">{"─".repeat(60)}</Text>

      <Box justifyContent="space-between">
        <Text color="gray">
          {provider} · {model} · {mode}
        </Text>

        <Text color={status === "Ready" ? "green" : "yellow"}>● {status}</Text>
      </Box>
    </Box>
  );
}
