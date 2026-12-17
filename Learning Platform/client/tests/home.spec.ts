import { expect, test } from "@playwright/test";

test.describe("Homepage", () => {
  test("renders the hero and featured course content", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/BT Learn/i);
    await expect(
      page.getByRole("heading", { name: /unlock your potential/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /explore courses/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /featured courses/i })
    ).toBeVisible();
    await expect(page.getByTestId("course-card").first()).toBeVisible();
  });

  test("navigates from the hero to the course catalog", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("link", { name: /explore courses/i }).click();
    await expect(page).toHaveURL(/\/courses$/);
    await expect(
      page.getByRole("heading", { name: /course catalog/i })
    ).toBeVisible();
  });
});
