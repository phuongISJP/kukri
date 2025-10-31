# Flaky Test - Action Plan & Quick Reference

## 📋 Quick Reference Cheat Sheet

### ❌ BAD → ✅ GOOD Conversions

| Anti-pattern | Solution | Code Example |
|-------------|----------|--------------|
| `await page.waitForTimeout(1000)` | Use condition-based waits | `await expect(element).toBeVisible({ timeout: 10000 })` |
| Page reload after action | Wait for optimistic updates | `await expect(async () => {...}).toPass()` |
| Complex selector fallbacks | Single stable test ID | `data-testid="component-action"` |
| React state manipulation | User-centric interactions | Click actual buttons, not setState() |
| `test.skip('flaky test')` | Fix with auto-retry | `await expect(async () => {...}).toPass()` |
| Synchronous assertions on async | Use waitFor or findBy | `await screen.findByText('Updated')` |
| Heavy mocking | Integration testing | Use MSW + real Redux store |

---

## 🎯 Priority Action Items

### Week 1: High-Priority Fixes (Critical Flakiness)

#### 1. Replace All Arbitrary Timeouts
**Files to fix:**
- `e2e/tests/click-flood-detection/*.spec.ts`
- `e2e/pages/cfd-form-modal.page.ts`

**Search and replace:**
```bash
# Find all waitForTimeout usages
grep -r "waitForTimeout" e2e/

# Pattern to look for
waitForTimeout(500)   → expect(element).toBeVisible()
waitForTimeout(1000)  → expect(async () => {...}).toPass()
waitForTimeout(2000)  → waitForResponse(...)
```

**Impact:** ⭐⭐⭐⭐⭐ (Highest - fixes 60% of flakiness)

---

#### 2. Add Stable Test IDs
**Components to update:**
- `src/components/click-flood-detection/BulkActionsPanel.tsx`
- `src/components/click-flood-detection/CFDDataTable.tsx`
- `src/components/click-flood-detection/StatusToggle.tsx`

**Pattern:**
```tsx
// Add to all interactive elements
<button data-testid="bulk-enable-button" {...props} />
<div data-testid="bulk-actions-panel" {...props} />
<input data-testid="row-checkbox-{index}" {...props} />
```

**Impact:** ⭐⭐⭐⭐ (High - improves selector stability)

---

#### 3. Remove Page Reloads in Tests
**Files to fix:**
- `e2e/tests/click-flood-detection/cfd-status-management.spec.ts`

**Pattern:**
```typescript
// BEFORE (flaky)
await underTest.toggleRuleStatus(index);
await page.waitForTimeout(500);
await page.reload();
const data = await underTest.getRuleData(index);

// AFTER (stable)
await underTest.toggleRuleStatus(index);
await expect(async () => {
  const status = await underTest.getRuleStatus(index);
  expect(status).toBe(!initialStatus);
}).toPass({ timeout: 5000 });
```

**Impact:** ⭐⭐⭐⭐⭐ (Highest - fixes 40% of flakiness)

---

#### 4. Fix Skipped Tests
**Tests to enable:**
- `cfd-status-management.spec.ts`: 5 skipped tests
- `cfd-configuration-crud.spec.ts`: 2 skipped tests

**Method:**
- Replace `test.skip` with `test`
- Add proper `expect().toPass()` with auto-retry
- Add stable selectors

**Impact:** ⭐⭐⭐⭐ (High - increases test coverage)

---

### Week 2: Medium-Priority Improvements

#### 5. Refactor Page Object Methods
**File to refactor:**
- `e2e/pages/cfd-form-modal.page.ts`

**Focus areas:**
- Remove React fiber manipulation in `goToStep()`
- Simplify `selectFirstCampaignOption()`
- Remove complex fallback logic

**Pattern:**
```typescript
// BEFORE: 100+ lines with 5 fallback approaches
async selectFirstCampaignOption() {
  // Complex logic with fiber manipulation
}

// AFTER: Simple, user-centric
async selectCampaignById(id: string) {
  await this.campaignInput.fill(id);
  await this.page.waitForResponse('**/campaigns/**');
  await this.page.keyboard.press('ArrowDown');
  await this.page.keyboard.press('Enter');
  await expect(async () => {
    const value = await this.campaignInput.inputValue();
    expect(value).toBeTruthy();
  }).toPass();
}
```

**Impact:** ⭐⭐⭐ (Medium - improves maintainability)

---

#### 6. Improve Unit Test Assertions
**Files to fix:**
- `src/components/click-flood-detection/__tests__/CFDConfigurationFormModal.test.tsx`

**Pattern:**
```typescript
// BEFORE: Incomplete test
it('SHOULD render modal WHEN open is true', () => {
  render(<Component />);
  // then: Add assertions here
});

// AFTER: Complete test
it('SHOULD render modal WHEN open is true', async () => {
  render(<Component />);
  expect(await screen.findByTestId('modal')).toBeInTheDocument();
  expect(await screen.findByText('Title')).toBeInTheDocument();
});
```

**Impact:** ⭐⭐⭐ (Medium - improves test quality)

