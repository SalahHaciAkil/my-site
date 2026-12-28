# salah-site

One-page personal link site, shipped as a Docker image.

## Done means

1. `npm run verify` exits 0. It is the same gate CI runs.
2. For a visual change, you opened the page (`npm run dev`) at mobile and desktop widths and looked at it.
3. Your report gives the verify result, what you saw, and the few lines that need a human decision. Name anything you could not check.

## Conventions

- Colours come from the tokens in `src/app/globals.css` (`text-foreground`, `bg-card`, `text-primary`). Add a token when one is missing.
- A comment explains why, and changes in the same commit as the code it describes.
- Fix the cause. When a workaround is the only option, comment it with the reason and the condition for removing it.
- When you replace a pattern, replace every use of it, so one way remains to copy.
- A new behaviour visitors rely on gets a check in `tests/smoke.test.mjs`.

## Gotchas

- `npm run build` downloads the Geist font from Google, so it needs network access.
- The Node major lives in both `.nvmrc` and `Dockerfile`; change them together.
