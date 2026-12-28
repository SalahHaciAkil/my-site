# Profile

A visitor opens the page and sees whose it is.

## Sub-features

- `profile` shows the name, tagline and photo.
- `layout` applies the dark style and fits the whole page on one screen, and keeps cards whole down to 240px wide.

## How to get to it (user POV)

- Open `/`. It is the only page.

## Driving it with Playwright

Preconditions: `npm run build` has run on the code you are testing.

- **See the profile.** Run `npx playwright test -g "profile:"`. The heading reads `Salah Haciakil`, and the photo has loaded pixels.
- **Check the layout.** Run `npx playwright test -g "layout:"`. The background is black, no element passes the screen edge, and the footer shows without scrolling. At 240px wide, icon tiles stay 48x48 and handles wrap clear of the arrow.
- **Proof.** Open `proof/results/screenshots/profile-mobile.png` and `profile-desktop.png`, then `layout-narrow-mobile.png` for the 240px page.

## Gotchas

- The page hides sideways overflow, so there is no scrollbar to notice. The check measures each element instead.
- A broken photo still takes up space. Check that it has pixels, not only that it is visible.
