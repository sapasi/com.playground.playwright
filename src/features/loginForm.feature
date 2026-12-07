@LoginForm
Feature: To Perform Login Page validation

  Background: Launch Login Form Journey
    Given I launch playwright playground home screen
    And User scroll to see the "Login Form" section
    When User click on "Login Form" link

  Scenario: To Perform Login with valid username and password
    Then User should see below headers:
      | header_info |
      | Login Form  |
      | Login       |
    And User should see below labels:
      | label_info |
      | Username   |
      | Password   |
    And User should see below placeholder:
      | placeholder_info |
      | Enter username   |
      | Enter password   |
    And User enter valid credential in login Form
    Then User click on "Login" button
    And User should validate the success message "Login successful"

  Scenario: To Show password feature and validate the password
    When User enter valid credential in login Form
    And User click on "Show password" button
    Then User should validate password text

  Scenario: To validate error message when credential are invalid
    When User enter invalid credential in login Form
    Then User click on "Login" button
    And User should validate the error message "Invalid username or password"
