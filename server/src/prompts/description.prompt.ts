// prompts/description.prompt.ts

export const getWeatherDescription = "Get the current weather of a city.";

export const subAgentDescription =
  "Delegate a difficult, self-contained task to a child coding agent. " +
  "The child receives fresh conversation history and access to Bash, weather, " +
  "and file-writing tools. It may delegate further if agent limits allow. " +
  "Provide a complete, standalone task description with relevant context, " +
  "requirements, constraints, and expected results.";

export const bashDescription = `
Execute Bash commands in the current repository.

IMPORTANT:
- Never use ls -R or recursively scan the entire working directory with find ..
- Never recursively inspect node_modules, .git, dist, or build.
- Prefer targeted directory listings, searches, and file inspection.
- Use task-specific paths instead of scanning the entire repository.
- Examples:
  - pwd
  - ls -la
  - ls -la src/
  - find src/ -maxdepth 2 -type f
  - cat package.json
  - cat README.md
  - sed -n '1,160p' src/index.ts
Keep command output focused and relevant.
Do not hide important errors or silently truncate output.
`;
