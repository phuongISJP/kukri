# Click Flood Detection Rule Configuration - BDD Test Scenarios

## Overview
Behavior-Driven Development (BDD) test scenarios for the Click Flood Detection (CFD) rule configuration interface, designed for Playwright automation. These scenarios follow the Given-When-Then format and focus on critical user journeys that Fraud Prevention Specialists perform daily.

## Test Data Setup
- **Mock Data Source**: `/mocks/rules.json`
- **User Role**: Fraud Prevention Specialist
- **Test Environment**: CFD rule configuration interface with hierarchical mock data

---

## Feature: Core Hierarchy Navigation and Display

### Scenario: Initial Page Load and Hierarchy Display
**Priority**: Critical
**User Story**: As a Fraud Prevention Specialist, I want to access the rule configuration interface so that I can review existing rules in a hierarchical structure

**Given** I am authenticated as a Fraud Prevention Specialist
**And** mock data contains Global, Campaign, and Site-specific rules
**And** the CFD configuration page is available at `/admin/click-flood-detection/site-campaign-specific`

**When** I navigate to the CFD configuration page
```typescript
await page.goto('/admin/click-flood-detection/site-campaign-specific');
```

**Then** the page should load successfully
```typescript
await expect(page.locator('[data-testid="cfd-rules-table"]')).toBeVisible();
await expect(page.locator('[data-testid="loading-skeleton"]')).not.toBeVisible();
```

**And** the hierarchical structure should be displayed correctly
```typescript
// Check Global rules are displayed at top level
await expect(page.locator('[data-testid="rule-row-global"]')).toHaveCount(3);

// Verify expand/collapse chevrons are present
await expect(page.locator('[data-testid="expand-chevron"]')).toHaveCount(3);

// Verify nested rules are initially collapsed
await expect(page.locator('[data-testid="rule-row-campaign"]')).not.toBeVisible();
```

**And** the table should display proper headers and visual hierarchy
- Global rules display at top level with proper visual hierarchy
- Expand/collapse chevrons are visible and functional
- Campaign and Site-specific rules are initially collapsed
- Table headers include: Site ID, Publisher, Campaign, Thresholds, Status, Last Modified
- Visual indentation clearly indicates hierarchy levels

#### Test Data IDs
- `cfd-rules-table` - Main table container
- `rule-row-global-{id}` - Global rule rows
- `rule-row-campaign-{id}` - Campaign rule rows
- `rule-row-site-{id}` - Site-specific rule rows
- `expand-chevron-{id}` - Expand/collapse buttons
- `loading-skeleton` - Loading state indicators

---

### Scenario: Expand and Collapse Rule Hierarchy
**Priority**: Critical
**User Story**: As a Fraud Prevention Specialist, I want to expand rule hierarchies so that I can view nested Campaign and Site-specific rules

**Given** I am on the CFD configuration page
**And** Global rules are displayed with expand chevrons
**And** nested Campaign and Site-specific rules are initially collapsed

**When** I click the expand chevron for a Global rule
```typescript
const globalRule = page.locator('[data-testid="rule-row-global-1"]');
const expandButton = globalRule.locator('[data-testid="expand-chevron-1"]');
await expandButton.click();
```

**Then** the Campaign rules should become visible
```typescript
await expect(page.locator('[data-testid="rule-row-campaign-1"]')).toBeVisible();
await expect(page.locator('[data-testid="rule-row-campaign-2"]')).toBeVisible();
```

**And** the Campaign rules should have proper visual indentation
```typescript
await expect(page.locator('[data-testid="rule-row-campaign-1"]')).toHaveClass(/indent-level-1/);
```

**When** I click the expand chevron for a Campaign rule
```typescript
const campaignRule = page.locator('[data-testid="rule-row-campaign-1"]');
const campaignExpandButton = campaignRule.locator('[data-testid="expand-chevron-campaign-1"]');
await campaignExpandButton.click();
```

**Then** the Site-specific rules should become visible
```typescript
await expect(page.locator('[data-testid="rule-row-site-1"]')).toBeVisible();
await expect(page.locator('[data-testid="rule-row-site-1"]')).toHaveClass(/indent-level-2/);
```

**When** I click the collapse chevron for the Global rule
```typescript
await expandButton.click();
```

**Then** all nested rules should be hidden
```typescript
await expect(page.locator('[data-testid="rule-row-campaign-1"]')).not.toBeVisible();
await expect(page.locator('[data-testid="rule-row-site-1"]')).not.toBeVisible();
```

