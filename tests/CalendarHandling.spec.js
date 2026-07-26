import { test, expect } from "@playwright/test";

test("Add to cart", async ({ page }) => {
  const date = "30";
  const month = "10";
  const year = "2001";
  const expectedValues = [month, date, year];

  await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
  await page.locator(".react-date-picker__inputGroup").click();
  await page.locator(".react-calendar__navigation__label").dblclick();
  await page.locator(".react-calendar__navigation__prev-button").dblclick();

  await page.getByText("2001").nth(1).click();
  //calendr change in anchala fixes branch

  await page
    .locator(".react-calendar__tile.react-calendar__year-view__months__month")
    .nth(Number(month) - 1)
    .click();
  await page
    .locator(".react-calendar__month-view__days__day")
    .filter({ hasText: date })
    .click();
  const dateInput = await page.locator(".react-date-picker__inputGroup__input");

  for (let i = 0; i < expectedValues.length; i++) {
    const value = await dateInput.nth(i).inputValue();
    console.log(value);
    await expect(value).toEqual(expectedValues[i]);
  }
});
