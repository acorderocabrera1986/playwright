import { test, expect } from '../../src/fixtures';
import { USERS } from '../../src/data/users';
import { SELECTORS } from '../../src/constants';

/**
 * Authentication tests — run WITHOUT storageState (project 'auth-tests').
 * Validate login/logout behaviour from scratch.
 */

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should display login form correctly', async ({ loginPage }) => {
    await loginPage.expectLoginPageVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('should login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login(USERS.validCustomer.email, USERS.validCustomer.password);

    await page.waitForURL(/\/(account.*)?$/, { timeout: 15_000 });
    await expect(page.locator(SELECTORS.NAV_MENU)).toBeVisible();
  });

  test('should show error with invalid credentials', async ({ loginPage }) => {
    await loginPage.login(USERS.invalidUser.email, USERS.invalidUser.password);

    await loginPage.expectLoginError();
  });

  test('should not submit with empty credentials', async ({ loginPage, page }) => {
    await loginPage.login(USERS.emptyCredentials.email, USERS.emptyCredentials.password);

    await expect(page).toHaveURL(/\/auth\/login/);
    await loginPage.expectLoginPageVisible();
  });

  test('should show error with valid email but wrong password', async ({ loginPage }) => {
    await loginPage.login(USERS.validCustomer.email, 'wrongpassword123');

    await loginPage.expectLoginError();
  });

  test('should logout successfully after login', async ({ loginPage, dashboardPage, page }) => {
    await loginPage.login(USERS.validCustomer.email, USERS.validCustomer.password);
    await page.waitForURL(/\/(account.*)?$/, { timeout: 15_000 });

    await dashboardPage.logout();

    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
