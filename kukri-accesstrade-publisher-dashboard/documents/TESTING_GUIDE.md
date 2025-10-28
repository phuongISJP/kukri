# Testing Guide for Publisher Dashboard

## Overview
This guide documents testing patterns, best practices, and conventions for the Publisher Dashboard project using Angular, Jasmine, Karma, and Playwright.

## ⚠️ MANDATORY TESTING STANDARDS

**All developers and AI agents must strictly follow these rules when writing or generating any test code.**

### REQUIRED Test Naming Convention
**ALL tests must follow the "SHOULD...WHEN" pattern:**

- **Format**: `Method [method name] SHOULD [expected behavior] WHEN [condition/scenario]`
- **Case**: Use uppercase "SHOULD" and "WHEN"

**✅ Correct Examples:**
```typescript
it('Method getUser SHOULD return user data WHEN valid ID is provided', () => {});
it('Method getUser SHOULD throw error WHEN invalid credentials are used', () => {});
```

**❌ Incorrect Examples:**
```typescript
it('returns user data', () => {}); // Missing "SHOULD" and "WHEN"
it('should return data when valid', () => {}); // Lowercase format
```

### REQUIRED Test Structure
**ALL test bodies must include these phase-separating comments:**

```typescript
it('SHOULD [behavior] WHEN [condition]', () => {
  // given - Setup/arrange phase (test data, mocks, initial state)
  const mockData = { id: 1, name: 'Test User' };
  spyOn(mockService, 'getData').and.returnValue(of(mockData));

  // when - Action/act phase (the behavior being tested)
  const result = component.getUserData(validId);

  // then - Assertion/assert phase (verification of expected outcomes)
  expect(result).toEqual(mockData);
  expect(mockService.getData).toHaveBeenCalledWith(validId);
});
```

---

# UNIT TESTING

## Test File Organization

### Location & Naming
- Place test files in `src/test` directory mirroring `src/app` structure
- Use `.spec.ts` extension for all test files
- Example: `src/app/sign-in/sign-in.component.ts` → `src/test/sign-in/sign-in.component.spec.ts`

## Testing Angular Services

### Basic Service Test Template
```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('SHOULD initialize with default values WHEN service is created', () => {
    // then
    expect(service).toBeTruthy();
    expect(service.isAuthenticated).toBe(false);
  });

  it('SHOULD fetch user data WHEN getUserData is called', () => {
    // given
    const mockData = { id: 1, name: 'Test User' };
    const userId = 1;

    // when
    service.getUserData(userId).subscribe(data => {
      // then
      expect(data).toEqual(mockData);
    });

    const req = httpMock.expectOne(`/api/users/${userId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });
});
```

## Testing Angular Components

### Component Test Template (Project Standard)
```typescript
import { inject, TestBed } from '@angular/core/testing';

export class MockAuthService {
  signIn(username: string, password: string): Observable<any> {
    return null; // Will be mocked with spy in tests
  }
  signOut(): void {}
}

export class MockRouter {
  navigate(): void {}
}

describe('SignInComponent Test', () => {
  let underTest: SignInComponent;
  let mockRouter = new MockRouter();
  const mockAuthService = new MockAuthService();

  beforeEach(() => {
    mockRouter = { navigate: jasmine.createSpy('navigate') };
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: AuthService, useValue: mockAuthService }
      ]
    });
  });

  beforeEach(inject([AuthService, Router], (authService: AuthService, router: Router) => {
    underTest = new SignInComponent(authService, router);
  }));

  it('Method signIn SHOULD call service WHEN credentials are valid', () => {
    // given
    underTest.account.name = 'Publisher1';
    underTest.account.password = '1234';
    spyOn(mockAuthService, 'signIn').and.returnValue(of(''));

    // when
    underTest.signIn();

    // then
    expect(mockAuthService.signIn).toHaveBeenCalledWith('Publisher1', '1234');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });
});
```

## Testing NgRx Store

### Testing Effects Template
```typescript
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jasmine-marbles';

describe('AuthEffects', () => {
  let effects: AuthEffects;
  let actions$: Observable<any>;
  let authService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('AuthService', ['signIn']);
    TestBed.configureTestingModule({
      providers: [
        AuthEffects,
        provideMockActions(() => actions$),
        { provide: AuthService, useValue: spy }
      ]
    });
    effects = TestBed.inject(AuthEffects);
    authService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  it('SHOULD return signInSuccess action WHEN signIn effect succeeds', () => {
    // given
    const credentials = { username: 'test', password: 'pass' };
    const user = { id: 1, name: 'Test User' };
    const action = AuthActions.signIn({ credentials });
    const outcome = AuthActions.signInSuccess({ user });

    actions$ = hot('-a', { a: action });
    const response = cold('-a|', { a: user });
    authService.signIn.and.returnValue(response);

    // when/then
    const expected = cold('--b', { b: outcome });
    expect(effects.signIn$).toBeObservable(expected);
  });
});
```

### Testing Reducers Template
```typescript
describe('AuthReducer', () => {
  it('SHOULD update loading state WHEN signIn action is dispatched', () => {
    // given
    const credentials = { username: 'test', password: 'pass' };
    const action = AuthActions.signIn({ credentials });

    // when
    const result = authReducer(initialState, action);

    // then
    expect(result.loading).toBe(true);
    expect(result.error).toBeNull();
  });
});
```

## Mocking Strategies

### Mocking Services Template
```typescript
export class MockAuthService {
  signIn(id: string, password: string): Observable<any> {
    return null; // Will be stubbed with spyOn in tests
  }
  signOut(): void {}
}

