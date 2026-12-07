import { type Page, type Locator, expect } from "@playwright/test";

export class Login {
  private page: Page;
  readonly userNameField: Locator;
  readonly passwordField: Locator;

  public constructor(page: Page) {
    this.page = page;
    this.userNameField = this.page.getByPlaceholder("Enter username", {
      exact: true,
    });
    this.passwordField = this.page.getByPlaceholder("Enter password", {
      exact: true,
    });
  }

  async launchURL() {
    await this.page.goto("/");
    await this.page.waitForLoadState("load");
  }

  async scrollToViewLink(linkName: string) {
    let linkToValidate = this.page
      .getByRole("link", {
        name: linkName,
        exact: true,
      })
      .first();
    await linkToValidate.scrollIntoViewIfNeeded();
  }

  async clickOnLink(arg: string) {
    let linkToClick = this.page
      .getByRole("link", { name: arg, exact: true })
      .first();
    await expect(linkToClick).toBeVisible();
    await linkToClick.click();
  }

  async validateHeader(header: string) {
    let headerToValidate = this.page.getByRole("heading", {
      name: header,
      exact: true,
    });
    await expect(headerToValidate).toBeVisible();
  }

  async validateLabel(label: string) {
    let labelToValidate = this.page.getByLabel(label, { exact: true });
    await expect(labelToValidate).toBeVisible();
  }

  async validatePlaceholder(placeholder: string) {
    let placeholderToValidate = this.page.getByPlaceholder(placeholder, {
      exact: true,
    });
    await expect(placeholderToValidate).toBeVisible();
  }

  async enterUsername() {
    await this.userNameField.fill(process.env.LOGIN_USERNAME ?? "");
  }

  async enterPassword() {
    await this.passwordField.fill(process.env.LOGIN_PASSWORD ?? "");
  }

  async enterInvalidPassword() {
    await this.passwordField.fill("invalid");
  }
  async clickOnButton(buttonName: string) {
    await this.page
      .getByRole("button", { name: buttonName, exact: true })
      .click();
  }

  async validateTextOnScreen(textToValidate: string) {
    let testresult = this.page.getByTestId("login-result");
    await expect(testresult).toBeVisible();
    await expect(testresult).toHaveText(textToValidate);
  }

  async validateInputFieldText() {
    let pswTextContent = await this.passwordField.getAttribute("value");
    expect(pswTextContent).toBe(process.env.LOGIN_PASSWORD);
  }
}
