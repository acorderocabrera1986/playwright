import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { USERS } from '../../src/data/users';
import { SELECTORS } from '../../src/constants';
import path from 'path';

/**
 * Auth Setup - Runs ONCE before all dependent projects.
 * Saves the authentication state (cookies + localStorage) to a JSON file
 * that other projects reuse, avoiding a login in every test.
 */

const AUTH_FILE = path.join(__dirname, '../../playwright/.auth/user.json');

setup('authenticate as customer', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.expectLoginPageVisible();

  await loginPage.login(USERS.validCustomer.email, USERS.validCustomer.password);

  await page.waitForURL(/\/(account.*)?$/, { timeout: 15_000 });
  await expect(page.locator(SELECTORS.NAV_MENU)).toBeVisible();

  await page.context().storageState({ path: AUTH_FILE });
});
