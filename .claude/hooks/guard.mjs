// PreToolUse hook: only the owner merges, and the verifier never ships code.
// This stops mistakes, not a determined attacker. Branch protection on `main`
// is the real lock.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const MERGE = "Only the owner merges. Give them the pull request link and stop.";
const MAIN = "Work reaches main through a pull request. Push a feature branch.";
const VERIFIER = "Wasabi reports PASS or FAIL and leaves the code alone.";

// A command starts a line, or follows a separator, a quote or an opening bracket.
const START = String.raw`(?:^|[\n;&|("'\x60])\s*(?:[A-Za-z_]\w*=\S*\s+)*`;
const GIT = String.raw`${START}git\s+(?:-[cC]\s+\S+\s+)*`;

const ghMerge = new RegExp(String.raw`${START}gh\s+pr\s+merge\b`);
const apiMerge = new RegExp(
  String.raw`${START}(?:gh\s+api|curl)\b[^\n]*(?:/pulls/[^/\s]+/merge\b|/merges\b|mergePullRequest|enablePullRequestAutoMerge)`,
);
const push = new RegExp(String.raw`${GIT}push\b([^\n;&|]*)`, "g");
const commitOrPush = new RegExp(String.raw`${GIT}(?:commit|push)\b`);

function pushesToMain(args, currentBranch) {
  const [, ...refs] = args
    .replace(/["'`)]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !word.startsWith("-"));
  if (/\s--(?:all|mirror)\b/.test(args)) return true;
  if (refs.length === 0) return currentBranch() === "main";
  return refs.some((ref) => {
    const target = ref.replace(/^\+/, "").split(":").pop().replace("refs/heads/", "");
    return target === "main" || (target === "HEAD" && currentBranch() === "main");
  });
}

/** Returns the reason to block this tool call, or null to allow it. */
export function blockReason({ tool_name, tool_input = {}, agent_type }, currentBranch) {
  if (tool_name.startsWith("mcp__")) {
    return /merge_pull_request|auto_merge/.test(tool_name) ? MERGE : null;
  }
  const command = (tool_input.command ?? "").replace(/\\\n/g, " ");
  if (ghMerge.test(command) || apiMerge.test(command)) return MERGE;
  if (agent_type === "wasabi" && commitOrPush.test(command)) return VERIFIER;
  for (const [, args] of command.matchAll(push)) {
    if (pushesToMain(args, currentBranch)) return MAIN;
  }
  return null;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const input = JSON.parse(readFileSync(0, "utf8"));
  const reason = blockReason(input, () =>
    execFileSync("git", ["branch", "--show-current"], {
      cwd: input.cwd,
      encoding: "utf8",
    }).trim(),
  );
  if (reason) {
    console.error(reason);
    process.exit(2);
  }
}
