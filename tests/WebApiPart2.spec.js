//63. How to save session storage using Playwright and inject into new Browser context
//create new context and store stage in json file
// again create new context and store that json file in varaibale
//use that variable data in test, by create new page from webcontext.

import { test, expect } from "@playwright/test";
let webContext;
test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill(LoginEmail);
  await page.locator("#userPassword").fill("Password@123");
  await page.locator("#login").click();
  await page.waitForLoadState("networkidle");
  context.storageState({ path: "state.json" }); //step 1
  webContext = await browser.newContext({ storageState: "state.json" }); //step 2
});

const LoginEmail = "anchala.agarhari@gmail.com";

test("Add to cart", async ({}) => {
  //no page is passed as fixture because we are passing page dynamically
  const productName = "ADIDAS ORIGINAL";
  const page = await webContext.newPage(); //step 3
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  const products = await page.locator(".card-body ");
  const count = await products.count();
  console.log("count  ", count);

  for (let i = 0; i < count; i++) {
    if ((await products.nth(i).locator("b").textContent()) === productName) {
      //locator chaining
      await page.locator(" .w-10").nth(i).click(); //await products.nth(i).locator("text = Add To Cart")
      break; //beacuse no need to iterrate over all elements
    }
  }
  await page.locator('[routerlink*="cart"]').click();
  await page.locator("div li").first().waitFor(); //we are using this because we have to wait till all element on page loads so that test doen't fail.
  const bool = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible(); //locator based on text with tags.

  expect(bool).toBeTruthy();
  await page.locator('button:has-text("Checkout")').click();

  //Enter personal
  await page
    .locator("input.input.txt.text-validated")
    .first()
    .fill("4542 9931 9292 2293");
  await page.locator(".input.ddl").first().selectOption("02");
  await page.locator(".input.ddl").last().selectOption("17");

  await page.locator("input.input.txt").nth(2).fill("Anchala Kumari");
  await page.locator("input.input.txt").nth(3).fill("rahulshettyacademy");
  await page.locator(".btn.btn-primary.mt-1").click();
  const couponVerfiedText = await page
    .locator(".mt-1.ng-star-inserted")
    .textContent();
  await expect(page.locator(".mt-1.ng-star-inserted")).toContainText(
    "* Coupon Applied",
  );
  console.log(couponVerfiedText);
  await page
    .locator('[placeholder*="Country"]')
    .pressSequentially("ind", { delay: 200 });
  const dropDown = page.locator("section.ng-star-inserted");
  await dropDown.waitFor(); //isVisible checks the immediate state of an element and returns a boolean, while waitFor pauses execution until a specific condition or state is met
  const buttonCount = await dropDown.locator("button").count();
  for (let i = 0; i < buttonCount; i++) {
    if ((await dropDown.locator("button").nth(i).textContent()) === " India") {
      await dropDown.locator("button").nth(i).click();
      break;
    }
  }

  const countryText = await page
    .locator('[placeholder*="Country"]')
    .textContent();
  console.log(countryText);
  const greyedEmail = await page.locator("[style*=lightgray]").textContent();
  console.log(greyedEmail);

  await expect(page.locator("[style*=lightgray]")).toHaveText(LoginEmail);
  await page.locator(".action__submit").click();
  console.log(await page.locator(".hero-primary").textContent());
  await expect(page.locator(".hero-primary")).toHaveText(
    " Thankyou for the order. ",
  );
  const orderId = await page
    .locator("tbody tr.ng-star-inserted")
    .first()
    .textContent();
  const extractedOrderId = orderId.split(" ")[2];
  console.log(extractedOrderId);

  await page.locator('[routerlink*="/dashboard/myorders"]').first().click();
  await page.locator('.table-hover [scope="row"]').first().waitFor(); //wait for element to load so that test doesn't fail

  const orderCount = await page.locator('.table-hover [scope="row"]').count();
  console.log(orderCount);

  for (let i = 0; i < orderCount; i++) {
    if (
      (await page.locator('tr th[scope="row"]').nth(i).textContent()) ===
      extractedOrderId
    ) {
      await page.locator("td button.btn-primary").nth(i).click();
      break;
    }
  }

  await page.locator(".email-title").waitFor();
  await expect(page.locator(".col-text.-main")).toHaveText(extractedOrderId);
});
