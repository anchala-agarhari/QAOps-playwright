import { test, expect } from "@playwright/test";

test("1. Page playwright test", async ({ page }) => {
  // Goto Page
  const USERNAME = page.locator("#username");
  const PASSWORD = page.locator("#password");
  const SUBMIT = page.locator('[type="submit"]');

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  //get Title
  console.log(await page.title());

  //assert Title
  //   await expect(page).toHaveTitle("Google");

  //To login with incorrect credential and extract error message
  await USERNAME.fill("rahulshetty");
  await PASSWORD.fill("Learning@830$3mK2");
  await SUBMIT.click();
  console.log(await page.locator('[style*="block"]').textContent()); //css used [attribute = value] and text content to extract text
  await expect(page.locator('[style*="block"]')).toContainText("Incorrect"); //assert correct text is captured
});

test("2. Correct username and password", async ({ page }) => {
  // locators
  const USERNAME = page.locator("#username");
  const PASSWORD = page.locator("#password");
  const SUBMIT = page.locator('[type="submit"]');
  const CARDTitles = page.locator(".card-body a");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await USERNAME.fill("rahulshettyacademy");
  await PASSWORD.fill("Learning@830$3mK2");

  expect(await page.screenshot()).toMatchSnapshot("visualtesting.png");
  await SUBMIT.click();
  console.log(await CARDTitles.first().textContent()); //to get first or nth element text, xpath can be -> //a[text()="iphone X"]
  console.log(await CARDTitles.nth(1).textContent()); //IMP: textContent method works title it is attached to DOM

  //To grab all the element title in the list (As list has 4 elements)
  //Method to get all text, but allTextContents is flaky as there is no rule for visiblity as textcontent method

  const allTitles = await CARDTitles.allTextContents();
  console.log(allTitles);

  // test("3. Assignment Question", async ({ page }) => {
  //   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  //   await page.locator("#userEmail").fill("anchala.agarhari@gmail.com");
  //   await page.locator("#userPassword").fill("Password@123");
  //   await page.locator("#login").click();
  //   await page.waitForLoadState("networkidle"); //as alltextcontent method doesn't have rule to wait so use this so that test down't fail.
  //   console.log(await page.locator("h5 b").first().textContent());
  // });
});
