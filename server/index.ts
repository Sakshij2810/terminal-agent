import { main as runAgent } from "./src/orchestration/agentOrchestrator";

const PORT = Number(process.env.PORT || 3000);

const server = Bun.serve({
  port: PORT,

  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({
        success: true,
        name: "MyPi Server",
        status: "running",
      });
    }

    if (request.method === "POST" && url.pathname === "/api/agent/run") {
      try {
        const body = (await request.json()) as {
          prompt?: unknown;
        };

        if (typeof body.prompt !== "string" || !body.prompt.trim()) {
          return Response.json(
            { success: false, error: "A valid prompt is required." },
            { status: 400 },
          );
        }

        const result = await runAgent(body.prompt);

        return Response.json({
          success: true,
          ...result,
        });
      } catch (error) {
        console.error("Agent execution failed:", error);

        return Response.json(
          {
            success: false,
            error:
              error instanceof Error
                ? error.message
                : "Agent execution failed.",
          },
          { status: 500 },
        );
      }
    }

    return Response.json(
      { success: false, error: "Route not found." },
      { status: 404 },
    );
  },
});

console.log(`\nMyPi server running at http://localhost:${server.port}`);
console.log(`Health: http://localhost:${server.port}/health`);