**And** the following behaviors should be observed:
- Clicking expand chevron reveals nested rules
- Visual indentation increases with hierarchy depth
- Collapse functionality hides all nested children
- Chevron icon changes to indicate expanded/collapsed state
- Smooth animation during expand/collapse operations

---

## Feature: Rule Status Management

### Scenario: Toggle Rule Status with Interactive Switches
**Priority**: Critical
**User Story**: As a Fraud Prevention Specialist, I want to enable/disable rules so that I can control fraud detection behavior

**Given** I am on the CFD configuration page
**And** there is a rule with enabled status
```typescript
const enabledRule = page.locator('[data-testid="rule-row-global-1"]');
const statusToggle = enabledRule.locator('[data-testid="status-toggle-1"]');
await expect(statusToggle).toHaveAttribute('aria-checked', 'true');
```

**When** I click the status toggle to disable the rule
```typescript
await statusToggle.click();
```

**Then** the rule status should change to disabled
```typescript
await expect(statusToggle).toHaveAttribute('aria-checked', 'false');
```

**And** the status change should be logged in the console
```typescript
const consoleMessages = await page.evaluate(() => window.testConsoleMessages);
expect(consoleMessages).toContain('Rule 1 status changed to: disabled');
```

**When** I click the status toggle again to enable the rule
```typescript
await statusToggle.click();
```

**Then** the rule status should change back to enabled
```typescript
await expect(statusToggle).toHaveAttribute('aria-checked', 'true');
```

**When** I expand the rule hierarchy to view child rules
```typescript
await page.locator('[data-testid="expand-chevron-1"]').click();
```

**Then** child rules should show inheritance indicators
```typescript
const childRule = page.locator('[data-testid="rule-row-campaign-1"]');
await expect(childRule.locator('[data-testid="inheritance-indicator"]')).toContainText('Inherited from Global');
```

**And** the following behaviors should be observed:
- Status toggle switches respond immediately to clicks
- Visual state reflects current enabled/disabled status
- Console logging confirms state changes
- Child rules show inheritance indicators when parent status changes
- Toggle switches are accessible via keyboard navigation

#### Test Data IDs
- `status-toggle-{id}` - Status toggle switches
- `inheritance-indicator-{id}` - Inheritance status indicators
- `status-badge-{id}` - Status display badges

---

## Feature: Bulk Operations and Selection

### Scenario: Bulk Selection and Status Management
**Priority**: High
**User Story**: As a Fraud Prevention Specialist, I want to select multiple rules for bulk operations so that I can efficiently manage rule statuses

**Given** I am on the CFD configuration page
**And** multiple rules are visible in the table

**When** I click the "Select All" checkbox
```typescript
const selectAllCheckbox = page.locator('[data-testid="select-all-checkbox"]');
await selectAllCheckbox.click();
```

**Then** all visible rules should be selected
```typescript
const ruleCheckboxes = page.locator('[data-testid^="rule-checkbox-"]');
const checkboxCount = await ruleCheckboxes.count();

for (let i = 0; i < checkboxCount; i++) {
  await expect(ruleCheckboxes.nth(i)).toBeChecked();
}
```

**And** the bulk actions panel should become available
```typescript
await expect(page.locator('[data-testid="bulk-actions-panel"]')).toBeVisible();
await expect(page.locator('[data-testid="bulk-enable-button"]')).toBeEnabled();
await expect(page.locator('[data-testid="bulk-disable-button"]')).toBeEnabled();
```

**When** I click the bulk disable button
```typescript
await page.locator('[data-testid="bulk-disable-button"]').click();
```

**Then** a confirmation modal should appear
```typescript
await expect(page.locator('[data-testid="bulk-confirm-modal"]')).toBeVisible();
```

**When** I confirm the bulk action
```typescript
await page.locator('[data-testid="confirm-bulk-action"]').click();
```

**Then** all selected rules should be disabled
```typescript
const selectedRules = page.locator('[data-testid^="rule-checkbox-"]:checked');
const selectedCount = await selectedRules.count();

for (let i = 0; i < selectedCount; i++) {
  const ruleId = await selectedRules.nth(i).getAttribute('data-rule-id');
  const statusToggle = page.locator(`[data-testid="status-toggle-${ruleId}"]`);
  await expect(statusToggle).toHaveAttribute('aria-checked', 'false');
}
```

**And** the following behaviors should be observed:
- Select All checkbox controls all visible rule selections
- Bulk actions panel appears when rules are selected
- Confirmation modal prevents accidental bulk operations
- Status changes apply to all selected rules
- Selection state persists during pagination

