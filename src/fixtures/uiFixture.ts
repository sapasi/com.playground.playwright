import { createBdd, test as base } from "playwright-bdd";
import { BasePage } from "../pages/BasePage.page";

type myFixture = {
  uiFixture: BasePage;
};

export const test = base.extend<myFixture>({
  uiFixture: async ({ page }, use) => {
    let basePage = new BasePage(page);
    await use(basePage);
  },
});

export const { Given, When, Then } = createBdd(test);
