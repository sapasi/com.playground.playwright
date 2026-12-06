// Generated from: src\features\loginForm.feature
import { test } from "../../../fixtures/uiFixture.ts";

test.describe('To Perform Login Page validation', () => {

  test.beforeEach('Background: Launch Login Form Journey', async ({ Given, When, And, uiFixture }, testInfo) => { if (testInfo.error) return;
    await Given('I launch playwright playground home screen', null, { uiFixture }); 
    await And('User scroll to see the Login Form section', null, { uiFixture }); 
    await When('User click on "Login Form" link', null, { uiFixture }); 
  });
  
  test('To Perform Login with valid username and password', async ({ Then, And, uiFixture }) => { 
    await Then('User should see below headers:', {"dataTable":{"rows":[{"cells":[{"value":"header_info"}]},{"cells":[{"value":"Login Form"}]},{"cells":[{"value":"Login"}]}]}}, { uiFixture }); 
    await And('User should see below labels:', {"dataTable":{"rows":[{"cells":[{"value":"label_info"}]},{"cells":[{"value":"Username"}]},{"cells":[{"value":"Password"}]}]}}, { uiFixture }); 
    await And('User should see below placeholder:', {"dataTable":{"rows":[{"cells":[{"value":"placeholder_info"}]},{"cells":[{"value":"Enter username"}]},{"cells":[{"value":"Enter password"}]}]}}, { uiFixture }); 
    await And('User enter valid credential in login Form', null, { uiFixture }); 
    await Then('User click on "Login" button', null, { uiFixture }); 
    await And('User should validate the success message "Login successful"', null, { uiFixture }); 
  });

  test('To Show password feature and validate the password', async ({ When, Then, And, uiFixture }) => { 
    await When('User enter valid credential in login Form', null, { uiFixture }); 
    await And('User click on "Show password" button', null, { uiFixture }); 
    await Then('User should validate password text', null, { uiFixture }); 
  });

  test('To validate error message when credential are invalid', async ({ When, Then, And, uiFixture }) => { 
    await When('User enter invalid credential in login Form', null, { uiFixture }); 
    await Then('User click on "Login" button', null, { uiFixture }); 
    await And('User should validate the error message "Invalid username or password"', null, { uiFixture }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\loginForm.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I launch playwright playground home screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User scroll to see the Login Form section","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When User click on \"Login Form\" link","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Login Form\"","children":[{"start":15,"value":"Login Form","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then User should see below headers:","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And User should see below labels:","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"And User should see below placeholder:","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":21,"keywordType":"Outcome","textWithKeyword":"And User enter valid credential in login Form","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then User click on \"Login\" button","stepMatchArguments":[{"group":{"start":14,"value":"\"Login\"","children":[{"start":15,"value":"Login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"And User should validate the success message \"Login successful\"","stepMatchArguments":[{"group":{"start":41,"value":"\"Login successful\"","children":[{"start":42,"value":"Login successful","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":21,"pickleLine":25,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I launch playwright playground home screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User scroll to see the Login Form section","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When User click on \"Login Form\" link","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Login Form\"","children":[{"start":15,"value":"Login Form","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When User enter valid credential in login Form","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"And User click on \"Show password\" button","stepMatchArguments":[{"group":{"start":14,"value":"\"Show password\"","children":[{"start":15,"value":"Show password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then User should validate password text","stepMatchArguments":[]}]},
  {"pwTestLine":27,"pickleLine":30,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I launch playwright playground home screen","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And User scroll to see the Login Form section","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When User click on \"Login Form\" link","isBg":true,"stepMatchArguments":[{"group":{"start":14,"value":"\"Login Form\"","children":[{"start":15,"value":"Login Form","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When User enter invalid credential in login Form","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":32,"keywordType":"Outcome","textWithKeyword":"Then User click on \"Login\" button","stepMatchArguments":[{"group":{"start":14,"value":"\"Login\"","children":[{"start":15,"value":"Login","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"And User should validate the error message \"Invalid username or password\"","stepMatchArguments":[{"group":{"start":39,"value":"\"Invalid username or password\"","children":[{"start":40,"value":"Invalid username or password","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end