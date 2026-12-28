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

test("layout: the page is styled and fits the screen", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(0, 0, 0)");
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("main, main *")].filter((element) => {
      const box = element.getBoundingClientRect();
      return box.left < 0 || box.right > width;
    }).length;
  });
  expect(overflow, "elements past the screen edge").toBe(0);
});
