import React, { useState } from "react";
import { Box, Text, useInput } from "ink";

interface PromptInputProps {
  onSubmit: (value: string) => void;
  disabled?: boolean;
}

export default function PromptInput({
  onSubmit,
  disabled = false,
}: PromptInputProps) {
  const [value, setValue] = useState("");
  const [cursor, setCursor] = useState(0);

  useInput(
    (input, key) => {
      if (disabled) return;

      // Submit prompt.
      if (key.return) {
        const trimmed = value.trim();

        if (trimmed) {
          onSubmit(trimmed);
          setValue("");
          setCursor(0);
        }

        return;
      }

      // Ctrl + J: insert a new line.
      if (input === "\n" || input === "\x0a") {
        const next = value.slice(0, cursor) + "\n" + value.slice(cursor);
        setValue(next);
        setCursor(cursor + 1);
        return;
      }

      // Move cursor.
      if (key.leftArrow) {
        setCursor((current) => Math.max(0, current - 1));
        return;
      }

      if (key.rightArrow) {
        setCursor((current) => Math.min(value.length, current + 1));
        return;
      }

      if (key.home) {
        setCursor(0);
        return;
      }

      if (key.end) {
        setCursor(value.length);
        return;
      }

      // Backspace.
      if (key.backspace || key.delete) {
        if (cursor > 0) {
          setValue(value.slice(0, cursor - 1) + value.slice(cursor));
          setCursor((current) => current - 1);
        }
        return;
      }

      // Ctrl + U: clear input.
      if (key.ctrl && input === "u") {
        setValue("");
        setCursor(0);
        return;
      }

      // Ignore control characters.
      if (key.ctrl || key.meta || !input) return;

      // Insert typed text at cursor.
      const next = value.slice(0, cursor) + input + value.slice(cursor);

      setValue(next);
      setCursor(cursor + input.length);
    },
    { isActive: !disabled },
  );

  return (
    <Box flexDirection="column">
      <Text color="gray">{"─".repeat(60)}</Text>

      <Box>
        <Text color="cyan" bold>
          {"❯ "}
        </Text>

        {value.length === 0 ? (
          <Text color="gray">{'Try "create a todo application..."'}</Text>
        ) : (
          <Text color="white">
            {value.slice(0, cursor)}
            <Text inverse>{value[cursor] ?? " "}</Text>
            {value.slice(cursor + 1)}
          </Text>
        )}
      </Box>

      <Text color="gray">{"─".repeat(60)}</Text>

      <Text color="gray">
        Enter to submit · Ctrl+J for new line · Ctrl+C to exit
      </Text>
    </Box>
  );
}
