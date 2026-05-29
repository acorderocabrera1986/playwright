import { test, expect } from '../../src/fixtures';

/**
 * Dashboard tests — run WITH storageState (already authenticated).
 * Login state is reused from auth.setup.ts, not repeated in each test.
 */

test.describe('Dashboard', () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.goto();
  });

  test('should display products on home page', async ({ dashboardPage }) => {
    await dashboardPage.expectProductsVisible();

    const count = await dashboardPage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should display navbar for authenticated user', async ({ dashboardPage }) => {
    await dashboardPage.expectUserLoggedIn();
  });

  test('should search for a product', async ({ dashboardPage }) => {
    await dashboardPage.searchProduct('Hammer');

    await dashboardPage.expectProductsVisible();
  });

  test('should show empty results for unknown product', async ({ dashboardPage }) => {
    await dashboardPage.searchProduct('xyzproductnotexist999');

    await dashboardPage.expectNoProducts();
  });

  test('should display home nav link', async ({ dashboardPage }) => {
    await expect(dashboardPage.navHome).toBeVisible();
  });

  test('should navigate to account page', async ({ dashboardPage, page }) => {
    await dashboardPage.clickElement(dashboardPage.navbarUser);
    await dashboardPage.clickElement(dashboardPage.accountLink);

    await expect(page).toHaveURL(/\/account/);
  });
});
