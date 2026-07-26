import { test, expect } from "@playwright/test";
import { url } from "node:inspector";

test("Security test request intercept", async ({ page }) => {
  //login and reach orders page
  //   await page.route("**/*.css", (route) => route.abort());
  page.on("request", (request) => console.log(url.request));
  page.on("response", (response) =>
    console.log(url.response, response.status()),
  );

  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill("anchala.agarhari@gmail.com");
  await page.locator("#userPassword").fill("Password@123");
  await page.locator("[value='Login']").click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();

  await page.locator("button[routerlink*='myorders']").click();
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    (route) =>
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6",
      }),
  );

  await page.locator("button:has-text('View')").first().click();
  await expect(page.locator("p").last()).toHaveText(
    "You are not authorize to view this order",
  );
});
