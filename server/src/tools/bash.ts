// tools/bash.ts

// Executes shell commands and limits output returned to the agent.

import { exec } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(exec);

const MAX_OUTPUT_CHARS = 12_000;

// Prevents large command outputs from consuming excessive context.
function limitOutput(output: string): string {
  if (output.length <= MAX_OUTPUT_CHARS) {
    return output;
  }

  return output.slice(0, MAX_OUTPUT_CHARS) + "\n\n[OUTPUT TRUNCATED]";
}

export async function runBash(command: string) {
  console.log(`\n$ ${command}`);

  try {
    const result = await execAsync(command, {
      cwd: process.cwd(),
      timeout: 30_000,
      maxBuffer: 10 * 1024 * 1024,
    });

    const combinedOutput = [
      result.stdout.toString(),
      result.stderr.toString(),
    ].join("\n");

    console.log("[BASH RESULT]", {
      exitCode: 0,
      outputLength: combinedOutput.length,
      preview: combinedOutput.slice(0, 1000),
    });

    return {
      exitCode: 0,
      output: limitOutput(combinedOutput),
    };
  } catch (error) {
    const execError = error as Error & {
      code?: number | string;
      stdout?: string;
      stderr?: string;
    };

    const combinedOutput = [
      execError.stdout ?? "",
      execError.stderr ?? String(error),
    ].join("\n");

    const exitCode = typeof execError.code === "number" ? execError.code : 1;

    console.log("[BASH RESULT]", {
      exitCode,
      outputLength: combinedOutput.length,
      preview: combinedOutput.slice(0, 1000),
    });

    return {
      exitCode,
      output: limitOutput(combinedOutput),
    };
  }
}
