import { expect, test } from "@playwright/test";

test.describe("Catalog integration", () => {
  test("shows live course cards and filtering controls", async ({ page }) => {
    await page.goto("/courses");

    await expect(
      page.getByRole("heading", { name: /course catalog/i })
    ).toBeVisible();
    await expect(
      page.getByPlaceholder(/search for courses, topics, or instructors/i)
    ).toBeVisible();
    await expect(page.getByTestId("course-card").first()).toBeVisible();
  });

  test("submits a search and preserves the catalog route", async ({ page }) => {
    await page.goto("/courses");

    await page
      .getByPlaceholder(/search for courses, topics, or instructors/i)
      .fill("react");
    await page.getByRole("button", { name: /^search$/i }).click();

    await expect(page).toHaveURL(/\/courses\?search=react/);
    await expect(page.getByText(/active filters:/i)).toBeVisible();
  });
});

test.describe("Course detail e2e", () => {
  test("opens a seeded course and shows lessons plus enrollment CTA", async ({
    page,
  }) => {
    await page.goto("/courses/complete-web-development-bootcamp");

    await expect(
      page.getByRole("heading", { name: /complete 2024 web development bootcamp/i })
    ).toBeVisible();
    await expect(page.getByText(/^Course Content$/)).toBeVisible();
    await expect(page.getByText(/introduction to web development/i)).toBeVisible();

    const enrollmentCta = page
      .getByRole("link", { name: /sign in to enroll/i })
      .or(page.getByRole("button", { name: /enroll|continue learning/i }));

    await expect(enrollmentCta.first()).toBeVisible();
  });
});
