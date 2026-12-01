import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3200);

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 120_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Allows using a preinstalled Chromium (CI images, sandboxes). Unset = Playwright's own browser.
    launchOptions: process.env.CHROME ? { executablePath: process.env.CHROME } : {},
    // The site defaults to Azerbaijani; the tests read English labels.
    storageState: {
      cookies: [],
      origins: [
        {
          origin: `http://localhost:${PORT}`,
          localStorage: [
            { name: "structa:state:guest", value: JSON.stringify({ version: 3, profile: { nativeLanguage: "en", updatedAt: "2000-01-01T00:00:00.000Z" } }) },
            { name: "structa:lang-picked", value: "1" },
          ],
        },
      ],
    },
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, grep: /@mobile/ },
  ],
  webServer: {
    command: `LAUNCH_FREE=${process.env.LAUNCH_FREE ?? "off"} npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
