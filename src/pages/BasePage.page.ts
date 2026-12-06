import { Login } from "./loginForm.page";
import { type Page } from "@playwright/test";

export class BasePage {
  readonly login: Login;
  readonly page: Page;

  public constructor(page: Page) {
    this.page = page;
    this.login = new Login(this.page);
  }
}
