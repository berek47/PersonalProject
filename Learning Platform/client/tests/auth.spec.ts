import { expect, test } from "@playwright/test";

test.describe("Authentication integration", () => {
  test("navigates between sign in and sign up", async ({ page }) => {
    await page.goto("/sign-in");

    await expect(page.getByText(/^Sign In$/)).toBeVisible();
    await page.getByRole("link", { name: /sign up/i }).click();
    await expect(page).toHaveURL(/\/sign-up$/);
    await expect(page.getByText(/^Sign Up$/)).toBeVisible();
  });

  test("shows validation messages on empty sign in submission", async ({
    page,
  }) => {
    await page.goto("/sign-in");

    await page.getByRole("button", { name: /login/i }).click();

    await expect(page.getByText(/please enter a valid email/i)).toBeVisible();
    await expect(page.getByText(/password is required/i)).toBeVisible();
  });

  test("shows validation messages on empty sign up submission", async ({
    page,
  }) => {
    await page.goto("/sign-up");

    await page.getByRole("button", { name: /create an account/i }).click();

    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(page.getByText(/please enter a valid email/i)).toBeVisible();
    await expect(page.getByText(/please confirm password/i)).toBeVisible();
  });
});
