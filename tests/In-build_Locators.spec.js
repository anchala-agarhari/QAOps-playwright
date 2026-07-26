import { test, expect } from "@playwright/test";

/* Goto page
Scan and select item passed in test
add to cart
check if item is added to cart
Verify item added is same displayed in my cart*/
const LoginEmail = "anchala.agarhari@gmail.com";
test("Add to cart", async ({ page }) => {
  const productName = "ADIDAS ORIGINAL";
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.getByPlaceholder("email@example.com").fill(LoginEmail);
  await page.getByPlaceholder("enter your passsword").fill("Password@123");
  await page.getByRole("button", { name: "Login" }).click();
  await page.waitForLoadState("networkidle"); //as alltextcontent method doesn't have rule to wait so use this so that test down't fail.
  console.log(await page.locator("h5 b").first().textContent());
  const products = await page.locator(".card-body ");
  await page
    .locator(".card-body")
    .filter({ hasText: "ADIDAS ORIGINAL" })
    .getByRole("button", { name: " Add To Cart" })
    .click();

  await page
    .getByRole("listitem")
    .getByRole("button", { name: "Cart" })
    .click();

  await page.locator("div li").first().waitFor(); //we are using this because we have to wait till all element on page loads so that test doen't fail.
  const bool = await page.getByText("ADIDAS ORIGINAL").isVisible(); //locator based on text with tags.

  expect(bool).toBeTruthy();
  await page.getByRole("button", { name: "Checkout" }).click();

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
    .getByPlaceholder("Select Country")
    .pressSequentially("ind", { delay: 200 });

  await page.getByText(" India").nth(1).click();

  const greyedEmail = await page.locator("[style*=lightgray]").textContent();
  console.log(greyedEmail);

  await expect(page.locator("[style*=lightgray]")).toHaveText(LoginEmail);
  await page.getByText("Place Order ").click();

  await page.pause();
  console.log(await page.getByText(" Thankyou for the order. ").textContent());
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
