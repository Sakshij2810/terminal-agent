import React from "react";
import { Box, Text } from "ink";

interface HeaderProps {
  version: string;
  model: string;
  cwd: string;
}

export default function Header({ version, model, cwd }: HeaderProps) {
  return (
    <Box flexDirection="column" marginBottom={1}>
      <Box>
        <Text color="cyan" bold>
          {"  ◆ "}
        </Text>
        <Text bold color="white">
          Sakshi's Code
        </Text>
      </Box>

      <Text color="gray"> Version {version}</Text>
      <Text color="gray"> {model}</Text>
      <Text color="gray"> {cwd}</Text>
    </Box>
  );
}
