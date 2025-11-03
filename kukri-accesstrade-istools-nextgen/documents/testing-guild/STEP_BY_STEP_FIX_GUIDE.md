# Step-by-Step Guide: Fixing Flaky Tests

## Scenario 1: Fixing "Bulk Actions Panel Not Visible" Test

### Current Problem
```typescript
test.skip('SHOULD display bulk actions panel WHEN configurations are selected', async ({
  authenticatedPage
}) => {
  // KNOWN ISSUE: Bulk actions panel doesn't appear in E2E tests
  const underTest = new CFDPage(authenticatedPage);
  
  await underTest.selectRule(0);
  await authenticatedPage.waitForTimeout(1200); // ⚠️ Arbitrary wait
  
  const nowVisible = await underTest.isBulkActionsPanelVisible();
  expect(nowVisible).toBe(true); // ⚠️ Flaky - sometimes fails
});
```

### Step-by-Step Fix

#### Step 1: Add Stable Test ID to Component
**File:** `src/components/click-flood-detection/BulkActionsPanel.tsx`

```tsx
export function BulkActionsPanel({ selectedCount, onEnable, onDisable }: Props) {
  return (
    <div 
      data-testid="bulk-actions-panel"  // ✅ Add this
      className="fixed bottom-0 left-0 right-0 bg-blue-600 text-white p-4"
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <span data-testid="bulk-actions-count">  {/* ✅ Add this */}
          {selectedCount} selected
        </span>
        <div className="space-x-2">
          <button
            data-testid="bulk-enable-button"  // ✅ Add this
            onClick={onEnable}
          >
            Enable
          </button>
          <button
            data-testid="bulk-disable-button"  // ✅ Add this
            onClick={onDisable}
          >
            Disable
          </button>
        </div>
      </div>
    </div>
  );
}
```

#### Step 2: Update Page Object
**File:** `e2e/pages/cfd.page.ts`

```typescript
export class CFDPage {
  readonly bulkActionsPanel: Locator;
  readonly bulkEnableButton: Locator;
  readonly bulkDisableButton: Locator;
  readonly bulkActionsCount: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // ✅ Use stable test IDs
    this.bulkActionsPanel = page.locator('[data-testid="bulk-actions-panel"]');
    this.bulkEnableButton = page.locator('[data-testid="bulk-enable-button"]');
    this.bulkDisableButton = page.locator('[data-testid="bulk-disable-button"]');
    this.bulkActionsCount = page.locator('[data-testid="bulk-actions-count"]');
  }

  async isBulkActionsPanelVisible(): Promise<boolean> {
    return await this.bulkActionsPanel.isVisible();
  }

  async getSelectedCount(): Promise<number> {
    const text = await this.bulkActionsCount.textContent();
    const match = text?.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }
}
```

#### Step 3: Fix Test with Auto-Retry
**File:** `e2e/tests/click-flood-detection/cfd-status-management.spec.ts`

```typescript
// ✅ Remove test.skip
test('SHOULD display bulk actions panel WHEN configurations are selected', async ({
  authenticatedPage
}) => {
  const underTest = new CFDPage(authenticatedPage);

  const ruleCount = await underTest.getRuleCount();
  test.skip(ruleCount === 0, 'No rules available');

  const selectableIndex = await underTest.findFirstSelectableRule();
  test.skip(selectableIndex === -1, 'No selectable configurations available');

  // Verify panel is initially hidden
  await expect(underTest.bulkActionsPanel).toBeHidden({ timeout: 2000 });

  // Select a rule
  await underTest.selectRule(selectableIndex);

  // ✅ Use Playwright's built-in auto-retry (replaces waitForTimeout)
  await expect(underTest.bulkActionsPanel).toBeVisible({ timeout: 10000 });
  
  // ✅ Verify buttons are also visible
  await expect(underTest.bulkEnableButton).toBeVisible();
  await expect(underTest.bulkDisableButton).toBeVisible();
  
  // ✅ Verify selection count
  await expect(underTest.bulkActionsCount).toContainText('1');
});
```

#### Step 4: Verify Fix
```bash
# Run test 5 times to verify stability
for i in {1..5}; do
  echo "Run $i"
  npm run test:e2e -- tests/click-flood-detection/cfd-status-management.spec.ts \
    --grep "SHOULD display bulk actions panel"
done

# Should see: 5/5 passed ✅
```

