#!/usr/bin/env node
// agent-skills installer. No dependencies.
//   npx github:RaghavOG/agent-skills install --profile standard
//   npx github:RaghavOG/agent-skills install --target project --with rules:typescript
//   npx github:RaghavOG/agent-skills install --target codex --profile minimal --dry-run
//   npx github:RaghavOG/agent-skills list | uninstall | guard
const fs = require("fs");
const path = require("path");
const os = require("os");

const ROOT = path.resolve(__dirname, "..");
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "catalog.json"), "utf8"));
const argv = process.argv.slice(2);
const cmd = argv[0] && !argv[0].startsWith("--") ? argv[0] : "help";
const opt = (name, def) => { const i = argv.indexOf("--" + name); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : def; };
const flag = name => argv.includes("--" + name);
const withs = argv.flatMap((a, i) => a === "--with" ? [argv[i + 1]] : []);
const dry = flag("dry-run");

const TARGETS = {
  claude:  { base: path.join(os.homedir(), ".claude"), skills: "skills", agents: "agents", commands: "commands", rules: "rules/agent-skills" },
  project: { base: path.join(process.cwd(), ".claude"), skills: "skills", agents: "agents", commands: "commands", rules: "rules/agent-skills" },
  codex:   { base: path.join(os.homedir(), ".codex"), skills: "skills", agents: null, commands: "prompts", rules: null },
  agents:  { base: path.join(process.cwd(), ".agents"), skills: "skills", agents: null, commands: null, rules: null },
};
const MANIFEST = ".agent-skills-manifest.json";
const all = dir => fs.readdirSync(path.join(ROOT, dir)).map(f => f.replace(/\.md$/, ""));

function buildSkillIndex() {
  const map = new Map();
  const skillsRoot = path.join(ROOT, "skills");
  for (const entry of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const directSkill = path.join(skillsRoot, entry.name, "SKILL.md");
    if (fs.existsSync(directSkill)) {
      map.set(entry.name, path.join(skillsRoot, entry.name));
      continue;
    }
    const catDir = path.join(skillsRoot, entry.name);
    for (const sub of fs.readdirSync(catDir, { withFileTypes: true })) {
      if (sub.isDirectory() && fs.existsSync(path.join(catDir, sub.name, "SKILL.md"))) {
        map.set(sub.name, path.join(catDir, sub.name));
      }
    }
  }
  return map;
}
const skillIndex = buildSkillIndex();

function resolveSelection() {
  const p = catalog.profiles[opt("profile", "standard")];
  if (!p) die(`Unknown profile. Use: ${Object.keys(catalog.profiles).join(", ")}`);
  const cats = p.categories === "*" ? Object.keys(catalog.categories) : [...p.categories];
  const skills = new Set(cats.flatMap(c => catalog.categories[c].skills));
  const rules = new Set(p.rules);
  for (const w of withs) {
    const [kind, name] = (w || "").split(":");
    if (kind === "category" && catalog.categories[name]) catalog.categories[name].skills.forEach(s => skills.add(s));
    else if (kind === "skill" && skillIndex.has(name)) skills.add(name);
    else if (kind === "rules" && fs.existsSync(path.join(ROOT, "rules", name))) rules.add(name);
    else die(`Unknown --with ${w}. Use category:<name>, skill:<name> or rules:<name>.`);
  }
  return {
    skills: [...skills],
    agents: p.agents === "*" ? all("agents") : p.agents,
    commands: p.commands === "*" ? all("commands") : p.commands,
    rules: [...rules],
  };
}

function copyDir(src, dst, written) {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d, written);
    else { if (!dry) { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); } written.push(d); }
  }
}
function copyFile(s, d, written) { if (!dry) { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); } written.push(d); }

