# Feature map

Everything a visitor can do on the site, and the check that proves it.

| ID | A visitor can | Checked in |
|---|---|---|
| `profile` | see the name, tagline and photo | [profile](./profile.md) |
| `layout` | read the whole styled page without scrolling | [profile](./profile.md) |
| `social-list` | see every social link, and only those | [social links](./social-links.md) |
| `social-affordance` | tell that a card opens something, at rest, on hover and on keyboard focus | [social links](./social-links.md) |
| `social-open` | click a link and get that profile in a new tab | [social links](./social-links.md) |
| `social-keyboard` | reach and open the links with the keyboard | [social links](./social-links.md) |

Each ID is the start of a test title in `tests/`, and every check runs at mobile and desktop size.

## Adding a feature

1. Add a row here and describe the feature in its file, with the same four headings.
2. Add a test whose title starts with the ID, and call `saveProof` once the result is on screen.
3. Break the feature on purpose and confirm the test fails.
