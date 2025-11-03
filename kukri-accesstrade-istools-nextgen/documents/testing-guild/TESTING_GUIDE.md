# AI TESTING GUIDE

## STANDARDS
- Test naming: `SHOULD [behavior] WHEN [condition]`
- Structure: given-when-then comments
- Variables: `underTest` for tested component/service

## UNIT TESTING

### Essential Imports
```typescript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderHook, act } from '@testing-library/react';
jest.mock('../services/AuthService', () => ({ authService: { methodName: jest.fn() } }));
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn() }) }));
```

### Mock Patterns
- Service: `jest.mock('../services/AuthService', () => ({ authService: { signIn: jest.fn(), signOut: jest.fn() } }));`
- Router: `jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), replace: jest.fn() }), usePathname: () => '/' }));`
- localStorage: `Object.defineProperty(window, 'localStorage', { value: { getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn(), clear: jest.fn() } });`

### Test Templates

#### Service Test
```typescript
describe('AuthService', () => {
  beforeEach(() => { jest.clearAllMocks(); (fetch as jest.Mock).mockClear(); });
  it('SHOULD fetch user data WHEN getUserData is called', async () => {
    const mockData = { id: 1, name: 'Test User' };
    (fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => mockData });
    const result = await userService.getUserData(1);
    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith('/api/users/1', expect.any(Object));
  });
});
```

#### Component Test
```typescript
jest.mock('../../contexts/AuthContext', () => ({ useAuth: () => ({ signIn: jest.fn(), authState: { loading: false } }) }));
describe('SignInForm', () => {
  const mockSignIn = jest.fn();
  beforeEach(() => {
    jest.clearAllMocks();
    require('../../contexts/AuthContext').useAuth.mockReturnValue({ signIn: mockSignIn, authState: { loading: false, error: null } });
  });
  it('SHOULD call signIn WHEN form is submitted', async () => {
    const user = userEvent.setup();
    render(<SignInForm />);
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() => { expect(mockSignIn).toHaveBeenCalledWith({ id: 'test@example.com', password: 'password123' }); });
  });
});
```

#### Hook Test
```typescript
import { AuthProvider, useAuth } from '../contexts/AuthContext';
const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;
describe('useAuth', () => {
  it('SHOULD update auth state WHEN signIn succeeds', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    await act(async () => { await result.current.signIn({ id: 'test', password: 'password' }); });
    await waitFor(() => { expect(result.current.authState.isAuthenticated).toBe(true); });
  });
});
```

### Commands
- All tests: `npm test`
- Coverage: `npm run test:coverage`
- CI mode: `npm run test:ci`
- Watch+Coverage: `npm run test:watch:coverage`
- Specific file: `npm test -- AuthContext.test.tsx`
- Pattern match: `npm test -- --testPathPattern=components`
- Verbose: `npm run test:coverage -- --verbose`

### Coverage Targets
- Global: 70% lines, 60% branches, 65% functions
- Services/lib: 80% lines, 75% branches, 80% functions
- Utils: 70% lines, 65% branches, 70% functions
- Critical paths (auth, API, mutations): 80%+

## E2E TESTING

### Configuration
- Framework: Playwright
- Directory: `./e2e/tests/`
- Base URL: `http://localhost:3800`
- Browser: Chromium
- Timeout: 60s per test, 10s assertions

### Commands
- All: `npm run test:e2e` | `npx playwright test`
- UI mode: `npm run test:e2e:ui` | `npx playwright test --ui`
- Debug: `npm run test:e2e:debug` | `npx playwright test --debug`
- Headed: `npm run test:e2e:headed` | `npx playwright test --headed`
- Reports: `npm run test:e2e:report` | `npx playwright show-report`
- Specific file: `npx playwright test authentication.spec.ts`
- Pattern match: `npx playwright test --grep "sign in"`

### Test Templates

#### Basic Test
```typescript
import { test, expect } from '@playwright/test';
test.describe('Authentication', () => {
  test('SHOULD authenticate user WHEN valid credentials provided', async ({ page }) => {
    await page.goto('/sign-in');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('.user-menu')).toBeVisible();
  });
});
```

#### Page Object Pattern
```typescript
export class SignInPage {
  constructor(private page: Page) {}
  async goto() { await this.page.goto('/sign-in'); }
  async signIn(email: string, password: string) {
    await this.page.fill('input[name="email"]', email);
    await this.page.fill('input[name="password"]', password);
    await this.page.click('button[type="submit"]');
  }
  async expectSuccessfulSignIn() { await expect(this.page).toHaveURL(/.*dashboard/); }
}
```

#### API Mocking
```typescript
test('SHOULD handle API failure WHEN server unavailable', async ({ page }) => {
  await page.route('**/api/auth/signin', route => { route.fulfill({ status: 500, body: 'Server error' }); });
  await page.goto('/sign-in');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.click('button[type="submit"]');
  await expect(page.locator('.error-message')).toContainText('Server error');
});
```

