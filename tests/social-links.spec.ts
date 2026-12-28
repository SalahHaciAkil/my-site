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
