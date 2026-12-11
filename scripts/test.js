#!/usr/bin/env node
// Repo checks: every skill has valid frontmatter, catalog lists every skill exactly once,
// agents/commands have frontmatter, JSON parses.
const fs = require("fs"), path = require("path");
const R = path.resolve(__dirname, ".."); let fail = 0;
const bad = m => { console.error("FAIL " + m); fail++; };
const skills = fs.readdirSync(path.join(R, "skills"));
for (const s of skills) {
  const t = fs.readFileSync(path.join(R, "skills", s, "SKILL.md"), "utf8").replace(/\r/g, "");
  const m = t.match(/^---\nname: (.+)\ndescription: (.+)\n/);
  if (!m) bad(`${s}: missing frontmatter`);
  else { if (m[1] !== s) bad(`${s}: name "${m[1]}" != folder`); if (m[2].length > 1024) bad(`${s}: description too long`); if (!/use (when|for|before|after|on|at)/i.test(m[2])) bad(`${s}: description lacks "Use when"`); }
}
const cat = JSON.parse(fs.readFileSync(path.join(R, "catalog.json"), "utf8"));
const listed = Object.values(cat.categories).flatMap(c => c.skills);
for (const s of skills) if (listed.filter(x => x === s).length !== 1) bad(`${s}: must appear once in catalog.json`);
for (const s of listed) if (!skills.includes(s)) bad(`catalog lists missing skill ${s}`);
for (const d of ["agents", "commands"]) for (const f of fs.readdirSync(path.join(R, d))) if (!fs.readFileSync(path.join(R, d, f), "utf8").startsWith("---")) bad(`${d}/${f}: missing frontmatter`);
for (const j of ["catalog.json", "package.json", "hooks/hooks.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) { try { JSON.parse(fs.readFileSync(path.join(R, j), "utf8")); } catch (e) { bad(`${j}: ${e.message}`); } }
console.log(fail ? `${fail} problem(s)` : `OK: ${skills.length} skills, catalog consistent`);
process.exit(fail ? 1 : 0);
