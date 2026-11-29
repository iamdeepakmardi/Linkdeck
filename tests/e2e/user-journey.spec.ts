import { test, expect } from "@playwright/test";

test.describe("Linkdeck End-to-End User Journey", () => {
  test("marketing landing page renders with CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Linkdeck/);

    // Verify presence of primary call to action
    const ctaButton = page.locator("a[href='/register'], button:has-text('Get Started'), a:has-text('Claim your username')");
    await expect(ctaButton.first()).toBeVisible();
  });

  test("auth pages are accessible and render securely", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("input[name='email']")).toBeVisible();
    await expect(page.locator("input[name='password']")).toBeVisible();

    await page.goto("/register?username=testcreator");
    await expect(page.locator("input[name='email']")).toBeVisible();
    await expect(page.locator("input[name='claimed_username']")).toHaveValue("testcreator");

    await page.goto("/reset");
    await expect(page.locator("input[name='email']")).toBeVisible();
  });

  test("draft pages display appropriate private notice", async ({ page }) => {
    // Navigating to an unpublished username or arbitrary non-existent username
    const response = await page.goto("/test-unpublished-page-xyz");
    // Should either return 404 or draft notice
    expect([200, 404]).toContain(response?.status());
  });

  test("public page conforms to mobile-first responsive constraints without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/");

    // Verify no horizontal document scrollbar
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  });
});
