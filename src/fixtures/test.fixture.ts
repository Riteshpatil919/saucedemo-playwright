import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.po";

// Extend Playwright’s base test
type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export { expect } from "@playwright/test";
