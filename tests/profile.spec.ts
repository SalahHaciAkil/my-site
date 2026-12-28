import type { Page } from "@playwright/test";
import { expect, saveProof, test } from "./proof";

test("profile: a visitor sees who the page belongs to", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Salah Haciakil/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Salah Haciakil");
  await expect(page.getByText("Creator • Developer • Dreamer")).toBeVisible();

  const photo = page.getByRole("img", { name: "Salah Haciakil" });
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth), {
      message: "profile photo loaded",
    })
    .toBeGreaterThan(0);

  await saveProof(page, "profile");
});

const elementsPastTheEdge = (page: Page) =>
  page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("main, main *")].filter((element) => {
      const box = element.getBoundingClientRect();
      return box.left < 0 || box.right > width;
    }).length;
  });

test("layout: the page is styled and fits the screen", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(0, 0, 0)");
  expect(await elementsPastTheEdge(page), "elements past the screen edge").toBe(0);

  const hiddenBelow = await page.evaluate(
    () => document.documentElement.scrollHeight - window.innerHeight,
  );
  expect(hiddenBelow, "pixels that need vertical scrolling").toBeLessThanOrEqual(0);
  await expect(page.getByText("Let's connect")).toBeInViewport({ ratio: 1 });
});

test("layout: cards stay whole on a 240px wide screen", async ({ page }) => {
  await page.setViewportSize({ width: 240, height: 800 });
  await page.goto("/");

  expect(await elementsPastTheEdge(page), "elements past the screen edge").toBe(0);

  const cards = await page.getByRole("link").evaluateAll((links) =>
    links.map((link) => {
      const [tile, text, arrow] = [...link.children];
      const { width, height } = tile.getBoundingClientRect();
      const handle = text.lastElementChild!;
      // The range measures the drawn letters, which can spill out of their box.
      const range = document.createRange();
      range.selectNodeContents(handle);
      const letters = range.getBoundingClientRect();
      const column = text.getBoundingClientRect();
      const inside = (outer: DOMRect) =>
        letters.left >= outer.left - 0.5 &&
        letters.right <= outer.right + 0.5 &&
        letters.top >= outer.top - 0.5 &&
        letters.bottom <= outer.bottom + 0.5;
      return {
        tile: `${width}x${height}`,
        handle: handle.textContent,
        handleIsWhole: inside(column) && inside(link.getBoundingClientRect()),
        clearOfArrow: letters.right <= arrow.getBoundingClientRect().left,
      };
    }),
  );
  const whole = { tile: "48x48", handleIsWhole: true, clearOfArrow: true };
  expect(cards).toEqual([
    { ...whole, handle: "@salah_haciakil" },
    { ...whole, handle: "@salah_haciakil" },
    { ...whole, handle: "@Salah_Haciakil" },
    { ...whole, handle: "/in/salahhaciakil" },
    { ...whole, handle: "@SalahHaciAkil" },
  ]);

  await saveProof(page, "layout-narrow");
});
