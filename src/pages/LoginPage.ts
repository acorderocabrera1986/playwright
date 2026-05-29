import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../constants';

/**
 * LoginPage - Page Object for the login page.
 * URL: /auth/login
 */
export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator(SELECTORS.LOGIN_EMAIL);
    this.passwordInput = page.locator(SELECTORS.LOGIN_PASSWORD);
    this.loginButton = page.locator(SELECTORS.LOGIN_SUBMIT);
    this.errorMessage = page.locator(SELECTORS.LOGIN_ERROR);
    this.forgotPasswordLink = page.locator(SELECTORS.FORGOT_PASSWORD_LINK);
    this.registerLink = page.locator(SELECTORS.REGISTER_LINK);
  }

  async goto() {
    await this.navigate('/auth/login');
    await this.emailInput.waitFor({ state: 'visible', timeout: 30_000 });
  }

  async login(email: string, password: string) {
    await this.fillField(this.emailInput, email);
    await this.fillField(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async loginAndWaitForRedirect(email: string, password: string) {
    await this.login(email, password);
    await this.waitForUrl(/\/(account|$)/);
  }

  async expectLoginError(message?: string) {
    await expect(this.errorMessage).toBeVisible();
    if (message) {
      await this.expectText(this.errorMessage, message);
    }
  }

  async expectLoginPageVisible() {
    await expect(this.emailInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }
}
