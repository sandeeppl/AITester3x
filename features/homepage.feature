Feature: Homepage search
  As a user
  I want to use the homepage search
  So that I can verify the page object model and BDD framework

  Scenario: Open the homepage and verify the title
    Given I open the homepage
    Then the page title contains "Example Domain"
