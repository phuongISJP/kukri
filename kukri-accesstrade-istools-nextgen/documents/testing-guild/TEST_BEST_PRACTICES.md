# Test Best Practices - Fixing Flaky Tests

## Executive Summary

Flaky tests trong dự án, đặc biệt là CFD feature, xuất phát từ các vấn đề chính:
- ❌ Arbitrary waits (`waitForTimeout`)
- ❌ Weak selectors with complex fallbacks
- ❌ Race conditions giữa UI updates và assertions
- ❌ Over-reliance on page reloads
- ❌ Direct React state manipulation (fragile)
- ❌ Missing retry logic và proper error handling

Document này cung cấp giải pháp best practices để cải thiện stability.

---

## Table of Contents

1. [E2E Test Best Practices (Playwright)](#e2e-test-best-practices-playwright)
2. [Unit Test Best Practices (Jest + RTL)](#unit-test-best-practices-jest--rtl)
3. [Common Anti-patterns to Avoid](#common-anti-patterns-to-avoid)
4. [Quick Fixes for Common Issues](#quick-fixes-for-common-issues)

---

## E2E Test Best Practices (Playwright)

### 1. ✅ Use Proper Waits Instead of Arbitrary Timeouts

#### ❌ BAD - Arbitrary Timeout
```typescript
await underTest.clickAddRule();
await authenticatedPage.waitForTimeout(500);  // Flaky!
await expect(formModal.modal).toBeVisible();
```

#### ✅ GOOD - Wait for Condition
```typescript
await underTest.clickAddRule();
// Wait for the modal to actually appear
await expect(formModal.modal).toBeVisible({ timeout: 10000 });
// Wait for modal content to be fully loaded
await formModal.waitForOpen();
```

#### ✅ BETTER - Combined with State Check
```typescript
await underTest.clickAddRule();
// Wait for modal with multiple conditions
await Promise.all([
  expect(formModal.modal).toBeVisible({ timeout: 10000 }),
  expect(formModal.modalTitle).toContainText('Configuration'),
  formModal.stepIndicators.first().waitFor({ state: 'visible' })
]);
```

### 2. ✅ Stable Selectors with Test IDs

#### ❌ BAD - Multiple Selector Fallbacks
```typescript
const checkboxSelectors = [
  `[data-testid="cfd-threshold-${type}-enable"]`,
  `#threshold_${type}_enable`,
  `input[name="threshold_${type}_enable"]`,
  `label:has-text("${type}") input[type="checkbox"]`
];

for (const selector of checkboxSelectors) {
  const testCheckbox = this.modal.locator(selector);
  if (await testCheckbox.isVisible({ timeout: 2000 }).catch(() => false)) {
    foundCheckbox = testCheckbox;
    break;
  }
}
```

#### ✅ GOOD - Single Stable Test ID
```typescript
// In component
<input 
  type="checkbox" 
  data-testid={`cfd-threshold-${type}-enable`}
  {...props}
/>

// In test
const checkbox = this.modal.locator(`[data-testid="cfd-threshold-${type}-enable"]`);
await checkbox.waitFor({ state: 'visible', timeout: 10000 });
await checkbox.check();
```

### 3. ✅ Avoid Page Reloads - Wait for Optimistic Updates

#### ❌ BAD - Reload to Get Updated Data
```typescript
await underTest.toggleRuleStatus(targetIndex);
await authenticatedPage.waitForTimeout(500);

// Reload page to fetch updated data from mock
await authenticatedPage.reload();
await underTest.waitForLoad();

const updatedData = await underTest.getRuleData(targetIndex);
expect(updatedData.status).toBe(!initialStatus);
```

#### ✅ GOOD - Wait for Optimistic UI Update
```typescript
const initialStatus = await underTest.getRuleStatus(targetIndex);

await underTest.toggleRuleStatus(targetIndex);

// Wait for status badge to update in UI (optimistic update)
await expect(async () => {
  const currentStatus = await underTest.getRuleStatus(targetIndex);
  expect(currentStatus).toBe(!initialStatus);
}).toPass({ timeout: 5000 });

// Optional: Verify network request completed successfully
await authenticatedPage.waitForResponse(
  resp => resp.url().includes('/rules/') && resp.status() === 200,
  { timeout: 10000 }
);
```

### 4. ✅ Avoid Direct React State Manipulation

#### ❌ BAD - React Fiber Manipulation (Fragile)
```typescript
const success = await this.page.evaluate((targetStep) => {
  const modal = document.querySelector('[data-testid="cfd-form-modal"]');
  const reactFiberKey = Object.keys(modal).find(key =>
    key.startsWith('__reactInternalInstance') || key.startsWith('__reactFiber')
  );
  let fiber = (modal as any)[reactFiberKey];
  // ... complex fiber tree traversal
  fiber.stateNode.setState({ currentStep: targetStep });
}, stepNumber);
```

#### ✅ GOOD - User-Centric Interactions
```typescript
// Navigate by clicking the actual UI elements users would interact with
async navigateToStep(targetStep: number) {
  const currentStep = await this.getCurrentStep();
  
  if (targetStep > currentStep) {
    // Go forward by clicking Next button
    for (let i = currentStep; i < targetStep; i++) {
      await this.nextButton.waitFor({ state: 'visible' });
      await this.nextButton.click();
      await expect(async () => {
        expect(await this.getCurrentStep()).toBe(i + 1);
      }).toPass({ timeout: 5000 });
    }
  } else if (targetStep < currentStep) {
    // Go backward by clicking step indicators (if enabled)
    const stepButton = this.stepIndicators.nth(targetStep);
    await stepButton.click();
    await expect(async () => {
      expect(await this.getCurrentStep()).toBe(targetStep);
    }).toPass({ timeout: 5000 });
  }
}
```

### 5. ✅ Use Auto-Retry Assertions

#### ❌ BAD - Single Check
```typescript
await underTest.selectRule(selectableIndex);
await authenticatedPage.waitForTimeout(1200);
const isPanelVisible = await underTest.isBulkActionsPanelVisible();
expect(isPanelVisible).toBe(true);
```

#### ✅ GOOD - Auto-Retry with expect()
```typescript
await underTest.selectRule(selectableIndex);

// Playwright will automatically retry until panel is visible or timeout
await expect(underTest.bulkActionsPanel).toBeVisible({ timeout: 10000 });
```

#### ✅ BETTER - Custom Retry Logic for Complex Conditions
```typescript
await underTest.selectRule(selectableIndex);

// Auto-retry for complex conditions
await expect(async () => {
  const isPanelVisible = await underTest.isBulkActionsPanelVisible();
  const selectedCount = await underTest.getSelectedCount();
  expect(isPanelVisible).toBe(true);
  expect(selectedCount).toBeGreaterThan(0);
}).toPass({ 
  timeout: 10000,
  intervals: [100, 250, 500, 1000] // Retry with increasing intervals
});
```

### 6. ✅ Proper API Mocking with Stateful Behavior

#### ❌ BAD - Static Mocks
```typescript
await page.route('**/api/click-flood-detection/rules', (route) => {
  route.fulfill({ json: { data: mockData } });
});
```

#### ✅ GOOD - Stateful Mocks with Real Updates
```typescript
// Mock state that persists across requests
let mockRules = [...initialMockRules];

await page.route('**/api/click-flood-detection/rules', async (route) => {
  const request = route.request();
  
  if (request.method() === 'GET') {
    route.fulfill({ json: { data: mockRules } });
  } else if (request.method() === 'PATCH') {
    const body = await request.postDataJSON();
    // Update mock state
    mockRules = mockRules.map(rule =>
      rule.id === body.id ? { ...rule, ...body } : rule
    );
    route.fulfill({ json: { data: mockRules.find(r => r.id === body.id) } });
  }
});
```

### 7. ✅ Handle Loading States Properly

#### ❌ BAD - Ignore Loading State
```typescript
await submitButton.click();
await page.waitForTimeout(2000);
expect(await modal.isVisible()).toBe(false);
```

#### ✅ GOOD - Wait for Loading to Complete
```typescript
await submitButton.click();

// Wait for loading indicator to appear
const loadingIndicator = page.locator('[data-testid="loading-spinner"]');
await expect(loadingIndicator).toBeVisible({ timeout: 2000 });

// Wait for loading to finish
await expect(loadingIndicator).toBeHidden({ timeout: 10000 });

// Now verify the modal is closed
await expect(modal).toBeHidden({ timeout: 5000 });
```

### 8. ✅ Use Page Object Model Best Practices

#### ❌ BAD - Complex Logic in Tests
```typescript
test('should create rule', async ({ page }) => {
  await page.locator('[data-testid="add-button"]').click();
  const modal = page.locator('[role="dialog"]');
  await modal.locator('input[value="CAMPAIGN"]').click();
  // ... 50+ lines of form filling logic
});
```

#### ✅ GOOD - Encapsulated Page Objects
```typescript
// In page object
class CFDFormModalPage {
  async fillAndSubmitForm(data: FormData) {
    await this.selectConfigLevel(data.configLevel);
    await this.fillThresholds(data.thresholds);
    await this.fillNotifications(data.notifications);
    await this.submit();
  }
}

// In test
test('should create rule', async ({ page }) => {
  const cfdPage = new CFDPage(page);
  const formModal = new CFDFormModalPage(page);
  
  await cfdPage.clickAddRule();
  await formModal.fillAndSubmitForm({
    configLevel: 'CAMPAIGN',
    thresholds: { minute: 100 },
    notifications: { emails: 'test@example.com', status: true }
  });
  
  await expect(cfdPage.getFirstRule()).toContainText('CAMPAIGN');
});
```

---

## Unit Test Best Practices (Jest + RTL)

### 1. ✅ Use RTL's waitFor for Async Updates

#### ❌ BAD - Act Warnings and Race Conditions
```typescript
render(<Component />);
fireEvent.click(screen.getByRole('button'));
expect(screen.getByText('Updated')).toBeInTheDocument(); // ⚠️ Might fail!
```

#### ✅ GOOD - Wait for Updates
```typescript
render(<Component />);
fireEvent.click(screen.getByRole('button'));

await waitFor(() => {
  expect(screen.getByText('Updated')).toBeInTheDocument();
}, { timeout: 3000 });
```

#### ✅ BETTER - Use findBy Queries (Built-in waitFor)
```typescript
render(<Component />);
fireEvent.click(screen.getByRole('button'));

const updatedElement = await screen.findByText('Updated', {}, { timeout: 3000 });
expect(updatedElement).toBeInTheDocument();
```

### 2. ✅ Proper Async Event Handling

#### ❌ BAD - Synchronous Expectations on Async Actions
```typescript
test('submits form', async () => {
  render(<Form onSubmit={mockSubmit} />);
  
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  
  expect(mockSubmit).toHaveBeenCalled(); // ⚠️ May not be called yet!
});
```

#### ✅ GOOD - Wait for Async Operations
```typescript
test('submits form', async () => {
  const mockSubmit = jest.fn().mockResolvedValue(undefined);
  render(<Form onSubmit={mockSubmit} />);
  
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  
  await waitFor(() => {
    expect(mockSubmit).toHaveBeenCalled();
  });
  
  // Verify form was reset after successful submission
  await waitFor(() => {
    expect(screen.getByRole('textbox')).toHaveValue('');
  });
});
```

### 3. ✅ Mock APIs Properly with MSW

#### ❌ BAD - Incomplete Mocks
```typescript
jest.mock('@/services/ApiService', () => ({
  get: jest.fn(() => Promise.resolve({ data: [] }))
}));
```

#### ✅ GOOD - Use MSW for Realistic API Mocking
```typescript
import { setupServer } from 'msw/node';
import { rest } from 'msw';

const server = setupServer(
  rest.get('/api/click-flood-detection/rules', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({ data: mockRules })
    );
  }),
  
  rest.post('/api/click-flood-detection/rules', async (req, res, ctx) => {
    const body = await req.json();
    return res(
      ctx.status(201),
      ctx.json({ data: { id: 1, ...body } })
    );
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

### 4. ✅ Test User Interactions, Not Implementation Details

#### ❌ BAD - Testing Implementation
```typescript
test('calls setFieldValue', () => {
  const mockSetFieldValue = jest.fn();
  render(<Form setFieldValue={mockSetFieldValue} />);
  
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
  
  expect(mockSetFieldValue).toHaveBeenCalledWith('fieldName', 'test');
});
```

#### ✅ GOOD - Testing User-Visible Behavior
```typescript
test('updates input value when user types', async () => {
  render(<Form />);
  
  const input = screen.getByRole('textbox', { name: 'Email' });
  await userEvent.type(input, 'test@example.com');
  
  expect(input).toHaveValue('test@example.com');
});

test('shows validation error for invalid email', async () => {
  render(<Form />);
  
  const input = screen.getByRole('textbox', { name: 'Email' });
  await userEvent.type(input, 'invalid-email');
  await userEvent.tab(); // Blur the input
  
  expect(await screen.findByText('Invalid email format')).toBeInTheDocument();
});
```

### 5. ✅ Proper Cleanup with Timers

#### ❌ BAD - Fake Timers Without Cleanup
```typescript
test('debounces input', async () => {
  jest.useFakeTimers();
  render(<Component />);
  
  fireEvent.change(input, { target: { value: 'test' } });
  jest.advanceTimersByTime(500);
  
  expect(mockApi).toHaveBeenCalled();
  // ⚠️ Missing jest.useRealTimers() - will affect other tests!
});
```

#### ✅ GOOD - Proper Timer Cleanup
```typescript
describe('Component with timers', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  test('debounces input', async () => {
    render(<Component />);
    
    fireEvent.change(input, { target: { value: 'test' } });
    
    // Fast-forward timers
    act(() => {
      jest.advanceTimersByTime(500);
    });
    
    await waitFor(() => {
      expect(mockApi).toHaveBeenCalled();
    });
  });
});
```

### 6. ✅ Test Redux Integration Properly

#### ❌ BAD - Heavy Mocking of Redux Hooks
```typescript
jest.mock('@/hooks/useAppSelector', () => ({
  useAppSelector: jest.fn(() => mockState)
}));
```

#### ✅ GOOD - Render with Real Redux Provider
```typescript
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { cfdApi } from '@/store/features/cfd/cfdApi';

function renderWithRedux(
  ui: React.ReactElement,
  { preloadedState = {}, ...renderOptions } = {}
) {
  const store = configureStore({
    reducer: {
      [cfdApi.reducerPath]: cfdApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(cfdApi.middleware),
    preloadedState,
  });

  return {
    ...render(<Provider store={store}>{ui}</Provider>, renderOptions),
    store,
  };
}

test('loads and displays configurations', async () => {
  server.use(
    rest.get('/api/click-flood-detection/rules', (req, res, ctx) => {
      return res(ctx.json({ data: mockRules }));
    })
  );

  renderWithRedux(<CFDDataTable />);
  
  expect(await screen.findByText('GLOBAL')).toBeInTheDocument();
  expect(await screen.findByText('CAMPAIGN')).toBeInTheDocument();
});
```

---

## Common Anti-patterns to Avoid

### 1. ❌ Arbitrary Wait Times

```typescript
// DON'T DO THIS
await page.waitForTimeout(1000);
await page.waitForTimeout(2000);
await page.waitForTimeout(500);
```

**Why it's bad:**
- Makes tests slow
- Still flaky (might need more time on slow CI)
- Unreliable across different environments

**Solution:** Use condition-based waits

### 2. ❌ Testing Implementation Details

```typescript
// DON'T DO THIS
expect(mockSetFieldValue).toHaveBeenCalledWith('campaignId', '123');
expect(component.state.currentStep).toBe(1);
```

**Why it's bad:**
- Tests break when refactoring internal logic
- Not testing actual user behavior
- Couples tests to implementation

**Solution:** Test user-visible behavior

### 3. ❌ Not Handling Loading States

```typescript
// DON'T DO THIS
await button.click();
expect(modal).toBeHidden(); // ⚠️ Might still be loading!
```

**Why it's bad:**
- Race condition between async operations and assertions
- Tests pass/fail randomly depending on timing

**Solution:** Wait for loading indicators

### 4. ❌ Over-Mocking

```typescript
// DON'T DO THIS
jest.mock('@/hooks/useCFDConfigurationForm');
jest.mock('@/hooks/useAlert');
jest.mock('@/components/ui/CampaignAsyncSelect');
jest.mock('@/lib/environment');
// ... mocking everything
```

**Why it's bad:**
- Tests don't catch integration bugs
- False sense of security
- Tests become maintenance burden

**Solution:** Use integration testing approach with minimal mocking

### 5. ❌ Complex Selector Chains with Fallbacks

```typescript
// DON'T DO THIS
const element = await page.locator('.class1')
  .or(page.locator('.class2'))
  .or(page.locator('[data-attr="value"]'))
  .or(page.locator('text=Something'))
  .first();
```

**Why it's bad:**
- Hard to debug when it fails
- Masks real issues with UI structure
- Fragile and hard to maintain

**Solution:** Use stable, single selectors (preferably test IDs)

---

## Quick Fixes for Common Issues

### Issue 1: "Bulk Actions Panel Not Visible" (Skipped Tests)

**Root Cause:** React state not updating due to timing issues

**Fix:**
```typescript
// Before (flaky)
test.skip('SHOULD display bulk actions panel WHEN configurations are selected', ...)

// After (fixed)
test('SHOULD display bulk actions panel WHEN configurations are selected', async ({ page }) => {
  await underTest.selectRule(0);
  
  // Use Playwright's auto-retry
  await expect(underTest.bulkActionsPanel).toBeVisible({ timeout: 10000 });
  
  // Verify count
  await expect(underTest.bulkActionsPanel).toContainText('1 selected');
});
```

### Issue 2: "Modal Not Closing After Submit"

**Root Cause:** Not waiting for API completion

**Fix:**
```typescript
// Before (flaky)
await formModal.clickSubmit();
await formModal.waitForClose(); // Sometimes fails

// After (fixed)
await formModal.clickSubmit();

// Wait for API response first
await page.waitForResponse(
  resp => resp.url().includes('/rules') && resp.status() === 201,
  { timeout: 10000 }
);

// Wait for success message or modal close
await expect(formModal.modal).toBeHidden({ timeout: 5000 });
```

### Issue 3: "Step Navigation Failures"

**Root Cause:** Clicking before step is ready, validation errors blocking progress

**Fix:**
```typescript
// Before (flaky)
await formModal.clickNext();
await page.waitForTimeout(500);
expect(await formModal.getCurrentStep()).toBe(1);

// After (fixed)
const currentStep = await formModal.getCurrentStep();

await formModal.clickNext();

// Auto-retry assertion
await expect(async () => {
  const newStep = await formModal.getCurrentStep();
  expect(newStep).toBe(currentStep + 1);
}).toPass({ timeout: 5000 });

// Optional: Check for validation errors if step didn't advance
const newStep = await formModal.getCurrentStep();
if (newStep === currentStep) {
  const errors = await formModal.getAllValidationErrors();
  throw new Error(`Step navigation blocked. Validation errors: ${errors.join(', ')}`);
}
```

### Issue 4: "Campaign Selection Not Working"

**Root Cause:** react-select async updates, complex DOM structure

**Fix:**
```typescript
// Before (complex with 5+ fallback approaches)
async selectFirstCampaignOption() {
  // ... 100+ lines of fallback logic
}

// After (simplified with proper waits)
async selectCampaignById(campaignId: string) {
  // Type search query
  const input = this.campaignSelect.locator('input');
  await input.fill(campaignId);
  
  // Wait for API response
  await this.page.waitForResponse('**/api/**/campaigns/names-ids**', { timeout: 5000 });
  
  // Wait for options to appear
  await this.page.locator('[class*="react-select__option"]').first().waitFor({ 
    state: 'visible',
    timeout: 5000 
  });
  
  // Use keyboard navigation (most reliable for react-select)
  await input.press('ArrowDown');
  await input.press('Enter');
  
  // Verify selection
  await expect(async () => {
    const value = await this.campaignSelect.locator('input').inputValue();
    expect(value).toBeTruthy();
  }).toPass({ timeout: 3000 });
}
```

---

## Implementation Priority

### High Priority (Fix Immediately)
1. ✅ Replace all `waitForTimeout` with condition-based waits
2. ✅ Add stable test IDs to all interactive elements
3. ✅ Remove page reloads, use optimistic update assertions
4. ✅ Fix skipped tests for bulk actions panel

### Medium Priority (Fix This Sprint)
1. ✅ Refactor Page Objects to remove React state manipulation
2. ✅ Add auto-retry assertions for all checks
3. ✅ Implement stateful API mocks
4. ✅ Add proper loading state handling

### Low Priority (Technical Debt)
1. ✅ Reduce over-mocking in unit tests
2. ✅ Add integration test coverage
3. ✅ Improve error messages for debugging
4. ✅ Add test performance monitoring

---

## Measuring Success

### Before (Current State)
- ❌ ~15% test failure rate on CI
- ❌ Multiple skipped tests
- ❌ Tests take 5+ retries to pass
- ❌ Difficult to debug failures

### After (Target State)
- ✅ <2% test failure rate on CI
- ✅ All tests enabled (no skips)
- ✅ Tests pass on first run >95% of time
- ✅ Clear error messages when failures occur

---

## Additional Resources

- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [Testing Library Principles](https://testing-library.com/docs/guiding-principles/)
- [Kent C. Dodds - Common Testing Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Playwright Auto-Waiting](https://playwright.dev/docs/actionability)
