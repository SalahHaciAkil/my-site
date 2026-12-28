---
name: factory
description: Take one goal from idea to a verified pull request with matcha, dango and wasabi. The owner approves the task list and does every merge.
argument-hint: <goal> [in the cloud]
disable-model-invocation: true
---

# Factory

Goal: $ARGUMENTS

You run the line. The bots do the work, and the owner makes two decisions: the task list, and each merge. You edit no files yourself.

1. **Plan.** Start the `matcha` agent with the goal in the owner's words. Show its task list, then ask the owner to approve or change it. Wait for a clear yes.
2. **Record.** Open one GitHub issue per approved task with `gh issue create`, holding Matcha's fields. If that fails, say so and carry the task in this chat.
3. **Build.** Start one `dango` agent per task that waits for nothing, with the full task and its issue number. When the owner asked for the cloud, start a cloud session per task instead, with the task and this first line: `Read .claude/agents/dango.md and follow it as your role.` Use the app's session tool, or `claude --cloud "<brief>"` in a terminal.
4. **Verify.** When a pull request is open, start a fresh `wasabi` agent with the task and the PR number only. Leave out what Dango said about its own work.
5. **Repair.** On FAIL, start a new `dango` with the task, the branch and Wasabi's report, then a fresh `wasabi`. After a second FAIL on one task, stop and bring both reports to the owner.
6. **Hand over.** On PASS, give the owner the pull request link, Wasabi's verdict, the screenshots to look at, and the lines that need their judgment. The owner merges on GitHub. Start tasks that waited once their parent is merged. When a task is merged, run `git worktree remove <path>` on its checkouts under `.claude/worktrees/`.

Finish with one line per task: its issue, its pull request, and its state (planned, building, checking, ready to merge, merged, or stuck).
