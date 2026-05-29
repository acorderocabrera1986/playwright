/**
 * SELECTORS - Centralized data-test attribute selectors.
 * Using constants prevents duplication and makes selector updates a single-line change.
 */
export const SELECTORS = {
  // ── Navigation ──────────────────────────────────────────────────────────
  NAV_HOME:         '[data-test="nav-home"]',
  NAV_MENU:         '[data-test="nav-menu"]',
  NAV_SIGN_OUT:     '[data-test="nav-sign-out"]',
  NAV_MY_ACCOUNT:   '[data-test="nav-my-account"]',
  NAV_MY_FAVORITES: '[data-test="nav-my-favorites"]',
  NAV_MY_PROFILE:   '[data-test="nav-my-profile"]',
  NAV_MY_INVOICES:  '[data-test="nav-my-invoices"]',
  NAV_MY_MESSAGES:  '[data-test="nav-my-messages"]',

  // ── Login form ───────────────────────────────────────────────────────────
  LOGIN_EMAIL:           '[data-test="email"]',
  LOGIN_PASSWORD:        '[data-test="password"]',
  LOGIN_SUBMIT:          '[data-test="login-submit"]',
  LOGIN_ERROR:           '[data-test="login-error"]',
  FORGOT_PASSWORD_LINK:  '[data-test="forgot-password-link"]',
  REGISTER_LINK:         '[data-test="register-link"]',

  // ── Products ─────────────────────────────────────────────────────────────
  PRODUCT_NAME:  '[data-test="product-name"]',
  PRODUCT_PRICE: '[data-test="product-price"]',

  // ── Search ───────────────────────────────────────────────────────────────
  SEARCH_QUERY:  '[data-test="search-query"]',
  SEARCH_SUBMIT: '[data-test="search-submit"]',
  SEARCH_RESET:  '[data-test="search-reset"]',

  // ── Sort & Filters ────────────────────────────────────────────────────────
  SORT: '[data-test="sort"]',
} as const;
