// @ts-check
import { defineConfig, devices } from "@playwright/test";

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.js",
  timeout: 40 * 1000,
  expect: {
    timeout: 50 * 1000,
  },
  reporter: "html",
  use: {
    browserName: "chromium",
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    headless: true,
    screenshot: "on",
    trace: "on",
  },
});
