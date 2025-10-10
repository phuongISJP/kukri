Feature: Create New Click Flood Detection Rule Configuration Form
  As a Fraud Prevention Specialist
  I need an intuitive form interface to create new click flood detection rules
  So that I can quickly establish fraud prevention configurations with proper validation

  Background:
    Given I am logged in as a Fraud Prevention Specialist
    And the form options mock data is available
    And I navigate to the create new rule page

  # Form Structure and Layout
  Scenario: Display form matching design specifications
    When I view the create rule form
    Then the form layout should match the approved design specifications
    And all form fields should be properly labeled
    And the form should follow the design system guidelines

  Scenario: Multi-step form wizard with progress indicators
    When I start creating a new rule
    Then I should see a multi-step form wizard
    And progress indicators should clearly show the current step
    And I should be able to navigate between completed steps

  Scenario: Rule type selection displays conditional fields
    When I select "Global" rule type
    Then publisher and site selection fields should be hidden
    When I select "Campaign" rule type
    Then campaign selection field should be visible
    And site selection field should be hidden
    When I select "Site-Specific" rule type
    Then publisher and site selection fields should be visible

  Scenario Outline: Responsive form layout across devices
    Given I am viewing the form on a <device>
    When the page loads
    Then the form should be fully responsive
    And all elements should be accessible and usable

    Examples:
      | device  |
      | desktop |
      | tablet  |
      | mobile  |

  # Form Validation and User Feedback
  Scenario: Real-time validation feedback for required fields
    Given I am on the create rule form
    When I focus on the "Rule Name" field
    And I enter an invalid value
    And I move to the next field
    Then I should see an error message immediately
    And the field should be highlighted with error styling

  Scenario: Threshold progression validation
    Given I am setting threshold values
    When I enter minute threshold as "100"
    And I enter hour threshold as "50"
    Then I should see an error message "Hour threshold must be greater than or equal to minute threshold"
    When I update hour threshold to "200"
    And I enter day threshold as "150"
    Then I should see an error message "Day threshold must be greater than or equal to hour threshold"

  Scenario: Display inheritance conflict warnings
    Given existing rules are loaded from mock data
    When I create a rule that conflicts with an existing rule
    Then I should see a warning message about the inheritance conflict
    And the conflicting rule details should be displayed
    And I should have options to continue or modify my configuration

  Scenario: Form state persistence to prevent data loss
    Given I have partially filled the form
    When I navigate away from the page
    And I return to the create rule page
    Then all my previously entered data should be restored from localStorage
    And I should see a notification that draft was restored

  # Dynamic Form Behavior
  Scenario: Conditional field rendering based on Global rule type
    When I select "Global" rule type
    Then campaign selection field should not be visible
    And publisher selection field should not be visible
    And site selection field should not be visible
    And only global threshold fields should be visible

  Scenario: Conditional field rendering based on Site-Specific rule type
    When I select "Site-Specific" rule type
    Then campaign selection field should be visible
    And publisher selection field should be visible
    And site selection field should be visible
    And all threshold fields should be visible

  Scenario: Inheritance preview display
    Given I am creating a new rule
    When I complete the rule configuration
    Then I should see an inheritance preview section
    And the preview should show how the new rule interacts with existing rules
    And conflicting rules should be highlighted

  Scenario: Form reset functionality
    Given I have filled in multiple form fields
    When I click the "Reset" button
    Then I should see a confirmation dialog
    When I confirm the reset action
    Then all fields should be cleared
    And the form should return to its initial state

  Scenario: Mock function logging for debugging
    Given developer tools console is open
    When I interact with any form element
    Then appropriate mock functions should be triggered
    And console.log output should show the interaction details

  # User Experience Features
  Scenario Outline: UI states display correctly
    When the form is in <state> state
    Then I should see the appropriate <visual_feedback>

    Examples:
      | state    | visual_feedback          |
      | loading  | skeleton loaders         |
      | success  | success confirmation     |
      | error    | error message display    |

  Scenario: Navigation between form steps with validation
    Given I am on step 1 of the form
    When I click "Next" without filling required fields
    Then I should see validation errors
    And I should not proceed to step 2
    When I fill all required fields correctly
    And I click "Next"
    Then I should proceed to step 2
    And step 1 should be marked as complete

  Scenario: Draft auto-save functionality
    Given I start filling the form
    When I enter data in any field
    Then the form should auto-save to localStorage after a delay
    And I should see a "Draft saved" indicator
    When I close and reopen the form
    Then my draft data should be automatically loaded

  Scenario: Cancel and discard changes confirmation
    Given I have unsaved changes in the form
    When I click the "Cancel" button
    Then I should see a confirmation dialog asking "Discard changes?"
    When I confirm discarding changes
    Then the form should close
    And localStorage draft should be cleared

  Scenario: Discard changes - Continue editing
    Given I have unsaved changes in the form
    When I click the "Cancel" button
    And I click "Continue editing" in the confirmation dialog
    Then the dialog should close
    And I should remain on the form with my data intact

  # Accessibility
  Scenario: Keyboard navigation support
    Given I am using only keyboard for navigation
    When I press Tab key
    Then focus should move to the next form element in logical order
    And all interactive elements should be reachable
    And I should be able to submit the form using Enter key

  Scenario: Screen reader accessibility
    Given I am using a screen reader
    When I navigate through the form
    Then all form labels should be properly announced
    And error messages should be associated with their fields
    And validation feedback should be announced immediately
    And the form should be WCAG 2.1 AA compliant

  # Mock Data Validation
  Scenario: Load campaign options from mock data
    When the form loads
    Then campaign dropdown should be populated with campaigns from form-options.json
    And each campaign should display ID and name

  Scenario: Load publisher and site options from mock data
    When I select a publisher
    Then site dropdown should be populated with associated sites from mock data
    And site options should be filtered by the selected publisher

  Scenario: Simulate validation scenarios from mock data
    When I submit a configuration that creates a conflict
    Then the mock data conflict scenario should be triggered
    And appropriate conflict warnings should be displayed
    When I submit a duplicate rule
    Then the mock data duplicate scenario should be triggered
    And I should see a duplicate rule error message

  Scenario: Simulate form submission success
    Given I have filled all required fields correctly
    When I submit the form
    Then the mock success response scenario should be triggered
    And I should see a success confirmation message
    And the form should be cleared or navigate to rules list

  Scenario: Simulate form submission error
    Given form submission is configured to fail in mock data
    When I submit the form
    Then the mock error response scenario should be triggered
    And I should see an appropriate error message
    And my form data should be preserved for retry
