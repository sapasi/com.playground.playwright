import { error } from "node:console";
import { Given, When, Then } from "../fixtures/uiFixture";
import { DataTable } from "playwright-bdd";

Given("I launch playwright playground home screen", async ({ uiFixture }) => {
  await uiFixture.login.launchURL();
});

Given("User scroll to see the Login Form section", async ({ uiFixture }) => {
  await uiFixture.login.scrollToViewLoginLink();
});

When("User click on {string} link", async ({ uiFixture }, arg) => {
  await uiFixture.login.clickOnLink(arg);
});

Then(
  "User should see below headers:",
  async ({ uiFixture }, dataTable: DataTable) => {
    for (let row of dataTable.hashes()) {
      if (!row) {
        throw new Error("Header is missing");
      }
      await uiFixture.login.validateHeader(row.header_info ?? "header_info");
    }
  },
);

Then("User should see below labels:", async ({ uiFixture }, dataTable) => {
  for (let row of dataTable.hashes()) {
    if (!row) {
      throw new Error("Label is not found");
    }
    await uiFixture.login.validateLabel(row.label_info ?? "label_info");
  }
});

Then("User should see below placeholder:", async ({ uiFixture }, dataTable) => {
  for (let row of dataTable.hashes()) {
    if (!row) {
      throw new Error("Placeholder not found");
    }
    await uiFixture.login.validatePlaceholder(
      row.placeholder_info ?? "placeholder_info",
    );
  }
});

Then("User enter valid credential in login Form", async ({ uiFixture }) => {
  await uiFixture.login.enterUsername();
  await uiFixture.login.enterPassword();
});

Then("User click on {string} button", async ({ uiFixture }, arg) => {
  await uiFixture.login.clickOnButton(arg);
});

Then(
  "User should validate the success message {string}",
  async ({ uiFixture }, arg) => {
    await uiFixture.login.validateTextOnScreen(arg);
  },
);

Then("User should validate password text", async ({ uiFixture }) => {
  await uiFixture.login.validateInputFieldText();
});

When("User enter invalid credential in login Form", async ({ uiFixture }) => {
  await uiFixture.login.enterUsername();
  await uiFixture.login.enterInvalidPassword();
});

Then(
  "User should validate the error message {string}",
  async ({ uiFixture }, arg) => {
    await uiFixture.login.validateTextOnScreen(arg);
  },
);
