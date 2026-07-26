import { test, expect, request } from "@playwright/test";
import { APiUtils } from "./utils/APiUtils";

const loginPayLoad = {
  userEmail: "anchala.agarhari@gmail.com",
  userPassword: "Password@123",
};

const orderPayLoad = {
  orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }],
};
const fakePayloadOrders = { data: [], message: "No Orders" };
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
  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      const response = await page.request.fetch(route.request());
      const body = JSON.stringify(fakePayloadOrders); //JS object -> JSON object
      route.fulfill({
        response,
        body,
      });
    },
  );

  await page.locator("button[routerlink*='myorders']").click();
  page.waitForResponse(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
  );
  // await page.locator("tbody").waitFor();
  // const rows = await page.locator("tbody tr");
});

