# pstack for Claude Code

A port of [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, from Cursor to Claude Code. MIT licensed, see [LICENSE](./LICENSE).

- **Copied from:** `cursor/plugins` at commit `5c659ccae591a23dd459999925ac3d5c4fe89ef5`, pstack 0.15.51.
- **Loads from:** `.claude/skills/pstack/`. Start Claude Code at the repo root and trust the folder.
- **Start with:** `/pstack:poteto-mode <task>`, or `/pstack:poteto-help` to pick a skill. The [guide](./docs/guide/README.md) covers the rest.

## What differs from upstream

- **Merging is the operator's.** Upstream's Shipping and Autopilot-full playbooks merge PRs. Here every playbook stops at merge-ready. Messages to people also need the operator's yes.
- **Claude names.** Tools, subagents, models, transcript paths and commands use Claude Code's names. Review panels run on three Claude models, where upstream mixes in Gemini.
- **Model rule.** `/pstack:setup-pstack` writes `.claude/rules/pstack-models.md` in the repo, so cloud sessions read it too.
- **Replaced helpers.** Upstream calls `/deslop`, `control-ui` and `control-cli` from another Cursor plugin. Here they are `/simplify` and the project's `verify-*` skill or browser tools.
- **Left out.** `statechart`, `make-bot-ui`, the `benny` Cursor automations, and images.

The PR watcher in `skills/poteto-mode/scripts/watch-pr/` needs [Bun](https://bun.sh). Without it, Babysit uses `gh`.
