import { Login } from "./loginForm.page";
import { type Page } from "@playwright/test";
import { FileUpload } from "./fileUpload.page";

export class BasePage {
  readonly login: Login;
  readonly fileUpload: FileUpload;
  readonly page: Page;

  public constructor(page: Page) {
    this.page = page;
    this.login = new Login(this.page);
    this.fileUpload = new FileUpload(this.page);
  }
}
