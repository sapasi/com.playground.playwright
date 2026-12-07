import { Then } from "../fixtures/uiFixture";
import { DataTable } from "playwright-bdd";

Then(
  "User should validate description as {string}",
  async ({ uiFixture }, arg: string) => {
    await uiFixture.fileUpload.validateTextOnScreen(arg);
  },
);

Then("User set a input file in Choose file section", async ({ uiFixture }) => {
  await uiFixture.fileUpload.uploadFile_ChooseFile();
});

Then(
  "User set a input file in Profile Photo section",
  async ({ uiFixture }) => {
    await uiFixture.fileUpload.uploadFile_ProfilePhoto();
  },
);

Then("User set a input file in attachement section", async ({ uiFixture }) => {
  await uiFixture.fileUpload.uploadFile_ByDroppingFile();
});
