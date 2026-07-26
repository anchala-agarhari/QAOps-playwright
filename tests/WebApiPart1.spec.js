import { test, expect, request } from "@playwright/test";
import { APiUtils } from "./utils/APiUtils";

const loginPayLoad = {
  userEmail: "anchala.agarhari@gmail.com",
  userPassword: "Password@123",
};

const orderPayLoad = {
  orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};
let response;

test.beforeAll("Steps before all", async ({}) => {
  const apiContext = await request.newContext();
  const apiUtils = new APiUtils(loginPayLoad, apiContext);
  response = await apiUtils.createOrder(orderPayLoad);
  console.log(response, "response1");
});

test("", async ({ page }) => {
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, response.token);
  await page.goto("https://rahulshettyacademy.com/client");

  await page.locator("button[routerlink*='myorders']").click();
  await page.locator("tbody").waitFor();
  const rows = await page.locator("tbody tr");

  for (let i = 0; i < (await rows.count()); ++i) {
    const rowOrderId = await rows.nth(i).locator("th").textContent();
    if (response.orderId.includes(rowOrderId)) {
      await rows.nth(i).locator("button").first().click();
      break;
    }
  }

  const orderIdDetails = await page.locator(".col-text").textContent();
  //await page.pause();
  expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
});