---

## Scenario 2: Fixing Modal Form Step Navigation

### Current Problem
```typescript
test('SHOULD navigate to next step', async ({ authenticatedPage }) => {
  const formModal = new CFDFormModalPage(authenticatedPage);
  
  await formModal.clickNext();
  await authenticatedPage.waitForTimeout(500); // ⚠️ Arbitrary wait
  
  const currentStep = await formModal.getCurrentStep();
  expect(currentStep).toBe(1); // ⚠️ Sometimes fails
});
```

### Step-by-Step Fix

#### Step 1: Add Loading State Indicators
**File:** `src/components/click-flood-detection/CFDConfigurationFormModal.tsx`

```tsx
export function CFDConfigurationFormModal({ ... }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false); // ✅ Add loading state

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (!isValid) return;

    setIsNavigating(true); // ✅ Set loading
    await new Promise(resolve => setTimeout(resolve, 0)); // Let React update
    setCurrentStep(prev => prev + 1);
    setIsNavigating(false); // ✅ Clear loading
  };

  return (
    <div data-testid="cfd-form-modal">
      {/* Step content */}
      
      <button
        data-testid="cfd-form-next-button"
        onClick={handleNext}
        disabled={isNavigating} // ✅ Disable during navigation
      >
        {isNavigating ? 'Loading...' : 'Next'}
      </button>
    </div>
  );
}
```

#### Step 2: Update Page Object Method
**File:** `e2e/pages/cfd-form-modal.page.ts`

```typescript
async clickNext() {
  const currentStep = await this.getCurrentStep();
  
  await this.nextButton.waitFor({ state: 'visible', timeout: 5000 });
  
  // ✅ Wait for button to be enabled
  await expect(this.nextButton).toBeEnabled({ timeout: 5000 });
  
  await this.nextButton.click();

  // ✅ Wait for step transition with auto-retry
  await expect(async () => {
    const newStep = await this.getCurrentStep();
    expect(newStep).toBe(currentStep + 1);
  }).toPass({ 
    timeout: 10000,
    intervals: [100, 250, 500, 1000]
  });
}
```

#### Step 3: Add Error Context
```typescript
async clickNext() {
  const currentStep = await this.getCurrentStep();
  
  await this.nextButton.waitFor({ state: 'visible', timeout: 5000 });
  await expect(this.nextButton).toBeEnabled({ timeout: 5000 });
  
  await this.nextButton.click();

  // ✅ Better error messages
  try {
    await expect(async () => {
      const newStep = await this.getCurrentStep();
      expect(newStep).toBe(currentStep + 1);
    }).toPass({ timeout: 10000 });
  } catch (error) {
    // Gather diagnostic info
    const hasErrors = await this.hasValidationError();
    const errors = await this.getAllValidationErrors();
    const actualStep = await this.getCurrentStep();
    
    throw new Error(
      `Step navigation failed: Expected step ${currentStep + 1}, got ${actualStep}. ` +
      `Validation errors: ${hasErrors ? errors.join(', ') : 'none'}`
    );
  }
}
```

---

## Scenario 3: Fixing Status Toggle Flakiness

### Current Problem
```typescript
test('SHOULD toggle status', async ({ authenticatedPage }) => {
  const underTest = new CFDPage(authenticatedPage);
  const initialStatus = await underTest.getRuleStatus(0);
  
  await underTest.toggleRuleStatus(0);
  await authenticatedPage.waitForTimeout(500); // ⚠️
  
  await authenticatedPage.reload(); // ⚠️ Slow and flaky
  await underTest.waitForLoad();
  
  const newStatus = await underTest.getRuleStatus(0);
  expect(newStatus).toBe(!initialStatus);
});
```

### Step-by-Step Fix

