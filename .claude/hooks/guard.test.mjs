import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { blockReason } from "./guard.mjs";

const bash = (command, { branch = "feature", agent_type } = {}) =>
  blockReason({ tool_name: "Bash", tool_input: { command }, agent_type }, () => branch);

const blocked = [
  "gh pr merge 5 --squash",
  "npm test && gh pr merge 5",
  "GH_TOKEN=x gh pr merge 5",
  'bash -c "gh pr merge 5"',
  "gh pr \\\n  merge 5",
  "gh api -X PUT repos/o/r/pulls/5/merge",
  "gh api graphql -f query='mutation { mergePullRequest(input: {}) }'",
  "git push origin main",
  "git push origin HEAD:main",
  "git push --force origin +main",
  "git push origin feature:refs/heads/main",
  "git -C /tmp/x push origin main",
  "git push --all origin",
];
for (const command of blocked) {
  test(`blocks: ${JSON.stringify(command)}`, () => assert.ok(bash(command)));
}

const allowed = [
  "gh pr create --title 'Add link' --body 'Ready to merge'",
  "gh pr view 5 --json mergeable",
  "git merge origin/main",
  "git push -u origin add-main-link",
  "git push",
  "git commit -m 'Explain why gh pr merge is blocked'",
  "npm run verify",
];
for (const command of allowed) {
  test(`allows: ${command}`, () => assert.equal(bash(command), null));
}

test("a plain push is blocked on main", () => {
  assert.ok(bash("git push", { branch: "main" }));
  assert.ok(bash("git push origin HEAD", { branch: "main" }));
});

test("only wasabi is stopped from committing and pushing", () => {
  assert.ok(bash("git commit -m x", { agent_type: "wasabi" }));
  assert.ok(bash("git push origin fix", { agent_type: "wasabi" }));
  assert.equal(bash("git commit -m x", { agent_type: "dango" }), null);
});

test("MCP merge tools are blocked and other MCP tools are not", () => {
  const mcp = (tool_name) => blockReason({ tool_name }, () => "feature");
  assert.ok(mcp("mcp__github__merge_pull_request"));
  assert.ok(mcp("mcp__ccd_pr__set_auto_merge"));
  assert.equal(mcp("mcp__github__create_pull_request"), null);
});

test("the script exits 2 with a reason when it blocks", () => {
  const run = (command) =>
    spawnSync(process.execPath, [fileURLToPath(new URL("guard.mjs", import.meta.url))], {
      input: JSON.stringify({ tool_name: "Bash", tool_input: { command }, cwd: process.cwd() }),
      encoding: "utf8",
    });
  const merge = run("gh pr merge 5");
  assert.equal(merge.status, 2);
  assert.match(merge.stderr, /Only the owner merges/);
  assert.equal(run("npm run verify").status, 0);
});
