import type { Locator } from "@playwright/test";
import { expect, saveProof, test } from "./proof";

const links = [
  { name: "TikTok", url: "https://tiktok.com/@salah_haciakil" },
  { name: "Instagram", url: "https://instagram.com/salah_haciakil" },
  { name: "YouTube", url: "https://youtube.com/@Salah_Haciakil" },
  { name: "LinkedIn", url: "https://linkedin.com/in/salahhaciakil" },
  { name: "GitHub", url: "https://github.com/SalahHaciAkil" },
];

test("social-list: every link on the page is a known, safe link", async ({ page }) => {
  await page.goto("/");

  const onPage = page.getByRole("link");
  await expect(onPage).toHaveCount(links.length);
  for (const link of await onPage.all()) {
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
});

for (const { name, url } of links) {
  test(`social-open: ${name} opens in a new tab`, async ({ page }) => {
    await page.goto("/");
    const link = page.getByRole("link", { name });
    await link.hover();
    await saveProof(page, `social-${name.toLowerCase()}`);

    const newTab = page.waitForEvent("popup");
    await link.click();
    await expect(await newTab).toHaveURL(url);
    await expect(page).toHaveURL("/");
  });
}

test("social-keyboard: Tab reaches the links and Enter opens one", async ({ page }) => {
  await page.goto("/");
  for (const { name } of links) {
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name })).toBeFocused();
  }

  const newTab = page.waitForEvent("popup");
  await page.keyboard.press("Enter");
  await expect(await newTab).toHaveURL(links[links.length - 1].url);
});

const ORANGE = "rgb(234, 88, 12)";

/** What a card looks like once its transitions have finished. */
const settledLook = (card: Locator) =>
  card.evaluate(async (element) => {
    await Promise.all(element.getAnimations({ subtree: true }).map((a) => a.finished));
    const { borderColor, boxShadow } = getComputedStyle(element);
    const { x, y, width, height } = element.getBoundingClientRect();
    return { look: { borderColor, boxShadow }, box: { x, y, width, height } };
  });

test("social-affordance: every arrow shows before any hover or focus", async ({ page }) => {
  await page.goto("/");

  for (const { name } of links) {
    const arrow = page.getByRole("link", { name }).locator("svg").last();
    await expect(arrow).toBeInViewport({ ratio: 1 });
    // Playwright counts a fully transparent element as visible.
    const opacity = await arrow.evaluate((element) => {
      let total = 1;
      for (let at: Element | null = element; at; at = at.parentElement) {
        total *= Number(getComputedStyle(at).opacity);
      }
      return total;
    });
    expect(opacity, `${name} arrow opacity`).toBe(1);
  }
});

test("social-affordance: Tab lights a card and outlines it", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const card = page.getByRole("link", { name: links[0].name });
  await expect(card).toBeFocused();

  const { look } = await settledLook(card);
  expect(look.borderColor).toBe(ORANGE);
  expect(look.boxShadow).not.toBe("none");
  await expect(card).toHaveCSS("outline-style", "solid");
  await expect(card).toHaveCSS("outline-width", "2px");
  await expect(card).toHaveCSS("outline-color", ORANGE);

  await saveProof(page, "social-focus");
});

test("social-affordance: hover lights a card the same way as Tab", async ({ page, isMobile }) => {
  test.skip(isMobile, "touch screens have no hover");
  await page.goto("/");

  const card = page.getByRole("link", { name: links[0].name });
  await card.hover();
  const hovered = await settledLook(card);
  expect(hovered.look.borderColor).toBe(ORANGE);
  expect(hovered.look.boxShadow).not.toBe("none");

  await page.mouse.move(0, 0);
  await page.keyboard.press("Tab");
  await expect(card).toBeFocused();
  expect((await settledLook(card)).look).toEqual(hovered.look);
});

test("social-affordance: cards stay still with reduced motion", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const card = page.getByRole("link", { name: links[0].name });
  const { box: atRest } = await settledLook(card);

  // Touch screens have no hover, so only the Tab half runs there.
  if (!isMobile) {
    await card.hover();
    const hovered = await settledLook(card);
    expect(hovered.look.borderColor, "hover reached the card").toBe(ORANGE);
    expect(hovered.box).toEqual(atRest);
    await page.mouse.move(0, 0);
  }

  await page.keyboard.press("Tab");
  const focused = await settledLook(card);
  expect(focused.look.borderColor, "focus reached the card").toBe(ORANGE);
  expect(focused.box).toEqual(atRest);
});

test("social-affordance: card colours are warm and easy to see", async ({ page }) => {
  await page.goto("/");

  for (const { name } of links) {
    const colours = await page.getByRole("link", { name }).evaluate((card) => {
      // Painting over the black page turns any colour format into plain RGB.
      const context = document.createElement("canvas").getContext("2d")!;
      const paint = (...layers: string[]) => {
        for (const layer of ["black", ...layers]) {
          context.fillStyle = layer;
          context.fillRect(0, 0, 1, 1);
        }
        return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
      };
      const [tile, text] = [...card.children];
      const cardStyle = getComputedStyle(card);
      return {
        page: paint(getComputedStyle(document.body).backgroundColor),
        card: paint(cardStyle.backgroundColor),
        border: paint(cardStyle.borderColor),
        tile: paint(cardStyle.backgroundColor, getComputedStyle(tile).backgroundColor),
        handle: paint(
          cardStyle.backgroundColor,
          getComputedStyle(text.lastElementChild!).color,
        ),
      };
    });

    for (const part of ["card", "border", "tile"] as const) {
      const [red, , blue] = colours[part];
      expect(red, `${name} ${part} red against blue`).toBeGreaterThanOrEqual(blue);
    }
    expect(contrast(colours.border, colours.page), `${name} border`).toBeGreaterThanOrEqual(3);
    expect(contrast(colours.handle, colours.card), `${name} handle`).toBeGreaterThanOrEqual(4.5);
  }
});

/** WCAG contrast ratio between two RGB colours, from 1 to 21. */
function contrast(a: number[], b: number[]) {
  const luminance = (rgb: number[]) => {
    const [red, green, blue] = rgb.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
