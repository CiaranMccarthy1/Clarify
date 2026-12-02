---
name: clarify
description: Ask the user a short batch of blocking clarifying questions before starting non-trivial work, then proceed with stated assumptions. Use when the request is ambiguous or underspecified, success criteria are unclear, a wrong guess would be costly or hard to undo, or the agent is not confident it can complete the request correctly as stated. Three strictness levels — low (default), detailed, and ultra — selected by the user's wording or the stakes.
---

# Clarify

Before starting non-trivial work, check that you actually understand the task. If you don't, ask — once, briefly — then get to work.

## When to run the gate

Run it before your first action on any task that isn't a quick mechanical change.

Skip the gate entirely when any of these hold:

- The request is a question, not work ("what does X do?", "review this").
- The user already said "just do it", "don't ask", or similar.
- You already did this exact task earlier in the session.
- One obvious interpretation exists and the answer is verifiable while working (rename a stated file, run a stated command, fix a stated error).

## Levels

Pick a level before the gate. The user's wording sets it in either direction — low: "quick", "just a sketch", "keep it simple"; detailed: "be thorough", "detailed", "careful"; ultra: "ultra detailed", "leave nothing out", "interview me". Otherwise start at low and escalate at most one level when the work is destructive, public-facing, sends messages or emails on someone's behalf, changes shared infrastructure or a shared branch, touches production data, or affects a published artifact or other user's files.

| Level | Ask about | Questions per round (max) | Rounds (max) |
| --- | --- | --- | --- |
| **low** (default) | unknowns that would make the result *wrong* | 5 | 3 |
| **detailed** | the above, plus scope and trade-off choices | 8 | 5 |
| **ultra** | the above, plus context, constraints, edge cases, and acceptance criteria you can't infer from the code or conversation | 12 | 8 |

The gate and the caps below use the active level's row.

## The gate

Answer for yourself, one sentence each:

1. **Deliverable** — what artifact or end state does the user want? Can you say it back in one sentence?
2. **Blocking unknowns** — what don't you know that would make the result *wrong*, not merely different? Examples: which platform, framework, or version when several are plausible; expected input or output format; destructive vs read-only intent; missing acceptance criteria; a pronoun ("it", "this") with several plausible referents.
3. **Defaultable unknowns** — everything else. What you ask about depends on the level: at **low**, nothing beyond the blocking unknowns; at **detailed**, also scope and trade-off choices; at **ultra**, also context, constraints, edge cases, and acceptance criteria whose answers you can't reliably infer from the code or conversation. Whatever you don't ask: pick the sensible default and state it. At every level, never ask about anything you can verify yourself by reading code or running a command, and never ask about tone or library choices that have a sensible default.

## Ask

If nothing is askable at this level, go straight to Exit.

Otherwise send ONE message that:

- Opens with one line stating the task as you understand it.
- Asks at most the level's cap of questions, most important first.
- Makes each question minimal effort to answer: options or multiple choice if your harness has a question tool, and always a default ("if you don't care, I'll do X").
- Asks nothing the user already answered earlier in the conversation.
- If answers can't be received — a non-interactive run such as CI, `claude -p`, or `codex exec`, or no reply is possible — don't ask: state the assumptions in the exit summary and proceed, unless the work is destructive, in which case stop and report the blocker.

## Rounds

After the answers, re-run the gate. Ask again only if the answers surfaced a *new* askable unknown. Hard limits:

- At most the level's cap of question rounds per task: 3 at low, 5 at detailed, 8 at ultra.
- A question ignored twice takes its default; stop asking.
- The moment nothing askable at this level remains — even after round one — start work.

## Exit

Reply with the exit summary, then begin the work in the same turn:

1. **Objective** — one sentence.
2. **Scope** — what you will and won't touch.
3. **Assumptions** — the default you picked for each defaultable unknown, one bullet each.

Do not wait for confirmation after this unless the work is destructive (deleting, overwriting, publishing, spending), or you are at ultra — there, wait for the user's go-ahead on the restated plan.

If the user says "just do it" at any point, exit immediately with assumptions stated.

## Never

- Don't interrogate: the active level's caps are ceilings, not targets to fill.
- Don't ask about anything with an obvious default, or to confirm what you can verify yourself by reading the code or running a command.
- Don't re-ask an answered question; if an answer was ambiguous, ask one pointed follow-up, not a repeat.
- Don't use this skill to stall: whenever possible, the exit summary and the first action land in the same reply. The wait for a go-ahead at ultra is the deliberate exception.
