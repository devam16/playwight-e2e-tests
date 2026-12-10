import { test, expect } from "@playwright/test";

test.describe("Login Tests", () => {
  test.beforeEach("Navigate to the login page", async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.getByRole("link", { name: "Make Appointment" }).click();
    // await page.getByRole("button", { name: "Login" }).click();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  });

  test("login with correct credentials successfully", async ({ page }) => {
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByRole("button", { name: "Login" }).click();
  });

  test("login with incorrect credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("John Doe");
    await page.getByLabel("Password").click();
    await page.getByLabel("Password").fill("ThisIsAPassword");
    await page.getByRole("button", { name: "Login" }).click();
    await page.getByText("Login failed! Please ensure").click();
  });

  test("login with no credentials", async ({ page }) => {
    await page.getByRole("button", { name: "Login" }).click();
    await expect(page.locator("#login")).toContainText(
      "Login failed! Please ensure the username and password are valid.",
    );
  });
});
