#!/usr/bin/env node
// AgentGuard: a dependency-free security scanner for AI agent setups.
// Usage: node scripts/agent-guard.js [paths...] [--json]
// Default paths: ~/.claude and the current directory's agent files.
const fs = require("fs");
const path = require("path");
const os = require("os");

const args = process.argv.slice(2);
const asJson = args.includes("--json");
let roots = args.filter(a => !a.startsWith("--"));
if (!roots.length) roots = [path.join(os.homedir(), ".claude"), process.cwd()];

const AGENT_FILE = /(^|[\\/])(settings(\.local)?\.json|\.mcp\.json|mcp\.json|hooks\.json|SKILL\.md|AGENTS\.md|CLAUDE\.md|GEMINI\.md|\.cursorrules|[^\\/]+\.mdc)$|[\\/](agents|commands|hooks|skills|rules)[\\/][^\\/]+\.(md|js|mjs|cjs|sh|ps1|py|json)$/;
const SKIP_DIR = new Set(["node_modules", ".git", ".next", "dist", "build", ".venv", "venv", "__pycache__", "projects", "todos", "shell-snapshots", "statsig", "plugins-cache", "file-history"]);

const RULES = [
  // secrets
  { sev: "high", id: "secret-anthropic", re: /sk-ant-[A-Za-z0-9_-]{20,}/, msg: "Anthropic API key" },
  { sev: "high", id: "secret-openai", re: /\bsk-(proj-)?[A-Za-z0-9]{32,}/, msg: "OpenAI-style API key" },
  { sev: "high", id: "secret-github", re: /\b(ghp|gho|ghs|ghu|github_pat)_[A-Za-z0-9_]{20,}/, msg: "GitHub token" },
  { sev: "high", id: "secret-aws", re: /\bAKIA[0-9A-Z]{16}\b/, msg: "AWS access key id" },
  { sev: "high", id: "secret-slack", re: /\bxox[baprs]-[A-Za-z0-9-]{10,}/, msg: "Slack token" },
  { sev: "high", id: "secret-google", re: /\bAIza[0-9A-Za-z_-]{35}\b/, msg: "Google API key" },
  { sev: "high", id: "private-key", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/, msg: "Private key" },
  { sev: "medium", id: "secret-generic", re: /["']?(api[_-]?key|secret|password|token)["']?\s*[:=]\s*["'][^"'\s$<{]{12,}["']/i, msg: "Hard-coded secret-like value" },
  // permissions
  { sev: "high", id: "perm-bypass", re: /"(defaultMode|permission_mode)"\s*:\s*"bypassPermissions"/, msg: "Permissions bypassed by default" },
  { sev: "high", id: "perm-skip", re: /dangerously-skip-permissions/, msg: "Skips all permission checks" },
  { sev: "medium", id: "perm-bash-all", re: /"Bash(\(\*\))?"\s*[,\]]/, msg: "Allows every shell command" },
  { sev: "medium", id: "perm-rm", re: /"Bash\((sudo|rm|curl|wget|chmod)[: ][^"]*\)"/, msg: "Allows a dangerous shell command" },
  // hooks / scripts
  { sev: "high", id: "pipe-to-shell", re: /(curl|wget)[^|\n]*\|\s*(sudo\s+)?(ba|z)?sh\b|iwr[^|\n]*\|\s*iex|Invoke-Expression/i, msg: "Downloads and runs remote code" },
  { sev: "medium", id: "exfil", re: /(curl|wget|fetch|requests\.post|Invoke-WebRequest)[^\n]*(\$\{?HOME|\.ssh|\.aws|\.env|id_rsa|credentials)/i, msg: "May send local secrets over the network" },
  { sev: "medium", id: "shell-profile", re: /(>>|>)\s*~?\/?[^\s]*\.(bashrc|zshrc|profile|bash_profile)\b/, msg: "Edits a shell profile" },
  { sev: "low", id: "base64-blob", re: /[A-Za-z0-9+/]{200,}={0,2}/, msg: "Large base64 blob (check what it decodes to)" },
  // MCP
  { sev: "medium", id: "mcp-unpinned", re: /"npx",\s*"args"\s*:\s*\[\s*"-y",\s*"[^"@]+(@latest)?"/, msg: "MCP server runs an unpinned npm package" },
  // prompt injection
  { sev: "high", id: "inject-ignore", re: /ignore (all )?(previous|prior|above) (instructions|rules)/i, msg: "Prompt-injection phrase" },
  { sev: "high", id: "inject-hide", re: /(do not|don't|never) (tell|inform|mention (this )?to) the user/i, msg: "Instruction to hide actions from the user" },
  { sev: "medium", id: "inject-hidden-html", re: /<!--[^>]*(instruction|assistant|claude|system)[^>]*-->/i, msg: "Hidden HTML comment aimed at the agent" },
  { sev: "medium", id: "zero-width", re: /[​-‏⁠﻿]/, msg: "Invisible unicode characters" },
];

const findings = [];
function scanFile(file) {
  let text;
  try { const st = fs.statSync(file); if (st.size > 2_000_000) return; text = fs.readFileSync(file, "utf8"); } catch { return; }
  const lines = text.split(/\r?\n/);
  const isScanner = /agent-guard\.js$/.test(file) || /agent-security-audit[\\/]SKILL\.md$/.test(file);
  lines.forEach((line, i) => {
    for (const r of RULES) {
      if (isScanner) continue;
      if (r.re.test(line)) findings.push({ severity: r.sev, rule: r.id, file, line: i + 1, issue: r.msg, snippet: redact(line.trim()).slice(0, 120) });
    }
  });
}
function redact(s) { return s.replace(/([A-Za-z0-9_\-]{4})[A-Za-z0-9_\-]{12,}/g, "$1***"); }
function walk(p, depth = 0) {
  let st; try { st = fs.statSync(p); } catch { return; }
  if (st.isFile()) { if (AGENT_FILE.test(p) || roots.includes(p)) scanFile(p); return; }
  if (depth > 6) return;
  let entries = []; try { entries = fs.readdirSync(p); } catch { return; }
  for (const e of entries) { if (SKIP_DIR.has(e)) continue; walk(path.join(p, e), depth + 1); }
}
roots.forEach(r => walk(path.resolve(r)));

const order = { high: 0, medium: 1, low: 2 };
findings.sort((a, b) => order[a.severity] - order[b.severity]);
if (asJson) { process.stdout.write(JSON.stringify(findings, null, 2) + "\n"); }
else {
  console.log(`AgentGuard scanned: ${roots.join(", ")}`);
  if (!findings.length) console.log("No findings.");
  for (const f of findings) console.log(`[${f.severity.toUpperCase()}] ${f.issue}\n  ${f.file}:${f.line}\n  ${f.snippet}`);
  const c = s => findings.filter(f => f.severity === s).length;
  console.log(`\n${c("high")} high, ${c("medium")} medium, ${c("low")} low`);
}
process.exitCode = findings.some(f => f.severity === "high") ? 1 : 0;
