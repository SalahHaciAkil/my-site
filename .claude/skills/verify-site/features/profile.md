# Profile

A visitor opens the page and sees whose it is.

## Sub-features

- `profile` shows the name, tagline and photo.
- `layout` applies the dark style and keeps all content inside the screen.

## How to get to it (user POV)

- Open `/`. It is the only page.

## Driving it with Playwright

Preconditions: `npm run build` has run on the code you are testing.

- **See the profile.** Run `npx playwright test -g "profile:"`. The heading reads `Salah Haciakil`, and the photo has loaded pixels.
- **Check the layout.** Run `npx playwright test -g "layout:"`. The background is black, and no element passes the screen edge.
- **Proof.** Open `proof/results/screenshots/profile-mobile.png` and `profile-desktop.png`.

## Gotchas

- The page hides sideways overflow, so there is no scrollbar to notice. The check measures each element instead.
- A broken photo still takes up space. Check that it has pixels, not only that it is visible.
