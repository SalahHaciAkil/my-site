import { defineConfig, devices } from "@playwright/test";

const port = process.env.PROOF_PORT ?? "3100";
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "tests",
  outputDir: "proof/results",
  reporter: [["list"], ["html", { outputFolder: "proof/report", open: "never" }]],
  forbidOnly: true,
  // Each check takes about a second, so a broken page should fail quickly.
  timeout: 10_000,
  use: {
    baseURL,
    video: "on",
    trace: "retain-on-failure",
    // Claude cloud sessions ship Chrome and set CHROME_PATH. Elsewhere this is
    // unset and Playwright uses the browser it installed.
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  projects: [
    { name: "mobile", use: { ...devices["Pixel 7"] } },
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: "npm start",
    url: baseURL,
    env: { PORT: port, HOSTNAME: "127.0.0.1" },
    // A server someone else started may run old code, so never test it.
    reuseExistingServer: false,
  },
});
