import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Unfinished work belongs in an issue; agents copy what they find here.
      "no-warning-comments": ["error", { terms: ["todo", "fixme", "hack", "xxx"] }],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "proof/**",
    ".claude/worktrees/**",
    // Third-party plugin code, not part of the site.
    ".claude/skills/pstack/**",
  ]),
]);

export default eslintConfig;
