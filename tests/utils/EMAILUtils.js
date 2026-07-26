export const GMAIL_USER = {
  gmailUser: "fm.automation.user@gmail.com",
  gmailPassword: "Automation@123",
};

export class EMAILUtils {
  async loginAs(page, GMAIL_USER) {
    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder("you@email.com").fill(GMAIL_USER.gmailUser);
    await page.getByLabel("Password").fill(GMAIL_USER.gmailPassword);
    await page.locator("#login-btn").click();
  }
}
