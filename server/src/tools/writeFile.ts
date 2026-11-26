// tools/writeFile.ts

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export async function runWriteFile(filePath: string, content: string) {
  const root = process.cwd();
  const absolutePath = path.resolve(root, filePath);

  // Prevent writing outside the current project.
  if (absolutePath !== root && !absolutePath.startsWith(root + path.sep)) {
    throw new Error("File path is outside the project directory.");
  }

  await mkdir(path.dirname(absolutePath), { recursive: true });
  await writeFile(absolutePath, content, "utf8");

  return {
    success: true,
    path: filePath,
    message: "File written successfully.",
  };
}
