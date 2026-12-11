#!/usr/bin/env node
// Claude Code status line: model, folder, git branch, and context usage bar.
// settings.json: { "statusLine": { "type": "command", "command": "node /path/to/context-meter.js" } }
const fs = require("fs");
const { execSync } = require("child_process");
let s = {};
try { s = JSON.parse(fs.readFileSync(0, "utf8") || "{}"); } catch {}
const model = s.model?.display_name || "Claude";
const dir = (s.workspace?.current_dir || process.cwd()).split(/[\\/]/).pop();
let branch = "";
try { branch = execSync("git branch --show-current", { cwd: s.workspace?.current_dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch {}
const pct = s.context_window?.used_percentage;
let meter = "";
if (typeof pct === "number") {
  const filled = Math.round(pct / 10);
  const warn = pct >= 80 ? " ⚠ write HANDOFF.md" : "";
  meter = ` | ${"█".repeat(filled)}${"░".repeat(10 - filled)} ${Math.round(pct)}%${warn}`;
}
process.stdout.write(`${model} | ${dir}${branch ? ` (${branch})` : ""}${meter}`);