function install() {
  const tname = opt("target", "claude"), t = TARGETS[tname];
  if (!t) die(`Unknown target. Use: ${Object.keys(TARGETS).join(", ")}`);
  const sel = resolveSelection(), written = [], skipped = [];
  for (const s of sel.skills) {
    const src = skillIndex.get(s);
    if (!src) die(`Missing skill directory for "${s}"`);
    const dst = path.join(t.base, t.skills, s);
    if (fs.existsSync(dst) && !flag("force") && !owned(t).has(path.join(dst, "SKILL.md"))) { skipped.push(dst); continue; }
    copyDir(src, dst, written);
  }
  if (t.agents) sel.agents.forEach(a => copyFile(path.join(ROOT, "agents", a + ".md"), path.join(t.base, t.agents, a + ".md"), written));
  if (t.commands) sel.commands.forEach(c => copyFile(path.join(ROOT, "commands", c + ".md"), path.join(t.base, t.commands, c + ".md"), written));
  if (t.rules) sel.rules.forEach(r => copyDir(path.join(ROOT, "rules", r), path.join(t.base, t.rules, r), written));
  if (!dry) {
    const prev = readManifest(t);
    fs.mkdirSync(t.base, { recursive: true });
    fs.writeFileSync(path.join(t.base, MANIFEST), JSON.stringify({ version: catalog.version, files: [...new Set([...prev, ...written])] }, null, 2));
  }
  console.log(`${dry ? "[dry run] would install" : "Installed"} ${sel.skills.length} skills, ${t.agents ? sel.agents.length : 0} agents, ${t.commands ? sel.commands.length : 0} commands, ${t.rules ? sel.rules.length : 0} rule packs into ${t.base}`);
  if (skipped.length) console.log(`Skipped ${skipped.length} existing skill folders you already had (use --force to overwrite):\n  ` + skipped.join("\n  "));
  if (tname === "claude" || tname === "project") console.log("Hooks and the status line come with the Claude Code plugin: /plugin marketplace add RaghavOG/agent-skills");
}
function readManifest(t) { try { return JSON.parse(fs.readFileSync(path.join(t.base, MANIFEST), "utf8")).files; } catch { return []; } }
function owned(t) { return new Set(readManifest(t)); }

function uninstall() {
  const t = TARGETS[opt("target", "claude")]; if (!t) die("Unknown target");
  const files = readManifest(t);
  if (!files.length) return console.log("Nothing installed by agent-skills here.");
  for (const f of files) { if (dry) continue; try { fs.unlinkSync(f); } catch {} }
  if (!dry) {
    // remove now-empty skill folders we created
    for (const d of [...new Set(files.map(f => path.dirname(f)))].sort((a, b) => b.length - a.length)) { try { fs.rmdirSync(d); } catch {} }
    fs.unlinkSync(path.join(t.base, MANIFEST));
  }
  console.log(`${dry ? "[dry run] would remove" : "Removed"} ${files.length} files from ${t.base}`);
}

function list() {
  for (const [id, c] of Object.entries(catalog.categories)) console.log(`${c.title} (category:${id})\n  ${c.skills.join(", ")}`);
  console.log(`\nAgents: ${all("agents").join(", ")}\nCommands: ${all("commands").map(c => "/" + c).join(", ")}\nRules: ${fs.readdirSync(path.join(ROOT, "rules")).filter(f => !f.endsWith(".md")).join(", ")}\nProfiles: ${Object.keys(catalog.profiles).join(", ")}`);
}
function die(m) { console.error(m); process.exit(1); }

const COMMANDS = {
  install, uninstall, list,
  guard: () => { process.argv = [process.argv[0], path.join(ROOT, "scripts/agent-guard.js"), ...argv.slice(1)]; require("./agent-guard.js"); },
  help: () => console.log(`agent-skills ${catalog.version}
Usage:
  install   [--target claude|project|codex|agents] [--profile minimal|standard|full]
            [--with category:<id>|skill:<name>|rules:<pack>]... [--dry-run] [--force]
  uninstall [--target ...] [--dry-run]
  list
  guard     [paths...] [--json]    security-scan agent configs`),
};
if (COMMANDS[cmd]) COMMANDS[cmd]();
else die(`Unknown command "${cmd}". Run with no arguments for help.`);
