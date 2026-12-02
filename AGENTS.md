# Clarify

An agent skill that asks the user a short batch of blocking questions before non-trivial work starts, then proceeds with stated assumptions.

## Layout

- `skills/clarify/SKILL.md` — the canonical skill. Every distribution channel ships this file; edit it here only.
- `.claude-plugin/` — `plugin.json` + `marketplace.json`, making this repo a Claude Code plugin and marketplace in place.
- `scripts/install.js` — the `npx clarify-skill` installer. Copies the skill into each harness's location. Zero dependencies.
- `package.json` — npm distribution.

## Conventions

- The skill stays pure instructions: no scripts, no references folder.
- The installer stays dependency-free Node; add targets by editing the `targets` array.
- Don't put executables in a root `bin/` directory — Claude Code puts plugin `bin/` on PATH and claude.ai refuses plugins that have one (hence `scripts/`).

## Verify changes

- `claude plugin validate .` and `claude plugin validate .claude-plugin/marketplace.json`
- `node scripts/install.js --project` in a scratch repo, then confirm the copied files match `skills/clarify/SKILL.md`.
