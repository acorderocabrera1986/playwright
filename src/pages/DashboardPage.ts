import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS } from '../constants';

/**
 * DashboardPage - Page Object for the main home page after login.
 * URL: /
 */
export class DashboardPage extends BasePage {
  readonly navbarUser: Locator;
  readonly logoutButton: Locator;
  readonly accountLink: Locator;
  readonly productGrid: Locator;
  readonly searchInput: Locator;
  readonly searchSubmit: Locator;
  readonly searchReset: Locator;
  readonly navHome: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.navbarUser = page.locator(SELECTORS.NAV_MENU);
    this.logoutButton = page.locator(SELECTORS.NAV_SIGN_OUT);
    this.accountLink = page.locator(SELECTORS.NAV_MY_ACCOUNT);
    this.productGrid = page.locator(SELECTORS.PRODUCT_NAME);
    this.searchInput = page.locator(SELECTORS.SEARCH_QUERY);
    this.searchSubmit = page.locator(SELECTORS.SEARCH_SUBMIT);
    this.searchReset = page.locator(SELECTORS.SEARCH_RESET);
    this.navHome = page.locator(SELECTORS.NAV_HOME);
    this.sortDropdown = page.locator(SELECTORS.SORT);
  }

  async goto() {
    await this.navigate('/');
  }

  async logout() {
    await this.clickElement(this.navbarUser);
    await this.clickElement(this.logoutButton);
    await this.waitForUrl(/\/auth\/login/);
  }

  async searchProduct(query: string) {
    await this.fillField(this.searchInput, query);
    await this.clickElement(this.searchSubmit);
    await this.waitForPageLoad();
  }

  async getProductCount(): Promise<number> {
    return this.productGrid.count();
  }

  async expectUserLoggedIn() {
    await expect(this.navbarUser).toBeVisible();
  }

  async expectProductsVisible() {
    await expect(this.productGrid.first()).toBeVisible();
  }

  async expectNoProducts() {
    await expect(this.productGrid).toHaveCount(0);
  }

  async resetSearch() {
    await this.clickElement(this.searchReset);
    await this.waitForPageLoad();
  }

  async sortBy(option: string) {
    await this.sortDropdown.selectOption(option);
    await this.waitForPageLoad();
  }
}
