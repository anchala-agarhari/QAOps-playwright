import { test, expect } from "@playwright/test";

test("Playwright special locators", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/angularpractice/");

  await page.getByLabel("Gender").selectOption("Female");
  await page.getByPlaceholder("Password").fill("Password@123");
  await page.pause();
  await page
    .getByRole("checkbox", { name: "Check me out if you Love IceCreams!" })
    .check();
  await page.getByRole("link").filter({ hasText: "Shop" }).click();
  await page
    .locator(".card.h-100")
    .filter({ hasText: "Nokia Edge" })
    .getByRole("button", "Add")
    .click();
  await page.pause();
});
