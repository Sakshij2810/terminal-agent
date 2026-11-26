import React from "react";
import { Box, Text } from "ink";
import type { PromptEntry } from "../types";

interface PromptHistoryProps {
  entries: PromptEntry[];
}

export default function PromptHistory({ entries }: PromptHistoryProps) {
  if (entries.length === 0) return null;

  return (
    <Box flexDirection="column" marginTop={1}>
      {entries.map((entry) => (
        <Box key={entry.id} flexDirection="column" marginBottom={1}>
          <Box>
            <Text color="cyan" bold>
              {"> "}
            </Text>
            <Text color="white">{entry.content}</Text>
          </Box>
          <Text color="gray"> Submitted</Text>
        </Box>
      ))}
    </Box>
  );
}
