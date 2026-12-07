import { type Page, type Locator, expect } from "@playwright/test";
import path from "path";
import { cwd, execPath } from "process";

export class FileUpload {
  readonly page: Page;
  readonly chooseFileField: Locator;
  readonly profileFileChooser: Locator;

  public constructor(page: Page) {
    this.page = page;
    this.chooseFileField = this.page
      .locator(".form-group")
      .filter({ has: this.page.getByLabel("Choose file") })
      .locator("#file-upload");

    this.profileFileChooser = this.page
      .locator(".form-group")
      .filter({ has: this.page.getByLabel("Profile photo") })
      .locator("#profile-photo");
  }

  async validateTextOnScreen(textToValidate: string) {
    let textOnScreen = this.page.getByText(textToValidate, { exact: true });
    await expect(textOnScreen).toBeVisible();
  }

  async uploadFile_ChooseFile() {
    await expect(this.chooseFileField).toBeVisible();
    let filePath = path.resolve(process.cwd(), "src/documents", "logo.png");
    await this.chooseFileField.setInputFiles(filePath);

    await expect(this.page.getByTestId("uploaded-file")).toBeVisible();
    await expect(this.page.getByTestId("uploaded-file")).toHaveText(
      "Selected file: logo.png",
    );
  }

  async uploadFile_ProfilePhoto() {
    await expect(this.profileFileChooser).toBeVisible();
    let filePath = path.resolve(cwd(), "src/documents", "lession1.png");

    let [fileChooser] = await Promise.all([
      this.page.waitForEvent("filechooser"),
      this.profileFileChooser.click(),
    ]);

    await fileChooser.setFiles(filePath);
    await expect(
      this.page.getByAltText("Preview of lession1.png"),
    ).toBeVisible();
    await expect(
      this.page.getByRole("button", { name: "Remove photo" }),
    ).toBeVisible();
  }

  async uploadFile_ByDroppingFile() {
    await expect(this.page.locator(".drop-zone")).toBeVisible();
    await this.page.locator(".drop-zone").scrollIntoViewIfNeeded();
    const dataTransfer = await this.page.evaluateHandle(() => {
      const dt = new DataTransfer();
      dt.items.add(new File(["hello"], "hello.txt", { type: "text/plain" }));
      return dt;
    });

    await this.page
      .getByText("Drop files here")
      .dispatchEvent("drop", { dataTransfer });

    await expect(
      this.page.getByRole("button", { name: "Remove" }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("button", { name: "Upload" }),
    ).toBeVisible();
  }
}
