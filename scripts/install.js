#!/usr/bin/env node
// Installs the Clarify agent skill into every AI harness it can find.
// Zero dependencies. Usage: npx clarify-skill [--project]

const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const SKILL = fs.readFileSync(path.join(root, "skills", "clarify", "SKILL.md"), "utf8");
const BODY = SKILL.replace(/^---\n[\s\S]*?\n---\n/, "").trim();
const MARKER = "<!-- clarify-skill -->";

const projectMode = process.argv.includes("--project");
const home = process.env.HOME || process.env.USERPROFILE;
const config = process.env.XDG_CONFIG_HOME || path.join(home, ".config");
const dest = projectMode ? process.cwd() : home;

const MDC = [
  "---",
  "description: Ask blocking clarifying questions before starting non-trivial work",
  "globs:",
  "alwaysApply: true",
  "---",
  "",
  BODY,
  "",
].join("\n");

// type: "copy" (whole SKILL.md), "mdc" (Cursor rule), "append" (context file snippet)
const targets = projectMode
  ? [
      { harness: "Codex / open standard (.agents/skills)", type: "copy", dir: path.join(dest, ".agents/skills/clarify") },
      { harness: "Claude Code (project)", type: "copy", dir: path.join(dest, ".claude/skills/clarify") },
      { harness: "OpenCode (project)", type: "copy", dir: path.join(dest, ".opencode/skill/clarify") },
      { harness: "Cursor (project)", type: "mdc", file: path.join(dest, ".cursor/rules/clarify.mdc"), guard: path.join(dest, ".cursor") },
      { harness: "GitHub Copilot", type: "append", file: path.join(dest, ".github/copilot-instructions.md"), guard: path.join(dest, ".github") },
    ]
  : [
      { harness: "Codex / open standard (~/.agents/skills)", type: "copy", dir: path.join(home, ".agents/skills/clarify") },
      { harness: "Claude Code", type: "copy", dir: path.join(home, ".claude/skills/clarify"), guard: path.join(home, ".claude") },
      { harness: "OpenCode", type: "copy", dir: path.join(config, "opencode/skill/clarify"), guard: path.join(config, "opencode") },
      { harness: "Cursor", type: "mdc", file: path.join(home, ".cursor/rules/clarify.mdc"), guard: path.join(home, ".cursor") },
      { harness: "Gemini CLI", type: "append", file: path.join(home, ".gemini/GEMINI.md"), guard: path.join(home, ".gemini") },
    ];

function install(t) {
  if (t.guard && !fs.existsSync(t.guard)) return { status: "skipped", detail: `no ${t.guard}` };
  if (t.type === "copy") {
    fs.mkdirSync(t.dir, { recursive: true });
    fs.writeFileSync(path.join(t.dir, "SKILL.md"), SKILL);
    return { status: "installed", detail: path.join(t.dir, "SKILL.md") };
  }
  if (t.type === "mdc") {
    fs.mkdirSync(path.dirname(t.file), { recursive: true });
    fs.writeFileSync(t.file, MDC);
    return { status: "installed", detail: t.file };
  }
  // append: write the skill body between markers, replacing any previous copy
  const existing = fs.existsSync(t.file) ? fs.readFileSync(t.file, "utf8") : "";
  const block = `${MARKER}\n\n${BODY}\n`;
  const base = existing.includes(MARKER) ? existing.slice(0, existing.indexOf(MARKER)).trimEnd() : existing.trimEnd();
  fs.mkdirSync(path.dirname(t.file), { recursive: true });
  fs.writeFileSync(t.file, (base ? base + "\n\n" : "") + block);
  return { status: "installed", detail: t.file };
}

console.log(`Clarify skill installer — ${projectMode ? "project mode" : "user mode"}`);
for (const t of targets) {
  try {
    const r = install(t);
    console.log(`  ${r.status === "installed" ? "✓" : "-"} ${t.harness}: ${r.status}${r.status === "installed" ? " → " + r.detail : ` (${r.detail})`}`);
  } catch (e) {
    console.log(`  ✗ ${t.harness}: failed — ${e.message}`);
  }
}
console.log("\nClaude Code users can also install the plugin: /plugin marketplace add CiaranMccarthy1/Clarify");
