---
name: setup-pstack
description: Configure which Claude models pstack uses per role and at what reasoning effort. Writes a project rule that overrides the skill defaults. Use for /pstack:setup-pstack, "configure pstack models", "pstack budget", or changing pstack's model choices.
---

# Setup pstack

Write `.claude/rules/pstack-models.md`, a rule Claude Code loads into every session in this repo, cloud sessions included. It sets pstack's model per role.

## Steps

### 1. Detect available models

The `Agent` tool's `model` values are the available models. Write a role value as `<model> <effort>`, such as `opus high`. Efforts run `xhigh` > `high` > `medium` > `low`. `inherit` is always valid and means the role runs on the parent model.

### 2. Load current state

If the rule exists, treat its `# budget` line and role values as the current choices. Otherwise start from the defaults in step 5. Drop a line whose role is not in step 5, and tell the user.

### 3. Budget, map, and confirm

Ask for a budget with `AskUserQuestion`. Offer these three options, and name the current budget when the rule records one:

- `large — xhigh reasoning`
- `medium — high reasoning`
- `small — medium reasoning`

`large` keeps each default effort in step 5, `medium` lowers it one step, and `small` lowers it two, stopping at `low`. Keep any model the user changed by hand. Show every role with its value, and ask whether to accept or change specific roles. For the panel roles (`arena runners`, `interrogate reviewers`) the value is a list, and one subagent runs per entry, so the list length sets the count and the cost. `arena cross-judge pool` is a list in order of preference, and one judge runs.

### 4. Validate

Every model must be one the `Agent` tool lists, at `xhigh` or below. If one is not, ask again.

### 5. Write the rule

Overwrite the whole file, so reruns stay idempotent:

```
# pstack models
# One line per role. Delete a line to fall back to the skill default.
# budget: large (xhigh)
feature, refactoring: opus xhigh
bug-fix: opus xhigh
perf-issue: opus xhigh
hillclimb: opus xhigh
judgment and prose: opus xhigh
arena runners: fable high, opus high, sonnet high
arena cross-judge pool: opus high, sonnet high
swarm workers: opus high
interrogate reviewers: fable high, opus high, sonnet high
```

### 6. Confirm

Tell the user the rule was written and that it applies to new sessions. Cloud sessions see it once it is committed.

### 7. Offer a verification skill (optional)

Check whether the project has a way to drive the real app for proof (a `verify-*` skill, or an existing harness). If not, offer once to generate one, and on yes follow `../create-verification-skill/SKILL.md`.

### 8. Offer a formal verification skill (optional)

Offer this only when the project has concurrency, shared state, or an invariant that tests rarely reach, and has no such skill yet. On yes, follow `../create-formal-verification-skill/SKILL.md`.
