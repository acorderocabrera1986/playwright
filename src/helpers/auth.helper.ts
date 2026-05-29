import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SELECTORS } from '../constants';

/**
 * AuthHelper - Utility functions for authentication.
 */
export class AuthHelper {
  private loginPage: LoginPage;

  constructor(private page: Page) {
    this.loginPage = new LoginPage(page);
  }

  /**
   * Performs login and returns true if successful.
   */
  async loginAs(email: string, password: string): Promise<boolean> {
    await this.loginPage.goto();
    await this.loginPage.login(email, password);
    try {
      await this.page.waitForURL(/\/$/, { timeout: 5_000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Checks if the user is authenticated by inspecting the current URL.
   */
  async isAuthenticated(): Promise<boolean> {
    const url = this.page.url();
    return !url.includes('/auth/login');
  }

  /**
   * Logs out and waits to be redirected to the login page.
   */
  async logout() {
    await this.page.locator(SELECTORS.NAV_MENU).click();
    await this.page.locator(SELECTORS.NAV_SIGN_OUT).click();
    await this.page.waitForURL(/\/auth\/login/);
  }
}
