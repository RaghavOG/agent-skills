#!/usr/bin/env node
// Repo checks: every skill has valid frontmatter, catalog lists every skill exactly once,
// agents/commands have frontmatter, JSON parses.
const fs = require("fs"), path = require("path");
const R = path.resolve(__dirname, ".."); let fail = 0;
const bad = m => { console.error("FAIL " + m); fail++; };

const skillsRoot = path.join(R, "skills");
const categories = fs.readdirSync(skillsRoot, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
const skills = [];
const skillCat = new Map();

for (const catDir of categories) {
  const catPath = path.join(skillsRoot, catDir);
  if (fs.existsSync(path.join(catPath, "SKILL.md"))) {
    bad(`skills/${catDir}: skills must live under skills/<category>/<name>/SKILL.md`);
    continue;
  }
  for (const entry of fs.readdirSync(catPath, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const s = entry.name;
    const skillMd = path.join(catPath, s, "SKILL.md");
    if (!fs.existsSync(skillMd)) { bad(`${catDir}/${s}: missing SKILL.md`); continue; }
    if (skillCat.has(s)) bad(`${s}: duplicate skill in ${skillCat.get(s)} and ${catDir}`);
    skills.push(s);
    skillCat.set(s, catDir);
    const t = fs.readFileSync(skillMd, "utf8").replace(/\r/g, "");
    const m = t.match(/^---\nname: (.+)\ndescription: (.+)\n/);
    if (!m) bad(`${catDir}/${s}: missing frontmatter`);
    else {
      const desc = m[2].replace(/^["']|["']$/g, "");
      if (m[1] !== s) bad(`${catDir}/${s}: name "${m[1]}" != folder`);
      if (desc.length > 1024) bad(`${catDir}/${s}: description too long`);
      if (!/use (when|for|before|after|on|at|whenever)/i.test(desc)) bad(`${catDir}/${s}: description lacks "Use when"`);
    }
  }
}

const cat = JSON.parse(fs.readFileSync(path.join(R, "catalog.json"), "utf8"));
const listed = Object.values(cat.categories).flatMap(c => c.skills);
for (const s of skills) if (listed.filter(x => x === s).length !== 1) bad(`${s}: must appear once in catalog.json`);
for (const s of listed) if (!skills.includes(s)) bad(`catalog lists missing skill ${s}`);
for (const [catId, c] of Object.entries(cat.categories)) {
  for (const s of c.skills) {
    if (skillCat.get(s) !== catId) bad(`${s}: in catalog "${catId}" but folder is "${skillCat.get(s)}"`);
  }
}
for (const d of ["agents", "commands"]) for (const f of fs.readdirSync(path.join(R, d))) if (!fs.readFileSync(path.join(R, d, f), "utf8").startsWith("---")) bad(`${d}/${f}: missing frontmatter`);
for (const j of ["catalog.json", "package.json", "hooks/hooks.json", ".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) { try { JSON.parse(fs.readFileSync(path.join(R, j), "utf8")); } catch (e) { bad(`${j}: ${e.message}`); } }
const plugin = JSON.parse(fs.readFileSync(path.join(R, ".claude-plugin/plugin.json"), "utf8"));
const pluginSkills = Array.isArray(plugin.skills) ? plugin.skills : [plugin.skills];
for (const catDir of categories) {
  if (!pluginSkills.includes(`./skills/${catDir}/`)) bad(`.claude-plugin/plugin.json: missing "./skills/${catDir}/"`);
}
console.log(fail ? `${fail} problem(s)` : `OK: ${skills.length} skills across ${categories.length} categories, catalog consistent`);
process.exit(fail ? 1 : 0);
