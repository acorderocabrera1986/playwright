import { test, expect } from '../../src/fixtures';
import { USERS } from '../../src/data/users';
import { SELECTORS } from '../../src/constants';

/**
 * Login UI tests — run WITHOUT storageState.
 * Validate the visual appearance and behaviour of the login form.
 */

test.describe('Login Page - UI', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should have correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Practice Software Testing/i);
  });

  test('should have all required form elements', async ({ loginPage }) => {
    await loginPage.expectLoginPageVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('should mask password field', async ({ loginPage }) => {
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('should navigate to register page', async ({ loginPage, page }) => {
    await loginPage.goto();
    await page.locator(SELECTORS.REGISTER_LINK).click();
    await expect(page).toHaveURL(/\/auth\/register/);
  });

  test('should redirect to home after successful login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.validCustomer.email, USERS.validCustomer.password);

    await page.waitForURL(/\/(account.*)?$/, { timeout: 15_000 });
    await expect(page.locator(SELECTORS.NAV_MENU)).toBeVisible();
  });

  test('should not redirect on failed login', async ({ loginPage, page }) => {
    await loginPage.login(USERS.invalidUser.email, USERS.invalidUser.password);

    await expect(page).toHaveURL(/\/auth\/login/);
    await loginPage.expectLoginError();
  });
});
