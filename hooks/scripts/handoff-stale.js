#!/usr/bin/env node
// Stop hook: if HANDOFF.md exists but project files changed after it was last
// written, ask the agent to refresh it before stopping. Opt-in: does nothing
// in repos without a HANDOFF.md. Never loops (respects stop_hook_active).
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

let input = {};
try { input = JSON.parse(fs.readFileSync(0, "utf8") || "{}"); } catch {}
if (input.stop_hook_active) process.exit(0);

const cwd = input.cwd || process.cwd();
const handoff = path.join(cwd, "HANDOFF.md");
if (!fs.existsSync(handoff)) process.exit(0);

const handoffTime = fs.statSync(handoff).mtimeMs;
let changed = [];
try {
  changed = execSync("git status --porcelain", { cwd, encoding: "utf8" })
    .split("\n").map(l => l.slice(3).trim()).filter(Boolean)
    .filter(f => f !== "HANDOFF.md");
} catch { process.exit(0); }

const newer = changed.filter(f => {
  try { return fs.statSync(path.join(cwd, f)).mtimeMs > handoffTime + 60_000; } catch { return false; }
});
if (newer.length === 0) process.exit(0);

process.stdout.write(JSON.stringify({
  decision: "block",
  reason: `HANDOFF.md is older than recent changes (${newer.slice(0, 5).join(", ")}). Update HANDOFF.md per the handoff skill, then stop.`
}));
