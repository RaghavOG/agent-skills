#!/usr/bin/env node
// SessionStart hook: load project memory so a new session (or a different agent)
// starts with context. Prints HANDOFF.md "Next steps", .agent/instincts.md and the
// newest learnings. Silent when none exist.
const fs = require("fs");
const path = require("path");
let input = {};
try { input = JSON.parse(fs.readFileSync(0, "utf8") || "{}"); } catch {}
const cwd = input.cwd || process.cwd();
const read = f => { try { return fs.readFileSync(path.join(cwd, f), "utf8"); } catch { return null; } };
const out = [];
const handoff = read("HANDOFF.md");
if (handoff) {
  const m = handoff.match(/## Next steps[^\n]*\n([\s\S]*?)(\n## |$)/);
  out.push("HANDOFF.md exists. Read it before starting." + (m ? "\nNext steps:\n" + m[1].trim().split("\n").slice(0, 8).join("\n") : ""));
}
const instincts = read(".agent/instincts.md");
if (instincts) out.push("Project instincts (.agent/instincts.md):\n" + instincts.trim().split("\n").slice(0, 30).join("\n"));
const learn = read(".agent/learnings.md");
if (learn) out.push("Recent learnings:\n" + learn.trim().split("\n").filter(l => l.startsWith("- ")).slice(0, 10).join("\n"));
if (out.length) process.stdout.write(out.join("\n\n") + "\n");