---

## Feature: Rule Inheritance and Validation

### Scenario: Display Rule Inheritance Chain
**Priority**: High
**User Story**: As a Fraud Prevention Specialist, I want to review rule inheritance so that I can understand effective thresholds and their sources

**Given** I am on the CFD configuration page
**And** there are Site-specific rules with inheritance from parent rules

**When** I expand the hierarchy to show Site-specific rules
```typescript
await page.locator('[data-testid="expand-chevron-1"]').click();
await page.locator('[data-testid="expand-chevron-campaign-1"]').click();

const siteRule = page.locator('[data-testid="rule-row-site-1"]');
await expect(siteRule).toBeVisible();
```

**Then** the inheritance chain should be displayed
```typescript
const inheritanceChain = siteRule.locator('[data-testid="inheritance-chain"]');
await expect(inheritanceChain).toContainText('Global → Campaign → Site-Specific');
```

**And** threshold source indicators should show inheritance information
```typescript
const thresholdCells = siteRule.locator('[data-testid^="threshold-"]');

// Check minute threshold shows inheritance source
const minuteThreshold = siteRule.locator('[data-testid="threshold-minute"]');
await expect(minuteThreshold.locator('[data-testid="source-indicator"]')).toContainText('Inherited from Campaign');

// Check hour threshold shows override
const hourThreshold = siteRule.locator('[data-testid="threshold-hour"]');
await expect(hourThreshold.locator('[data-testid="source-indicator"]')).toContainText('Site Override');
```

**And** inherited and overridden values should be visually distinct
```typescript
await expect(minuteThreshold).toHaveClass(/inherited-value/);
await expect(hourThreshold).toHaveClass(/overridden-value/);
```

**And** the following behaviors should be observed:
- Inheritance chain clearly shows rule hierarchy path
- Each threshold value indicates its source (Global/Campaign/Site)
- Inherited values are visually distinct from overridden values
- Tooltips provide additional inheritance details
- Missing parent configurations show warning indicators

#### Test Data IDs
- `inheritance-chain-{id}` - Inheritance path display
- `threshold-minute-{id}`, `threshold-hour-{id}`, `threshold-day-{id}` - Threshold cells
- `source-indicator-{id}` - Source of threshold value
- `warning-indicator-{id}` - Conflict/missing rule warnings

---

## Feature: Error Handling and Edge Cases

### Scenario: Handle Missing Parent Configuration Warnings
**Priority**: Medium
**User Story**: As a Fraud Prevention Specialist, I want to identify configuration gaps in rule hierarchy so that I can resolve orphaned rules and conflicts

**Given** I am on the CFD configuration page
**And** there are orphaned rules with missing parent configurations

**When** I load the page with orphaned rule scenario
```typescript
await page.goto('/admin/click-flood-detection/site-campaign-specific?scenario=orphaned-rules');
```

**Then** warning indicators should be displayed for orphaned rules
```typescript
const orphanedRule = page.locator('[data-testid="rule-row-site-orphaned"]');
await expect(orphanedRule.locator('[data-testid="warning-indicator"]')).toBeVisible();
```

**When** I hover over the warning indicator
```typescript
await orphanedRule.locator('[data-testid="warning-indicator"]').hover();
```

**Then** a tooltip should explain the specific problem
```typescript
await expect(page.locator('[data-testid="warning-tooltip"]')).toContainText('Missing parent Campaign rule');
```

**Given** there are rules with conflicting thresholds

**Then** conflict indicators should be visible
```typescript
const conflictRule = page.locator('[data-testid="rule-row-conflict"]');
await expect(conflictRule.locator('[data-testid="conflict-indicator"]')).toBeVisible();
```

**When** I hover over the conflict indicator
```typescript
await conflictRule.locator('[data-testid="conflict-indicator"]').hover();
```

**Then** a tooltip should explain the threshold conflict
```typescript
await expect(page.locator('[data-testid="conflict-tooltip"]')).toContainText('Hour threshold exceeds day threshold');
```

**And** the following behaviors should be observed:
- Warning icons clearly indicate configuration issues
- Tooltips explain specific problems
- Conflicting thresholds are highlighted
- Missing parent rules show inheritance gaps
- Warning indicators are accessible to screen readers

---

## Feature: Responsive Design and Accessibility

### Scenario: Mobile Device Functionality
**Priority**: Medium
**User Story**: As a Fraud Prevention Specialist using a mobile device, I want to access rule configuration so that I can manage rules on the go

