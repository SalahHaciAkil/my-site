---
name: verify-site
description: Prove a change to salah-site works by driving the production build in a real browser at mobile and desktop sizes. Use to verify a pull request or a finished change, or when adding a visitor-facing feature.
---

# Verify salah-site

A verdict needs a real run at the commit you name. Read [features/README.md](features/README.md) for what a visitor can do and which check proves each part.

## Launch

```bash
npm ci
npx playwright install chromium   # skip when CHROME_PATH is set
npm run build
npm run proof
```

`npm run proof` starts the production build on port 3100, waits until the page answers, runs every check on both screen sizes, and stops the server. Rebuild after each code change, because the server runs the last build.

To drive the page by hand, run `PORT=3101 HOSTNAME=127.0.0.1 npm start` and open `http://127.0.0.1:3101`.

## Doctor

Run this when a launch looks wrong:

```bash
git status -sb && git log --oneline -1   # the code you mean to test
lsof -nP -iTCP:3100 -sTCP:LISTEN         # prints nothing when the port is free
```

When another process holds port 3100, leave it running and choose another port: `PROOF_PORT=3102 npm run proof`. Two runs at once each need their own checkout, because they share `.next/` and `proof/`.

## Drive

- One feature: `npx playwright test -g "social-open"`. The name before the colon in a test title is its feature map ID.
- One screen size: add `--project=mobile` or `--project=desktop`.
- Find elements by role and visible name, such as `getByRole("link", { name: "Instagram" })`.
- Social sites stay offline. `tests/proof.ts` answers every outside address with a stand-in page, so a check proves the address a click opens, never that the profile exists.

## Evidence

- `proof/results/screenshots/<name>-<size>.png`: open the ones your change touches and look at them.
- `proof/report/`: every check with its video. View it with `npx playwright show-report proof/report`.
- In CI, the same folder is the `proof` file on the run's summary page.

Try to break the change in a way the checks do not cover, then report:

- **PASS** or **FAIL**, with the commit SHA
- the `npm run verify` result line
- the screenshots you looked at and what they show
- anything you could not check

A failing check is a FAIL to report. Changing the check to make it pass is a separate decision for the owner.

## Cleanup

`npm run proof` stops its own server. Stop a server you started by hand with its own process ID. Keep `proof/`; the next run clears it.
