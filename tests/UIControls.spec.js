import { test, expect } from "@playwright/test";

test("UI controls", async ({ page }) => {
  // Selecting from drop down
  const USERNAME = page.locator("#username");
  const PASSWORD = page.locator("#password");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await USERNAME.fill("rahulshettyacademy");
  await PASSWORD.fill("Learning@830$3mK2");
  const DROPDOWN = page.locator("select.form-control");
  await DROPDOWN.selectOption("consult"); //selectoption is used to select options from drop down

  //selecting drop down
  await page.locator('[name="terms"]').click();
  await expect(page.locator('[name="terms"]')).toBeChecked();
  await page.locator('[name="terms"]').uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await page.locator(".radiotextsty").last().click();
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  await page.locator("#okayBtn").click();
  console.log(await page.locator(".modal-body").textContent());
  await expect(page.locator(".modal-body")).toContainText(
    "You will be limited to only fewer functionalities of the app. Proceed?",
  );

  await page.pause(); //pauses the page after execution

  //assertion to validate attribute has expected value
  await expect(page.locator('[href*="documents-request"]')).toHaveAttribute(
    "class",
    "blinkingText",
  ); //class="blinkingText" ,[href*="documents-request"]
});