describe('ComponentTest', () => {
  const mockAuthService = new MockAuthService();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: mockAuthService }]
    });
  });

  it('Method signIn SHOULD call service WHEN credentials are valid', () => {
    // given
    spyOn(mockAuthService, 'signIn').and.returnValue(of({ token: 'abc' }));

    // when
    component.signIn('user', 'pass');

    // then
    expect(mockAuthService.signIn).toHaveBeenCalledWith('user', 'pass');
  });
});
```

### Mocking Router Template
```typescript
describe('ComponentTest', () => {
  let mockRouter = { navigate: jasmine.createSpy('navigate') };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: Router, useValue: mockRouter }]
    });
  });

  it('Method redirect SHOULD navigate to dashboard WHEN called', () => {
    // given / when / then
    component.redirect();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });
});
```

### Mocking localStorage Template
```typescript
beforeEach(() => {
  let store: { [key: string]: string } = {};
  spyOn(localStorage, 'getItem').and.callFake((key: string) => store[key] || null);
  spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
    store[key] = value;
  });
});
```

## Common Unit Testing Patterns

### Testing Error Handling
```typescript
it('Method signIn SHOULD set auth failed flag WHEN authorization fails with 401', () => {
  // given
  const responseMock = { status: 401 };
  spyOn(mockAuthService, 'signIn').and.returnValue(throwError(() => responseMock));

  // when
  underTest.signIn();

  // then
  expect(underTest.isAccountAuthFailed).toBeTruthy();
  expect(underTest.isSystemError).toBeFalsy();
});
```

### Testing Loading States
```typescript
it('SHOULD set loading to true WHEN request is in progress', () => {
  // given
  component.isLoading = false;
  spyOn(service, 'fetchData').and.returnValue(new Observable(observer => {
    setTimeout(() => observer.next({ data: 'test' }), 100);
  }));

  // when
  component.loadData();

  // then
  expect(component.isLoading).toBe(true);
});
```

## Unit Test Organization

### Describe Blocks
**IMPORTANT**: Each test file should have a single top-level `describe` block. You may nest additional `describe` blocks within it to group related tests for better organization.

**✅ Correct Pattern:**
```typescript
describe('CampaignTabService Test', () => {
  let underTest: CampaignTabService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CampaignTabService]
    });
    underTest = TestBed.inject(CampaignTabService);
  });

  it('SHOULD be created WHEN service is instantiated', () => {
    // then
    expect(underTest).toBeTruthy();
  });

  it('Method selectCampaign SHOULD emit selected campaign WHEN called', () => {
    // given / when / then
  });
});
```

## Running Unit Tests

### Commands
```bash
ng test                           # Run all tests
ng test --watch=false            # Run once
ng test --code-coverage          # With coverage
ng test --include='**/shared/**/*.spec.ts'  # Specific pattern
```

## Unit Testing Best Practices

### 1. Naming Variables
- Use `underTest` for component/service being tested
- Use descriptive mock names: `mockAuthService`, `mockRouter`
- Prefix test data: `expectedUrl`, `responseMock`, `mockData`

### 2. Setting Up Spies
- Use `jasmine.createSpy('methodName')` for Router
- Use `spyOn(service, 'method').and.returnValue()` for Observables
- Use `.and.stub()` when no return value needed

### 3. Test Structure (Given-When-Then)
```typescript
it('Method example SHOULD do something WHEN condition', () => {
  // given - setup test data and spies
  const mockData = { ... };
  spyOn(service, 'method').and.returnValue(of(mockData));

  // when - execute the method being tested
  underTest.methodUnderTest();

  // then - verify expectations
  expect(service.method).toHaveBeenCalled();
  expect(underTest.result).toEqual(expected);
});
```

---

# END-TO-END (E2E) TESTING

## E2E Test Structure

### Basic E2E Test Template
```typescript
import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('SHOULD load the home page successfully WHEN navigating to root', async ({ page }) => {
    // given
    const url = '/';

    // when
    await page.goto(url);

    // then
    await expect(page).toHaveTitle(/Publisher Dashboard/);
    await expect(page.locator('app-root')).toBeVisible();
  });
});
```

### User Journey Testing
```typescript
test.describe('Sign In Journey', () => {
  test('SHOULD authenticate user WHEN valid credentials are provided', async ({ page }) => {
    // given
    const validUsername = 'testuser@example.com';
    const validPassword = 'testpassword';

    // when
    await page.goto('/sign-in');
    await page.fill('input[name="username"]', validUsername);
    await page.fill('input[name="password"]', validPassword);
    await page.click('button[type="submit"]');

    // then
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.locator('.user-menu')).toBeVisible();
  });
});
```

## Running E2E Tests

### Commands
```bash
npm run test:e2e              # Run all E2E tests
npm run test:e2e:ui          # Run with UI mode
npm run test:e2e:debug       # Debug mode
npm run test:e2e:vn          # Vietnam environment
npm run test:e2e:id          # Indonesia environment
npm run test:e2e:th          # Thailand environment
```

## E2E Testing Best Practices

### 1. Test User Journeys, Not Individual Components
Focus on complete workflows that users actually perform.

### 2. Use Stable Selectors
Prefer data attributes over CSS classes:
```typescript
// Good
await page.click('[data-testid="submit-button"]');

// Avoid
await page.click('.btn-primary.submit-btn');
```

### 3. Handle Async Operations
Wait for elements and network requests:
```typescript
await page.waitForResponse('**/api/user/profile');
await page.waitForSelector('[data-testid="user-dashboard"]');
```

## Resources

- [Angular Testing Guide](https://angular.io/guide/testing)
- [Jasmine Documentation](https://jasmine.github.io/api/edge/global)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- Project test examples: `src/test/**/*.spec.ts` (Unit Tests), `e2e/tests/**/*.spec.ts` (E2E Tests)
