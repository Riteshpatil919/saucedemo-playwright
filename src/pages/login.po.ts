import { Page, expect } from "@playwright/test";
import { TCredentials } from "../types/credentials.type";

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async login(creds: TCredentials): Promise<void> {
    await this.page.fill("#user-name", creds.username);
    await this.page.fill("#password", creds.password);
    await this.page.click("#login-button");
  }

  async verifyLoginPageVisible(): Promise<void> {
    await expect(this.page.locator("#login-button")).toBeVisible();
  }

  async verifyHomePageVisible(): Promise<void> {
    await expect(this.page.locator(".inventory_list")).toBeVisible();
  }
}
