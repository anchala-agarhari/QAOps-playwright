import { test, expect } from "@playwright/test";

test("Hidden elements", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

  await expect(page.locator("#displayed-text")).toBeVisible();
  await page.locator("#hide-textbox").click();
  await expect(page.locator("#displayed-text")).toBeHidden();
});

test("Popup validation", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await page.locator("#confirmbtn").click();
  // listening java popup
  page.on("dialog", (dialog) => dialog.accept());
  await page.locator("#mousehover").hover();
});

test("Handle frames", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

  const framePages = page.frameLocator("#courses-iframe");
  await framePages
    .locator("ul.navigation.clearfix li a[href*='lifetime-access']:visible") //Visible is used to handle hidden element,visible on screen
    .click();
  const frameContent = await framePages.locator("div.text h2").textContent();
  const contentArray = frameContent.split(" ")[1];
  console.log(contentArray);
});
