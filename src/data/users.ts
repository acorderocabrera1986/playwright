/**
 * User data for tests.
 * In real projects, use environment variables for sensitive credentials.
 */

export interface User {
  email: string;
  password: string;
  name?: string;
  role?: 'customer' | 'admin';
}

export const USERS = {
  validCustomer: {
    email: process.env.TEST_USER_EMAIL || 'customer@practicesoftwaretesting.com',
    password: process.env.TEST_USER_PASSWORD || 'welcome01',
    name: 'Jane Doe',
    role: 'customer' as const,
  },
  adminUser: {
    email: process.env.ADMIN_EMAIL || 'admin@practicesoftwaretesting.com',
    password: process.env.ADMIN_PASSWORD || 'welcome01',
    name: 'Admin User',
    role: 'admin' as const,
  },
  invalidUser: {
    email: 'invalid@example.com',
    password: 'wrongpassword',
  },
  emptyCredentials: {
    email: '',
    password: '',
  },
};
