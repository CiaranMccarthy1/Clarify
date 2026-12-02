# Clarify

An agent skill that asks the user a short batch of **blocking** questions before non-trivial work starts — then gets out of the way and proceeds with stated assumptions.

Works with Claude Code, Codex CLI, OpenCode, Cursor, Gemini CLI, GitHub Copilot, and anything that reads the open [Agent Skills](https://agentskills.io) format.

## What it does

Before the first action on a non-trivial task, the agent gates itself:

1. It picks a strictness level — **low** (default), **detailed**, or **ultra** — from the user's wording ("be thorough", "ultra detailed") or the stakes of the task. Each level asks about more, in bigger batches, for more rounds; ultra restate-and-confirms before starting.
2. Can it state the deliverable back in one sentence?
3. Which unknowns would make the result *wrong* (blocking) vs merely *different* (defaultable)? What counts grows with the level.
4. If blocking unknowns exist: **one** batch of questions up to the level's cap (5 / 8 / 12), multiple-choice where the harness supports it, each with a default. Never re-asks answered questions.
5. Hard stop at the level's round cap (3 / 5 / ask-until-dry for ultra) or when nothing blocking remains — then it restates the objective, scope, and assumptions and starts immediately.

It skips itself for plain questions, "just do it", repeated tasks, and mechanical changes. It never interrogates about trivia or anything with an obvious default.

## Install

### Claude Code (plugin)

```
/plugin marketplace add CiaranMccarthy1/Clarify
/plugin install clarify@clarify-marketplace
```

### Any harness (npm)

```
npx clarify-skill
```

Detects installed harnesses and copies the skill into each:

- `~/.agents/skills/clarify/` — Codex and every Agent Skills standard harness
- `~/.claude/skills/clarify/` — Claude Code
- `~/.config/opencode/skill/clarify/` — OpenCode
- `~/.cursor/rules/clarify.mdc` — Cursor
- `~/.gemini/GEMINI.md` — Gemini CLI (appended, idempotent)

`npx clarify-skill --project` installs into the current repository instead (`.agents/skills`, `.claude/skills`, `.opencode/skill`, `.cursor/rules`, `.github/copilot-instructions.md`).

### Manual

| Harness | Location |
| --- | --- |
| Claude Code | `~/.claude/skills/clarify/SKILL.md` (project: `.claude/skills/`) |
| Codex / open standard | `~/.agents/skills/clarify/SKILL.md` (project: `.agents/skills/`) |
| OpenCode | `~/.config/opencode/skill/clarify/SKILL.md` (project: `.opencode/skill/`) |
| Cursor | `.cursor/rules/clarify.mdc` |
| Gemini CLI | appended to `~/.gemini/GEMINI.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |

Every location ships the same file: `skills/clarify/SKILL.md`.

MIT License.
