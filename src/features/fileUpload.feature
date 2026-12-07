@FileUpload
Feature: To validate fill upload

  Background:
    Given I launch playwright playground home screen
    And User scroll to see the "File Upload" section
    When User click on "File Upload" link

  Scenario: To upload file in Choose file section
    Then User should see below headers:
      | header_info   |
      | File Upload   |
      | Upload a File |
      | Profile photo |
      | Attachments   |
    And User should validate description as "A plain file input, an image with rules, and attachments added by a button or by dropping them, then sent to the server."
    And User set a input file in Choose file section

  Scenario: To upload file in Profile photo via Filechooser
    Then User set a input file in Profile Photo section

  Scenario: To upload multiple file in attachement via Eventhandler and DispatchEvent
    Then User set a input file in attachement section