**Given** I am using a mobile device with viewport size 375x667
```typescript
await page.setViewportSize({ width: 375, height: 667 });
```

**When** I navigate to the CFD configuration page

**Then** the table should be visible and functional on mobile
```typescript
const table = page.locator('[data-testid="cfd-rules-table"]');
await expect(table).toBeVisible();
await expect(table).toHaveCSS('overflow-x', 'auto');
```

**When** I tap on an expand button
```typescript
const expandButton = page.locator('[data-testid="expand-chevron-1"]');
await expandButton.tap();
```

**Then** the touch interaction should work correctly
```typescript
await expect(page.locator('[data-testid="rule-row-campaign-1"]')).toBeVisible();
```

**And** interactive elements should meet touch accessibility guidelines
```typescript
const statusToggle = page.locator('[data-testid="status-toggle-1"]');
const boundingBox = await statusToggle.boundingBox();

// Verify minimum touch target size (44px)
expect(boundingBox.height).toBeGreaterThanOrEqual(44);
expect(boundingBox.width).toBeGreaterThanOrEqual(44);
```

**And** the following behaviors should be observed:
- Table maintains functionality on mobile devices
- Touch interactions work for all interactive elements
- Horizontal scrolling available when needed
- Touch targets meet accessibility guidelines (44px minimum)
- Nested structure remains clear on small screens

### Scenario: Keyboard Navigation Accessibility
**Priority**: Medium
**User Story**: As a Fraud Prevention Specialist using keyboard navigation, I want to access all interface functions so that I can manage rules without using a mouse

**Given** I am on the CFD configuration page
**And** I am navigating using only keyboard inputs

**When** I press the Tab key to navigate to the first expand button
```typescript
await page.keyboard.press('Tab');
```

**Then** the expand button should receive focus
```typescript
await expect(page.locator('[data-testid="expand-chevron-1"]')).toBeFocused();
```

**When** I press Enter to activate the expand button
```typescript
await page.keyboard.press('Enter');
```

**Then** the nested rules should become visible
```typescript
await expect(page.locator('[data-testid="rule-row-campaign-1"]')).toBeVisible();
```

**When** I tab to a status toggle and press Space
```typescript
await page.keyboard.press('Tab');
await expect(page.locator('[data-testid="status-toggle-1"]')).toBeFocused();
await page.keyboard.press('Space');
```

**Then** the status toggle should change state
```typescript
await expect(page.locator('[data-testid="status-toggle-1"]')).toHaveAttribute('aria-checked', 'false');
```

**And** focus indicators should be clearly visible
```typescript
const focusedElement = page.locator(':focus');
await expect(focusedElement).toHaveCSS('outline-width', /[^0]/); // Non-zero outline
```

**And** the following behaviors should be observed:
- All interactive elements are keyboard accessible
- Focus indicators are clearly visible
- Tab order follows logical sequence
- Enter/Space keys activate appropriate actions
- Screen reader announcements are accurate

---

## Test Data Requirements

### Mock Data Structure (`/mocks/rules.json`)
```json
{
  "globalRules": [
    {
      "id": "global-1",
      "type": "global",
      "thresholds": { "minute": 100, "hour": 1000, "day": 10000 },
      "status": true,
      "lastModified": "2025-10-01T10:00:00Z",
      "children": ["campaign-1", "campaign-2"]
    }
  ],
  "campaignRules": [
    {
      "id": "campaign-1",
      "type": "campaign",
      "parentId": "global-1",
      "campaignId": "CAMP001",
      "thresholds": { "minute": 80, "hour": null, "day": null },
      "status": true,
      "children": ["site-1", "site-2"]
    }
  ],
  "siteRules": [
    {
      "id": "site-1",
      "type": "site",
      "parentId": "campaign-1",
      "siteId": "SITE001",
      "publisherName": "Publisher A",
      "thresholds": { "minute": null, "hour": 500, "day": null },
      "status": true
    }
  ],
  "orphanedRules": [
    {
      "id": "site-orphaned",
      "type": "site",
      "parentId": "missing-campaign",
      "siteId": "SITE999",
      "publisherName": "Orphaned Publisher",
      "thresholds": { "minute": 50, "hour": 400, "day": 5000 },
      "status": false,
      "warnings": ["missing_parent"]
    }
  ]
}
```

### Performance Benchmarks
- **Initial page load**: < 2 seconds
- **Expand/collapse operations**: < 200ms
- **Status toggle response**: < 100ms
- **Bulk operations**: < 1 second for 50+ rules
- **Search/filter response**: < 500ms
