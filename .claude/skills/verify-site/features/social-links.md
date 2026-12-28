# Social links

A visitor picks a social profile and it opens in a new tab.

## Sub-features

- `social-list` shows each known link once, with nothing extra.
- `social-affordance` shows an arrow on every card, and gives hover and keyboard focus the same orange border and glow. Cards stay still when the visitor asks for reduced motion.
- `social-open` opens the right address in a new tab and leaves this page open.
- `social-keyboard` reaches the links with Tab and opens one with Enter.

## How to get to it (user POV)

- Click or tap a link card on `/`.
- Press Tab until a card has focus, then press Enter.

## Driving it with Playwright

Preconditions: `npm run build` has run on the code you are testing.

- **Count the links.** Run `npx playwright test -g "social-list:"`. The page has exactly the links in `tests/social-links.spec.ts`.
- **Check the cards look tappable.** Run `npx playwright test -g "social-affordance:"`. Arrows show at rest, hover and Tab light the card, and the card colours are warm with enough contrast.
- **Open each link.** Run `npx playwright test -g "social-open:"`. Each click opens a new tab at the expected address.
- **Use the keyboard.** Run `npx playwright test -g "social-keyboard:"`. Focus moves through the cards in order.
- **Proof.** Open `proof/results/screenshots/social-<name>-<size>.png`. On desktop, each shows the card with the pointer over it. `social-focus-<size>.png` shows a card reached with Tab.

## Gotchas

- Touch screens have no hover, so the mobile screenshots show cards at rest and the hover check is skipped there.
- Playwright counts a fully transparent element as visible. Check an arrow's opacity too.
- The list in `tests/social-links.spec.ts` repeats `src/app/page.tsx` on purpose, so a mistyped address fails. When a link is meant to change, update both.
- Social sites stay offline during the run. A PASS does not prove that a profile exists.
