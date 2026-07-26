import { test, expect } from "@playwright/test";

test("new window han dling", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const DocumentLink = page.locator('[href*="documents-request"]');
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    DocumentLink.click(),
  ]);

  const emailText = await newPage.locator("p.red").textContent();
  const email = emailText.split("@")[1].split(" ")[0];
  console.log(email);
  await page.locator("#username").fill(email);
  await page.locator("#username").inputValue();
});

//TextContent and inputValue menthod
//texContent only works with text attached to DOM, so to extract for ex:
// email after input we need to use .inputValue
