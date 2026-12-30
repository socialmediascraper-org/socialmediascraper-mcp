#!/usr/bin/env node
/**
 * socialmediascraper-mcp — MCP configuration helper & workflow URL directory
 * for Social Media Scraper (https://socialmediascraper.org/mcp/).
 */

const WORKFLOWS = [
  "youtube-research",
  "tiktok-research",
  "instagram-research",
  "reddit-research",
  "comment-research",
  "transcript-research",
  "ad-library-research",
  "github-research",
];

const args = process.argv.slice(2);
const cmd = args[0] || "--help";

if (cmd === "workflows") {
  for (const wf of WORKFLOWS) {
    console.log(`${wf}: https://socialmediascraper.org/mcp/workflows/${wf}`);
  }
  process.exit(0);
}

if (cmd === "config") {
  const workflow = args[1];
  const url = workflow
    ? `https://socialmediascraper.org/mcp/workflows/${workflow}`
    : "https://socialmediascraper.org/mcp";
  const cfg = {
    mcpServers: {
      socialmediascraper: {
        type: "http",
        url,
      },
    },
  };
  console.log(JSON.stringify(cfg, null, 2));
  process.exit(0);
}

console.log(`socialmediascraper-mcp — Hosted OAuth MCP helper for https://socialmediascraper.org/mcp/

Quick Setup:
  Claude Code: claude mcp add --transport http socialmediascraper https://socialmediascraper.org/mcp
  Codex:       codex mcp add socialmediascraper --url https://socialmediascraper.org/mcp && codex mcp login socialmediascraper

Commands:
  socialmediascraper-mcp config [workflow]   Print mcpServers JSON block
  socialmediascraper-mcp workflows           List all 8 task-scoped workflow MCP endpoints
`);
