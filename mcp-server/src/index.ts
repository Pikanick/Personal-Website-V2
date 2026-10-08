import express from "express";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { createServer } from "./server.js";

const app = express();
app.use(helmet());
app.use(express.json({ limit: "10kb" }));

const mcpLimiter = rateLimit({
  windowMs: 60_000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    jsonrpc: "2.0",
    error: { code: -32000, message: "Too many requests. Please slow down." },
    id: null,
  },
});

app.get("/", (_req, res) => {
  res.json({ name: "nicolas-ramirez-mcp", status: "ok", mcpEndpoint: "/mcp" });
});

app.get("/health", (_req, res) => {
  res.status(200).send("ok");
});

app.post("/mcp", mcpLimiter, async (req, res) => {
  // Stateless mode: a fresh server + transport per request, so no session
  // bookkeeping is needed for this read-only, side-effect-free tool set.
  const server = createServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });

  res.on("close", () => {
    transport.close();
    server.close();
  });

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

const methodNotAllowed = (_req: express.Request, res: express.Response) => {
  res.status(405).json({
    jsonrpc: "2.0",
    error: { code: -32000, message: "Method not allowed. This is a stateless MCP server; use POST /mcp." },
    id: null,
  });
};
app.get("/mcp", methodNotAllowed);
app.delete("/mcp", methodNotAllowed);

// Generic fallback: never leak stack traces to the client.
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  if (!res.headersSent) {
    res.status(500).json({
      jsonrpc: "2.0",
      error: { code: -32603, message: "Internal server error" },
      id: null,
    });
  }
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => {
  console.log(`nicolas-ramirez-mcp listening on port ${port}`);
});
