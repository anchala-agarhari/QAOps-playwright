import { test, expect } from "@playwright/test";

test("Full booking flow with evenet creation", async ({ page }) => {
  await page.goto("https://eventhub.rahulshettyacademy.com");
  const UserName = "fm.automation.user@gmail.com";
  const Password = "Automation@123";

  await page.getByPlaceholder("you@email.com").fill(UserName);
  await page.getByLabel("Password").fill(Password);
  await page.locator("#login-btn").click();
  await expect(page.getByText("Browse Events →")).toBeVisible();

  //Step 2

  await page.getByRole("button", { name: "Admin" }).click();

  await page.locator('.absolute a[href="/admin/events"]').click();
  const eventName = `Test Event ${Date.now()}`;
  await page.getByTestId("event-title-input").fill(eventName);
  await page
    .locator("#admin-event-form textarea")
    .fill("Test event description");
  await page.getByLabel("City").fill("Bangalore");

  await page.getByLabel("Venue").fill("HSR");

  await page.getByLabel("Event Date & Time").fill("2024-12-31T20:00");
  await page.getByLabel("Price ($)").fill("100");
  await page.getByLabel("Total Seats").fill("50");
  await page.locator("#add-event-btn").click();
  await expect(page.getByText("Event created!")).toBeVisible();

  //step 3
  await page.goto("https://eventhub.rahulshettyacademy.com/events");
  await page.getByTestId("event-card").first().waitFor();
  await expect(
    page.getByTestId("event-card").filter({ hasText: eventName }),
  ).toBeVisible({ timeout: 5000 });
  const seatsBeforeBooking = await page
    .getByTestId("event-card")
    .filter({ hasText: eventName })
    .getByText("seats available")
    .textContent();
  console.log(seatsBeforeBooking);

  //Step 4 — Start booking

  await page.getByTestId("book-now-btn").filter({ hasText: eventName }).click();

  //Step 5 — Fill booking form

  const ticketCount = await page.locator("#ticket-count").textContent();
  await page.getByLabel("Full Name").fill("Anchala Kumari");
  await page.locator("#customer-email").fill("anchala.kumari@example.com");
  await page.getByPlaceholder("+91 98765 43210").fill("9876543210");
  await page.locator(".confirm-booking-btn").click();
  await page.pause;

  //Step 6
  await page.locator(".booking-ref").first().isVisible();
  const bookingRefNum = await page
    .locator(".booking-ref")
    .first()
    .textContent();

  //Step 7 — Verify in My Bookings
  await page.getByTestId("nav-bookings").click();
  await expect(page.url()).toEqual(
    "https://eventhub.rahulshettyacademy.com/bookings",
  );

  await page.locator("#booking-card").first().waitFor();
  const bookingRefNumFromList = await page
    .locator("#booking-card")
    .first()
    .locator(".booking-ref")
    .textContent();
  await expect(bookingRefNumFromList).toEqual(bookingRefNum);

  //Step 8
  await page.goto("https://eventhub.rahulshettyacademy.com/events");
  await page.getByTestId("event-card").first().waitFor();
  await page.getByTestId("event-card").filter({ hasText: eventName }).isVisible;
  const seatsAfterBooking = await page
    .getByTestId("event-card")
    .filter({ hasText: eventName })
    .getByText("seats available")
    .textContent();
  console.log(seatsAfterBooking);
  await expect(seatsBeforeBooking).toEqual(seatsAfterBooking - 1);
  await page.pause();
});