#### Step 1: Add API Request Waiting
```typescript
test('SHOULD toggle status', async ({ authenticatedPage }) => {
  const underTest = new CFDPage(authenticatedPage);
  const initialStatus = await underTest.getRuleStatus(0);
  
  // ✅ Start waiting for API BEFORE clicking
  const responsePromise = authenticatedPage.waitForResponse(
    resp => resp.url().includes('/rules/') && 
            resp.url().includes('/status') && 
            resp.status() === 200,
    { timeout: 10000 }
  );
  
  await underTest.toggleRuleStatus(0);
  
  // ✅ Wait for API to complete
  await responsePromise;
  
  // ✅ Wait for optimistic UI update (no reload!)
  await expect(async () => {
    const newStatus = await underTest.getRuleStatus(0);
    expect(newStatus).toBe(!initialStatus);
  }).toPass({ timeout: 5000 });
});
```

#### Step 2: Improve Status Badge Component
**File:** `src/components/click-flood-detection/StatusToggle.tsx`

```tsx
export function StatusToggle({ ruleId, status, onToggle }: Props) {
  const [isLoading, setIsLoading] = useState(false); // ✅ Add loading state
  
  const handleToggle = async () => {
    setIsLoading(true);
    try {
      await onToggle(ruleId, !status);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div data-testid={`status-toggle-${ruleId}`}> {/* ✅ Add test ID */}
      {isLoading ? (
        <span data-testid={`status-loading-${ruleId}`}>Loading...</span>
      ) : (
        <span 
          data-testid={`status-badge-${ruleId}`}
          className={status ? 'text-green-600' : 'text-gray-400'}
        >
          {status ? 'Enabled' : 'Disabled'}
        </span>
      )}
      <button 
        data-testid={`status-button-${ruleId}`}
        onClick={handleToggle}
        disabled={isLoading} // ✅ Disable during loading
      >
        Toggle
      </button>
    </div>
  );
}
```

#### Step 3: Update Page Object
```typescript
async getRuleStatus(index: number): Promise<boolean> {
  const row = this.getRuleRow(index);
  const ruleData = await this.getRuleData(index);
  const ruleId = ruleData.id;
  
  // ✅ Use test ID with rule ID
  const statusBadge = row.locator(`[data-testid="status-badge-${ruleId}"]`);
  const text = await statusBadge.textContent();
  
  return text?.toLowerCase().includes('enabled') || false;
}

async toggleRuleStatus(index: number) {
  const row = this.getRuleRow(index);
  const ruleData = await this.getRuleData(index);
  const ruleId = ruleData.id;
  
  const toggleButton = row.locator(`[data-testid="status-button-${ruleId}"]`);
  
  // ✅ Wait for button to be enabled (not loading)
  await expect(toggleButton).toBeEnabled({ timeout: 5000 });
  
  await toggleButton.click();
  
  // ✅ Wait for loading to start
  const loadingIndicator = row.locator(`[data-testid="status-loading-${ruleId}"]`);
  const hasLoading = await loadingIndicator.isVisible({ timeout: 1000 }).catch(() => false);
  
  if (hasLoading) {
    // ✅ Wait for loading to finish
    await expect(loadingIndicator).toBeHidden({ timeout: 10000 });
  }
}
```

---

## Scenario 4: Fixing Campaign Selection Issues

### Current Problem
```typescript
async selectFirstCampaignOption() {
  // 100+ lines of complex fallback logic with React fiber manipulation ⚠️
  for (const selector of campaignOptionSelectors) {
    try {
      const option = this.page.locator(selector).first();
      await option.click();
      return true;
    } catch (error) {
      // Try next approach...
    }
  }
  
  // Fallback: Direct React state manipulation ⚠️
  await this.page.evaluate(() => {
    // Complex fiber tree traversal...
  });
}
```

### Step-by-Step Fix

#### Step 1: Simplify with Keyboard Navigation
```typescript
async selectCampaignById(campaignId: string) {
  const input = this.campaignSelect.locator('input');
  
  // ✅ Type search query
  await input.waitFor({ state: 'visible', timeout: 5000 });
  await input.clear();
  await input.fill(campaignId);
  
  // ✅ Wait for API response
  await this.page.waitForResponse(
    resp => resp.url().includes('/campaigns/names-ids'),
    { timeout: 5000 }
  );
  
  // ✅ Wait for options to appear
  await this.page.waitForTimeout(500); // Small wait for DOM update
  
  // ✅ Use keyboard navigation (most reliable for react-select)
  await input.press('ArrowDown');
  await input.press('Enter');
  
  // ✅ Verify selection with auto-retry
  await expect(async () => {
    const value = await input.inputValue();
    expect(value).toBeTruthy();
  }).toPass({ timeout: 3000 });
}
```

