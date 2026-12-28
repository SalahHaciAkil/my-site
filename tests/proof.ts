import { test as base, expect, type Page } from "@playwright/test";

/** Fails any test whose page logs an error, and keeps social sites offline. */
export const test = base.extend<{ guardedPage: void }>({
  guardedPage: [
    async ({ page, context, baseURL }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await context.route(
        (url) => url.origin !== baseURL,
        (route) => route.fulfill({ contentType: "text/html", body: "Stand-in page" }),
      );
      await use();
      expect(errors, "browser errors").toEqual([]);
    },
    { auto: true },
  ],
});

/**
 * Saves a screenshot to the HTML report and to proof/results/screenshots.
 * Playwright empties proof/results on every run, so old proof cannot pass as new.
 */
export async function saveProof(page: Page, name: string) {
  const info = test.info();
  const path = `${info.project.outputDir}/screenshots/${name}-${info.project.name}.png`;
  // "disabled" jumps hover effects to their finished state.
  await page.screenshot({ path, fullPage: true, animations: "disabled" });
  await info.attach(name, { path, contentType: "image/png" });
}

export { expect };