### Utilities
```typescript
export async function clearStorage(page: Page) { await page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); }
export async function waitForLoadingComplete(page: Page) { await page.waitForSelector('[data-testid="loading"]', { state: 'hidden' }); }
export async function waitForSuccessToast(page: Page, message?: string) {
  const toast = page.locator('[data-testid="alert-dialog"]', { hasText: message || 'Success' });
  await expect(toast).toBeVisible({ timeout: 5000 });
  return toast;
}
```
## ADVANCED PATTERNS & STANDARDS

### General
- **Organization**: Use nested `describe` blocks (Init, Interactions, Errors, Edge Cases).
- **Setup/Cleanup**: Use `beforeEach` for setup and mock clearing, `afterEach` for cleanup.
- **Scenarios**: Test success, errors (by type/status), and edge cases (null/empty).
- **Async (Unit)**: Use `fakeAsync(() => { ...; tick(); })`.
- **Async (E2E)**: Use `await page.waitForResponse()` for network and `await page.waitForSelector()` for elements.
- **Selectors**: Prioritize `data-testid` attributes.
- **State**: Clear cookies, localStorage, and sessionStorage in `beforeEach` for E2E tests.

### Mocking & Spies
- **Observables**: Use `of()` for success, `throwError()` for errors.
- **Spies**: Use `spyOn().and.returnValue()` for observables, `.and.stub()` for void returns.
- **Verification**: Use `toHaveBeenCalledWith()`, `not.toHaveBeenCalled()`, `toHaveBeenCalledTimes()`.

### E2E Patterns
- **User Journeys**: Test complete workflows, not single components.
- **Responsive**: Use `page.setViewportSize()` to test different screen sizes.
- **Cross-Browser**: Configure `chromium`, `firefox`, `webkit` in `playwright.config.ts`.

### Advanced Test Cases

#### Window/Popup
```typescript
it('SHOULD open URL WHEN confirmed', () => {
  spyOn(window, 'open').and.stub();
  underTest.onSignUpPopupConfirmed(true);
  expect(window.open).toHaveBeenCalledWith(expectedUrl, '_blank');
});
```

#### Observable Chain
```typescript
it('SHOULD execute all steps WHEN auth succeeds', () => {
  spyOn(mockAuthService, 'signIn').and.returnValue(of(''));
  spyOn(mockJwtService, 'loadAuthInfo').and.stub();
  underTest.signIn();
  expect(mockAuthService.signIn).toHaveBeenCalled();
  expect(mockJwtService.loadAuthInfo).toHaveBeenCalled();
});
```

#### Conditional Logic
```typescript
it('SHOULD call setCurrentSiteId WHEN active site exists', () => {
  spyOn(mockSiteService, 'listSites').and.returnValue(of([{ id: 2, status: 'approved' }]));
  spyOn(mockSiteService, 'setCurrentSiteId').and.stub();
  underTest.setCurrentSite();
  expect(mockSiteService.setCurrentSiteId).toHaveBeenCalledWith(2);
});
```

## FILE STRUCTURE & TEMPLATES

### E2E File Structure
```
e2e/
├── tests/         # Test files (*.spec.ts)
├── pages/         # Page Object Models
├── helpers/       # Reusable test logic (auth.helper.ts)
├── fixtures/      # Test data (auth.fixture.ts)
└── utils/         # Common utilities (test-helpers.ts, mock-api.ts)
```

### Unit Test Templates

#### Angular Component
```typescript
import { inject, TestBed } from '@angular/core/testing';
describe('ComponentName', () => {
  let underTest: ComponentName;
  let mockService = { methodName: jasmine.createSpy('methodName') };
  beforeEach(() => { TestBed.configureTestingModule({ providers: [{ provide: ServiceName, useValue: mockService }] }); });
  beforeEach(inject([ServiceName], (service: ServiceName) => { underTest = new ComponentName(service); }));
  it('SHOULD do something WHEN condition', () => {
    spyOn(mockService, 'method').and.returnValue(of(mockData));
    underTest.exampleMethod();
    expect(mockService.method).toHaveBeenCalled();
  });
});
```

#### Angular Service
```typescript
describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  beforeEach(() => { TestBed.configureTestingModule({ imports: [HttpClientTestingModule], providers: [AuthService] }); service = TestBed.inject(AuthService); httpMock = TestBed.inject(HttpTestingController); });
  it('SHOULD make HTTP request WHEN method is called', () => {
    service.signIn('user', 'pass').subscribe();
    const req = httpMock.expectOne('/api/auth/signin');
    expect(req.request.method).toBe('POST');
    req.flush({ token: 'abc123' });
  });
});
```

### Mock Data Helper
```typescript
const createMockUser = (overrides?: Partial<User>): User => ({ id: 1, name: 'Test User', ...overrides });
```

