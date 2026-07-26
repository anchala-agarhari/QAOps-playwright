import { test, expect, request } from "@playwright/test";
import { EMAILUtils, GMAIL_USER } from "./utils/EMAILUtils";

test("Login as Yahoo user via API", async ({ page }) => {
  const apiContext = await request.newContext();

  const response = await apiContext.post(
    "https://api.eventhub.rahulshettyacademy.com/api/auth/login",
    {
      accept: "application/json",
      "Content-Type": "application/json",
      data: {
        email: "student@example.com",
        password: "secret123",
      },
    },
  );
  console.log("this is the response", response);
  const responseBody = await response.json();
  console.log("Response Body:", responseBody);
  await expect(responseBody.success).toBeTruthy();
  const token = responseBody.token;
  console.log("token:", token);

  const bookingResponse = await apiContext.post(
    "https://api.eventhub.rahulshettyacademy.com/api/bookings",
    {
      headers: {
        Authorization: response.token,
        accept: "application/json",
        "Content-Type": "application/json",
      },
      data: {
        eventId: 1,
        customerName: "Priya Sharma",
        customerEmail: "student@example.com",
        customerPhone: "+91-9876543210",
        quantity: 2,
      },
    },
  );
  const bookingResponseData = await bookingResponse.json();
  console.log("bookingResponseData:", bookingResponseData);

  const emailUtils = new EMAILUtils();
  await emailUtils.loginAs(page, GMAIL_USER);
});
