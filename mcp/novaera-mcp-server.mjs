#!/usr/bin/env node
/**
 * NOVAERA Studio — Local Stdio MCP Server
 *
 * Bridges any MCP client (Antigravity, Cursor, Claude Desktop, Windsurf)
 * directly to your live NOVAERA site (`/api/mcp`).
 *
 * Environment variables:
 *   NOVAERA_MCP_URL     (default: http://localhost:3000/api/mcp)
 *   NOVAERA_MCP_API_KEY (optional Bearer token if configured on server)
 */

import readline from "node:readline";

const ENDPOINT = process.env.NOVAERA_MCP_URL || "http://localhost:3000/api/mcp";
const API_KEY = process.env.NOVAERA_MCP_API_KEY || "";

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

function writeMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + "\n");
}

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }

  // Notifications without an id do not expect a response
  if (req.id === undefined && req.method?.startsWith("notifications/")) {
    return;
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (API_KEY) {
      headers["Authorization"] = `Bearer ${API_KEY}`;
    }

    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(req),
    });

    const data = await res.json();
    writeMessage(data);
  } catch (err) {
    writeMessage({
      jsonrpc: "2.0",
      id: req.id ?? null,
      error: {
        code: -32000,
        message: `Failed to reach ${ENDPOINT}: ${
          err instanceof Error ? err.message : String(err)
        }`,
      },
    });
  }
});