#### Step 2: Update Test to Use New Method
```typescript
test('SHOULD create campaign rule', async ({ authenticatedPage }) => {
  const underTest = new CFDPage(authenticatedPage);
  const formModal = new CFDFormModalPage(authenticatedPage);

  await underTest.clickAddRule();
  await formModal.waitForOpen();

  // ✅ Simplified API
  await formModal.selectConfigLevel('CAMPAIGN');
  await formModal.selectCampaignById('12345'); // Clear and simple!
  
  await formModal.clickNext();
  // ... rest of test
});
```

---

## Scenario 5: Fixing Unit Test Act Warnings

### Current Problem
```typescript
test('updates on click', () => {
  render(<Component />);
  
  fireEvent.click(screen.getByRole('button')); // ⚠️ Act warning
  
  expect(screen.getByText('Updated')).toBeInTheDocument(); // ⚠️ Might fail
});
```

### Step-by-Step Fix

#### Step 1: Use waitFor for Async Updates
```typescript
test('updates on click', async () => {
  render(<Component />);
  
  fireEvent.click(screen.getByRole('button'));
  
  // ✅ Wait for async state update
  await waitFor(() => {
    expect(screen.getByText('Updated')).toBeInTheDocument();
  });
});
```

#### Step 2: Or Use findBy Queries
```typescript
test('updates on click', async () => {
  render(<Component />);
  
  fireEvent.click(screen.getByRole('button'));
  
  // ✅ findBy automatically waits
  const updatedText = await screen.findByText('Updated');
  expect(updatedText).toBeInTheDocument();
});
```

#### Step 3: Use userEvent for More Realistic Interactions
```typescript
test('updates on click', async () => {
  const user = userEvent.setup();
  render(<Component />);
  
  // ✅ userEvent handles act() automatically
  await user.click(screen.getByRole('button'));
  
  expect(await screen.findByText('Updated')).toBeInTheDocument();
});
```

---

## General Debugging Tips

### Tip 1: Add Diagnostic Logging
```typescript
test('my test', async ({ page }) => {
  // ✅ Enable verbose logging
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err));
  
  // Your test code...
  
  // ✅ Take screenshot on failure
  if (test.info().status !== 'passed') {
    await page.screenshot({ 
      path: `test-results/failure-${Date.now()}.png`,
      fullPage: true 
    });
  }
});
```

### Tip 2: Use Test Timeout Extension
```typescript
test('slow operation', async ({ page }) => {
  // ✅ Mark as slow (3x timeout)
  test.slow();
  
  // Or set custom timeout
  test.setTimeout(60000); // 60 seconds
  
  // Your test code...
});
```

### Tip 3: Debug Mode
```bash
# Run single test in debug mode with browser visible
npm run test:e2e -- tests/my-test.spec.ts --debug --headed

# Or with specific browser
npm run test:e2e -- tests/my-test.spec.ts --headed --browser=chromium

# With slowmo to see actions
npm run test:e2e -- tests/my-test.spec.ts --headed --slowmo=1000
```

### Tip 4: Check Element State
```typescript
// ✅ Comprehensive element state check
const element = page.locator('[data-testid="my-element"]');

console.log('Visible:', await element.isVisible());
console.log('Enabled:', await element.isEnabled());
console.log('Editable:', await element.isEditable());
console.log('Count:', await element.count());
console.log('Text:', await element.textContent());
console.log('Value:', await element.inputValue());
```

---

## Verification Checklist

After applying any fix, verify:

- [ ] Test passes 5 times in a row locally
- [ ] No arbitrary `waitForTimeout()` calls
- [ ] All assertions use auto-retry (`expect().toPass()` or Playwright built-ins)
- [ ] Clear error messages if test fails
- [ ] Test completes in <30 seconds
- [ ] No React act warnings
- [ ] Added test IDs where needed
- [ ] Documented any remaining workarounds

---

**Next Steps:** Apply these patterns to your flaky tests one by one. Start with the highest-impact fixes first (arbitrary timeouts and page reloads).