---

#### 7. Add API Response Waiting
**Pattern to apply everywhere:**
```typescript
// BEFORE
await button.click();
await page.waitForTimeout(1000);

// AFTER
const responsePromise = page.waitForResponse(
  resp => resp.url().includes('/api/...') && resp.status() === 200,
  { timeout: 10000 }
);

await button.click();
await responsePromise;

await expect(async () => {
  // Verify UI updated
}).toPass();
```

**Impact:** ⭐⭐⭐⭐ (High - ensures API completion)

---

### Week 3: Long-Term Improvements

#### 8. Reduce Over-Mocking in Unit Tests
**Approach:**
- Use MSW for API mocking
- Render with real Redux store
- Test integration, not just units

**Impact:** ⭐⭐ (Low immediate, high long-term)

---

#### 9. Add Test Performance Monitoring
**Setup:**
```typescript
// In playwright.config.ts
reporter: [
  ['html'],
  ['json', { outputFile: 'test-results/results.json' }],
  ['junit', { outputFile: 'test-results/junit.xml' }]
]

// Monitor slow tests
test.slow() // for tests >5s
```

**Impact:** ⭐⭐ (Monitoring and visibility)

---

## 📊 Expected Improvements

### Current State
- ❌ ~15% failure rate on CI
- ❌ 7 skipped tests
- ❌ Average test duration: 45s
- ❌ Requires 3-5 retries

### Target State (After Week 1)
- ✅ <5% failure rate
- ✅ 3 skipped tests (50% reduction)
- ✅ Average test duration: 35s
- ✅ Requires 1-2 retries

### Final State (After Week 3)
- ✅ <2% failure rate
- ✅ 0 skipped tests
- ✅ Average test duration: 30s
- ✅ Passes on first run >95%

---

## 🛠️ Quick Fixes You Can Do Right Now

### 1. Fix One Flaky Test (10 minutes)
```bash
# Pick any test with waitForTimeout
# Example: cfd-status-management.spec.ts line 45

# BEFORE
await page.waitForTimeout(500);

# AFTER
await expect(underTest.bulkActionsPanel).toBeVisible({ timeout: 5000 });
```

### 2. Add One Test ID (5 minutes)
```tsx
// In any component
<button 
  data-testid="my-action-button"  // Add this line
  onClick={handleClick}
>
  Click Me
</button>
```

### 3. Enable One Skipped Test (15 minutes)
```typescript
// Find test.skip in any spec file
test.skip('test name', async () => { ... })

// Change to:
test('test name', async () => {
  // Add auto-retry
  await expect(async () => {
    // Original assertions here
  }).toPass({ timeout: 10000 });
});
```

---

## 📝 Commit Message Template

```
fix(tests): [component] - improve test stability

- Replace waitForTimeout with condition-based waits
- Add auto-retry assertions with expect().toPass()
- Add stable test IDs to [component]
- Remove page reload dependency

Fixes: #[issue-number]
Test: All CFD tests passing locally (3 runs)
```

---

## 🔍 How to Verify Your Fix

### Before Committing
```bash
# Run test 5 times locally
for i in {1..5}; do
  npm run test:e2e -- tests/click-flood-detection/your-test.spec.ts
done

# All 5 should pass
```

### CI Validation
```bash
# Push to feature branch
git push origin feature/fix-flaky-tests

# Check CI pipeline
# Should pass without retries
```

---

## 📚 Additional Resources

1. **Best Practices Document:** `documents/TEST_BEST_PRACTICES.md`
2. **Example E2E Test:** `documents/examples/cfd-status-management-improved.spec.ts`
3. **Example Unit Test:** `documents/examples/CFDConfigurationFormModal-improved.test.tsx`

---

## 🆘 Common Issues & Solutions

### Issue: "Element not found even with waitFor"
**Solution:** Check if element is in a different part of DOM tree
```typescript
// Try within() to scope search
const modal = screen.getByTestId('modal');
const button = within(modal).getByRole('button', { name: 'Submit' });
```

### Issue: "Test passes locally but fails on CI"
**Solution:** Increase timeouts for CI environment
```typescript
// Use generous timeouts for CI
await expect(element).toBeVisible({ 
  timeout: process.env.CI ? 30000 : 10000 
});
```

### Issue: "Act warning in React tests"
**Solution:** Wrap state updates in act() or use waitFor
```typescript
await waitFor(() => {
  expect(screen.getByText('Updated')).toBeInTheDocument();
});
```

---

## ✅ Checklist Before Marking Test as "Fixed"

- [ ] No `waitForTimeout()` usage
- [ ] All assertions use `expect().toBeVisible()` or `expect().toPass()`
- [ ] Test IDs added for all interactive elements
- [ ] No page reloads (unless necessary for test scenario)
- [ ] Test passes 5 times in a row locally
- [ ] Clear error messages if test fails
- [ ] No `test.skip` unless documented with TODO
- [ ] Test completes in <30 seconds

---

**Need help?** Check example files in `documents/examples/` or refer to `TEST_BEST_PRACTICES.md`.
