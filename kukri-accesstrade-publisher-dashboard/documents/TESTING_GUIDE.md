# Testing Guide for Publisher Dashboard

## Overview
This guide documents the testing patterns, best practices, and conventions established for the Publisher Dashboard project using Angular, Jasmine, Karma, and Playwright. The guide is organized into two main sections: Unit Testing and End-to-End (E2E) Testing.

## ⚠️ MANDATORY TESTING STANDARDS

**These testing standards are critical for maintaining code consistency and quality across the entire project. All developers and AI agents must strictly follow these rules when writing or generating any test code.**

### REQUIRED Test Naming Convention
**ALL tests must follow the "SHOULD...WHEN" pattern:**

- **Format**: `SHOULD [expected behavior] WHEN [condition/scenario]`
- **Case**: Use uppercase "SHOULD" and "WHEN"
- **Structure**: Clear, descriptive behavior followed by specific condition

**✅ Correct Examples:**
```typescript
it('SHOULD return user data WHEN valid ID is provided', () => {});
it('SHOULD throw error WHEN invalid credentials are used', () => {});
it('SHOULD update loading state WHEN API request is initiated', () => {});
it('SHOULD reset form WHEN cancel button is clicked', () => {});
```

**❌ Incorrect Examples:**
```typescript
it('returns user data', () => {}); // Missing "SHOULD" and "WHEN"
it('should return data when valid', () => {}); // Lowercase format
it('test user data retrieval', () => {}); // Not following pattern
it('SHOULD return user data', () => {}); // Missing "WHEN" condition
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

**Phase Descriptions:**
- **`// given`**: Setup test data, configure mocks, establish initial state
- **`// when`**: Execute the specific action or behavior being tested
- **`// then`**: Assert expected outcomes and verify side effects

**Note**: These standards are mandatory for ALL tests in the project to ensure consistency and readability across the codebase.

---

# UNIT TESTING

**Section Summary**: This section provides comprehensive guidance for writing unit tests in Angular using Jasmine and Karma. It covers testing individual components, services, and NgRx store elements in isolation, including complete examples for mocking dependencies, handling HTTP requests, testing user interactions, and organizing test suites. All examples are self-contained and can be used as direct templates for creating new tests that follow the project's mandatory standards.

Unit testing in this project uses Angular's testing framework with Jasmine and Karma. This section covers all aspects of testing individual components, services, and NgRx store elements in isolation.

## Test File Organization

### Location
- Place test files in the `src/test` directory mirroring the `src/app` structure
- Use `.spec.ts` extension for Angular component tests
- Use `.spec.ts` extension for service and other TypeScript tests

### Naming Convention
```
src/app/sign-in/sign-in.component.ts → src/test/sign-in/sign-in.component.spec.ts
src/app/shared/services/auth.service.ts → src/test/shared/services/auth.service.spec.ts
src/app/dashboard/dashboard.component.ts → src/test/dashboard/dashboard.component.spec.ts
```

### File Header Template
```typescript
/**
 * [ComponentName] Tests
 * Brief description of what is being tested
 */

import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ComponentToTest } from '../../app/path/component-to-test.component';

// Mock dependencies
export class MockServiceName {
  methodName(): void {}
}
```

## Testing Angular Services

### Basic Service Test
```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Self-contained service definition for a complete, actionable example
@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated = false;
  constructor(private http: HttpClient) {}
}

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
});
```

### Service with HTTP Operations
```typescript
import { Observable } from 'rxjs';

// Complete service definition with HTTP method for actionable example
@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  getUserData(userId: number): Observable<any> {
    return this.http.get(`/api/users/${userId}`);
  }
}

// Complete test example
describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UserService]
    });
    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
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

### Service with Observable State
```typescript
import { tap } from 'rxjs/operators';

// Complete service definition with stateful authentication for actionable example
@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthenticated = false;

  constructor(private http: HttpClient) {}

  signIn(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post('/api/auth/signin', credentials).pipe(
      tap(() => this.isAuthenticated = true)
    );
  }
}

// Complete test example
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

  it('SHOULD update authentication state WHEN signIn is called', () => {
    // given
    const credentials = { username: 'test', password: 'password' };
    const mockResponse = { token: 'abc123' };

    // when
    service.signIn(credentials).subscribe();

    // then
    const req = httpMock.expectOne('/api/auth/signin');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);

    expect(service.isAuthenticated).toBe(true);
  });
});
```

## Testing Angular Components

### Basic Component Rendering
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';

// Complete component definition for actionable example
@Component({
  selector: 'app-sign-in',
  template: `
    <div>
      <h1>Sign In</h1>
      <button type="submit" (click)="signIn()">Sign In</button>
    </div>
  `
})
export class SignInComponent {
  constructor(private authService: AuthService, private router: Router) {}

  signIn(): void {
    // Component logic here
  }
}

// Complete mock classes for actionable example
export class MockAuthService {
  signIn(username: string, password: string): Observable<any> {
    return of({ token: 'mock-token' });
  }
  get isAuthenticated(): boolean { return true; }
}

export class MockRouter {
  navigate(commands: any[]): Promise<boolean> {
    return Promise.resolve(true);
  }
}

describe('SignInComponent', () => {
  let component: SignInComponent;
  let fixture: ComponentFixture<SignInComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SignInComponent],
      providers: [
        { provide: AuthService, useClass: MockAuthService },
        { provide: Router, useClass: MockRouter }
      ]
    });
    fixture = TestBed.createComponent(SignInComponent);
    component = fixture.componentInstance;
  });

  it('SHOULD render component WHEN mounted', () => {
    // when
    fixture.detectChanges();

    // then
    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Sign In');
  });
});
```

### User Interactions
```typescript
// Complete test example within the same describe block as above
it('SHOULD handle click WHEN button is clicked', () => {
  // given
  spyOn(component, 'signIn').and.stub();
  fixture.detectChanges();
  const button = fixture.nativeElement.querySelector('button[type="submit"]');

  // when
  button.click();

  // then
  expect(component.signIn).toHaveBeenCalled();
});
```

### Form Testing
```typescript
// Complete component with form handling for actionable example
@Component({
  selector: 'app-user-form',
  template: `
    <form>
      <input name="username" [(ngModel)]="account.name" />
      <input name="email" [(ngModel)]="account.email" />
    </form>
  `
})
export class UserFormComponent {
  account = { name: '', email: '' };
}

// Complete test example
describe('UserFormComponent', () => {
  let component: UserFormComponent;
  let fixture: ComponentFixture<UserFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserFormComponent],
      imports: [FormsModule] // Required for ngModel
    });
    fixture = TestBed.createComponent(UserFormComponent);
    component = fixture.componentInstance;
  });

  it('SHOULD update input value WHEN user types', () => {
    // given
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[name="username"]');

    // when
    input.value = 'testuser';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    // then
    expect(component.account.name).toBe('testuser');
  });
});
```

## Testing NgRx Store

### Testing Effects
```typescript
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Observable, of } from 'rxjs';
import { cold, hot } from 'jasmine-marbles';
import { createAction, props } from '@ngrx/store';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError } from 'rxjs/operators';
import { Injectable } from '@angular/core';

// Complete definitions for a self-contained, actionable example
export const AuthActions = {
  signIn: createAction('[Auth] Sign In', props<{ credentials: any }>()),
  signInSuccess: createAction('[Auth] Sign In Success', props<{ user: any }>()),
  signInFailure: createAction('[Auth] Sign In Failure', props<{ error: any }>()),
};

@Injectable()
export class AuthService {
  signIn(credentials: any): Observable<any> {
    return of({ id: 1, name: 'Test User' });
  }
}

@Injectable()
export class AuthEffects {
  signIn$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.signIn),
      switchMap(action =>
        this.authService.signIn(action.credentials).pipe(
          map(user => AuthActions.signInSuccess({ user })),
          catchError(error => of(AuthActions.signInFailure({ error })))
        )
      )
    )
  );

  constructor(private actions$: Actions, private authService: AuthService) {}
}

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

### Testing Reducers
```typescript
import { createReducer, on } from '@ngrx/store';

// Complete state interface and reducer definition for actionable example
export interface AuthState {
  user: any;
  loading: boolean;
  error: string | null;
}

export const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.signIn, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AuthActions.signInSuccess, (state, { user }) => ({
    ...state,
    user,
    loading: false,
    error: null,
  })),
  on(AuthActions.signInFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error.message,
  }))
);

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

  it('SHOULD update user state WHEN signInSuccess action is dispatched', () => {
    // given
    const user = { id: 1, name: 'Test User' };
    const action = AuthActions.signInSuccess({ user });

    // when
    const result = authReducer(initialState, action);

    // then
    expect(result.user).toEqual(user);
    expect(result.loading).toBe(false);
    expect(result.error).toBeNull();
  });
});
```

## Mocking Strategies

### Mocking Services
```typescript
export class MockAuthService {
  signIn(username: string, password: string): Observable<any> {
    return of({ token: 'mock-token' });
  }

  signOut(): void {}

  get isAuthenticated(): boolean {
    return true;
  }
}

// Usage in test
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      { provide: AuthService, useClass: MockAuthService }
    ]
  });
});
```

### Mocking Angular Router
```typescript
export class MockRouter {
  navigate(commands: any[]): Promise<boolean> {
    return Promise.resolve(true);
  }
}

// Usage with spies
beforeEach(() => {
  const mockRouter = {
    navigate: jasmine.createSpy('navigate')
  };

  TestBed.configureTestingModule({
    providers: [
      { provide: Router, useValue: mockRouter }
    ]
  });
});
```

### Mocking localStorage
```typescript
beforeEach(() => {
  let store: { [key: string]: string } = {};

  spyOn(localStorage, 'getItem').and.callFake((key: string) => {
    return store[key] || null;
  });

  spyOn(localStorage, 'setItem').and.callFake((key: string, value: string) => {
    store[key] = value;
  });

  spyOn(localStorage, 'removeItem').and.callFake((key: string) => {
    delete store[key];
  });

  spyOn(localStorage, 'clear').and.callFake(() => {
    store = {};
  });
});
```

### Mocking HTTP Requests
```typescript
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [HttpClientTestingModule]
  });
  httpMock = TestBed.inject(HttpTestingController);
});

it('SHOULD make HTTP request WHEN service method is called', () => {
  // given
  const mockData = { id: 1, name: 'Test' };

  // when
  service.getData().subscribe(data => {
    expect(data).toEqual(mockData);
  });

  // then
  const req = httpMock.expectOne('/api/data');
  expect(req.request.method).toBe('GET');
  req.flush(mockData);
});
```

## Common Unit Testing Patterns

### Testing Loading States
```typescript
it('SHOULD set loading to true WHEN request is in progress', () => {
  // given
  component.isLoading = false;
  spyOn(service, 'fetchData').and.returnValue(
    new Observable(observer => {
      setTimeout(() => {
        observer.next({ data: 'test' });
        observer.complete();
      }, 100);
    })
  );

  // when
  component.loadData();

  // then
  expect(component.isLoading).toBe(true);
});
```

### Testing Error Handling
```typescript
it('SHOULD handle errors WHEN API call fails', () => {
  // given
  const errorMessage = 'API failed';
  spyOn(service, 'fetchData').and.returnValue(throwError(() => new Error(errorMessage)));

  // when
  component.loadData();

  // then
  expect(component.errorMessage).toBe(errorMessage);
  expect(component.isLoading).toBe(false);
});
```

### Testing Callbacks
```typescript
it('SHOULD call callback WHEN action succeeds', () => {
  // given
  const onSuccess = jasmine.createSpy('onSuccess');
  const mockData = { id: 1 };
  component.onSuccess = onSuccess;
  spyOn(service, 'fetchData').and.returnValue(of(mockData));

  // when
  component.loadData();

  // then
  expect(onSuccess).toHaveBeenCalledWith(mockData);
});
```

### Testing Component State Updates
```typescript
it('SHOULD update component property WHEN method is called', () => {
  // given
  component.counter = 0;

  // when
  component.increment();

  // then
  expect(component.counter).toBe(1);
});
```

## Unit Test Organization

### Describe Blocks
Group related tests using descriptive `describe` blocks:

```typescript
describe('ComponentName', () => {
  describe('Initialization', () => {
    it('SHOULD initialize with default values WHEN component is created', () => {});
  });

  describe('User Interactions', () => {
    it('SHOULD handle click WHEN button is pressed', () => {});
  });

  describe('Error Handling', () => {
    it('SHOULD display error message WHEN API call fails', () => {});
  });

  describe('Edge Cases', () => {
    it('SHOULD handle empty data WHEN no results are returned', () => {});
  });
});
```

### beforeEach and afterEach
```typescript
describe('TestSuite', () => {
  let component: ComponentName;
  let fixture: ComponentFixture<ComponentName>;
  let mockService: jasmine.SpyObj<ServiceName>;

  beforeEach(() => {
    // Setup before each test
    const spy = jasmine.createSpyObj('ServiceName', ['method1', 'method2']);

    TestBed.configureTestingModule({
      declarations: [ComponentName],
      providers: [
        { provide: ServiceName, useValue: spy }
      ]
    });

    fixture = TestBed.createComponent(ComponentName);
    component = fixture.componentInstance;
    mockService = TestBed.inject(ServiceName) as jasmine.SpyObj<ServiceName>;
  });

  afterEach(() => {
    // Cleanup after each test
    fixture.destroy();
  });
});
```

## Running Unit Tests

### Run All Tests
```bash
ng test
```

### Run Tests Once (No Watch Mode)
```bash
ng test --watch=false
```

### Run with Coverage
```bash
ng test --code-coverage --watch=false
```

### Run Tests in Headless Chrome
```bash
ng test --watch=false --browsers=ChromeHeadless
```

### Run Specific Test File
```bash
ng test --include='**/sign-in.component.spec.ts'
```

### Run Tests Matching Pattern
```bash
ng test --include='**/shared/**/*.spec.ts'
```

## Unit Testing Issues and Solutions

### Issue: Test Timeout
```typescript
// Solution: Increase timeout in karma.conf.js
browserNoActivityTimeout: 180000,
captureTimeout: 180000,

// OR increase timeout for specific test
it('SHOULD handle long operation WHEN processing large data', (done) => {
  // test implementation
  setTimeout(() => {
    expect(result).toBeTruthy();
    done();
  }, 5000);
}, 10000); // 10 second timeout
```

### Issue: Async Operations Not Completing
```typescript
// Solution: Use fakeAsync and tick
import { fakeAsync, tick } from '@angular/core/testing';

it('SHOULD complete async operation WHEN service is called', fakeAsync(() => {
  // given
  spyOn(service, 'asyncMethod').and.returnValue(of('result'));

  // when
  component.callAsyncMethod();
  tick(); // Simulate passage of time

  // then
  expect(component.result).toBe('result');
}));
```

### Issue: Mock Not Working
```typescript
// Solution: Ensure proper spy setup
beforeEach(() => {
  mockService = jasmine.createSpyObj('ServiceName', ['method1', 'method2']);

  TestBed.configureTestingModule({
    providers: [
      { provide: ServiceName, useValue: mockService }
    ]
  });
});
```

## Unit Test Data Helpers

### Create Mock Data
```typescript
const createMockUser = (overrides?: Partial<User>): User => ({
  id: 1,
  name: 'Test User',
  email: 'test@example.com',
  status: 'active',
  // ... default values
  ...overrides,
});

// Usage
const user = createMockUser({ id: 42, name: 'Custom User' });
```

### Test Utilities
```typescript
// Use Angular testing utilities
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
```

## Unit Test Coverage Goals

- **Target**: 40% statements, 40% branches, 40% functions, 40% lines (as configured in karma.conf.js)
- **Minimum**: All new code should have at least 50% coverage
- **Critical Paths**: Authentication, API calls, data mutations should have 80%+ coverage

### Coverage Configuration
Coverage thresholds are configured in `karma.conf.js`:
```javascript
thresholds: {
  statements: 40,
  branches: 40,
  functions: 40,
  lines: 40
}
```

## Unit Testing Quick Reference Templates

### Service Testing Template
```typescript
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

  it('SHOULD initialize with defaults WHEN created', () => {
    expect(service).toBeTruthy();
    expect(service.isAuthenticated).toBe(false);
  });

  it('SHOULD make HTTP request WHEN method is called', () => {
    const mockData = { token: 'abc123' };

    service.signIn('user', 'pass').subscribe(data => {
      expect(data).toEqual(mockData);
    });

    const req = httpMock.expectOne('/api/auth/signin');
    expect(req.request.method).toBe('POST');
    req.flush(mockData);
  });
});
```

### Component Testing Template
```typescript
describe('SignInComponent', () => {
  let component: SignInComponent;
  let fixture: ComponentFixture<SignInComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SignInComponent],
      providers: [
        { provide: AuthService, useClass: MockAuthService }
      ]
    });
    fixture = TestBed.createComponent(SignInComponent);
    component = fixture.componentInstance;
  });

  it('SHOULD render WHEN mounted', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('SHOULD handle interaction WHEN user acts', () => {
    spyOn(component, 'signIn').and.stub();
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button');
    button.click();

    expect(component.signIn).toHaveBeenCalled();
  });
});
```

---

# END-TO-END (E2E) TESTING

**Section Summary**: This section provides complete guidance for implementing end-to-end tests using Playwright to validate full user workflows and application functionality. It includes multi-country testing setup (VN, ID, TH), page object model patterns, API mocking strategies, and comprehensive examples for testing user journeys from start to finish. All code examples are production-ready and include proper async/await patterns, error handling, and cross-browser compatibility configurations.

End-to-end testing in this project uses Playwright to test complete user journeys and interactions across the entire application. This section covers E2E test setup, patterns, and best practices for comprehensive testing scenarios.

## E2E Test Configuration

### Playwright Setup
The project is configured with Playwright for cross-browser E2E testing with support for multiple countries (VN, ID, TH).

### Configuration File
E2E tests are configured in `playwright.config.ts` with different projects for each country environment.

## E2E Test File Organization

### Location
- E2E test files are located in the `e2e/tests` directory
- Use descriptive folder names that match application features
- Test files should have `.spec.ts` extension

### Naming Convention
```
e2e/tests/home/home.spec.ts
e2e/tests/auth/sign-in.spec.ts
e2e/tests/dashboard/dashboard.spec.ts
```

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

### Form Interaction Testing
```typescript
test('SHOULD validate form fields WHEN invalid data is entered', async ({ page }) => {
  // given
  await page.goto('/sign-in');

  // when
  await page.fill('input[name="username"]', 'invalid-email');
  await page.fill('input[name="password"]', '');
  await page.click('button[type="submit"]');

  // then
  await expect(page.locator('.error-message')).toContainText('Please enter a valid email');
  await expect(page.locator('.password-error')).toContainText('Password is required');
});
```

## Running E2E Tests

### Run All E2E Tests
```bash
npm run test:e2e
```

### Run with UI Mode
```bash
npm run test:e2e:ui
```

### Run in Debug Mode
```bash
npm run test:e2e:debug
```

### Run in Headed Mode
```bash
npm run test:e2e:headed
```

### View Test Reports
```bash
npm run test:e2e:report
```

### Generate Test Code
```bash
npm run test:e2e:codegen
```

## Multi-Country E2E Testing

### Country-Specific Test Execution
```bash
# Run tests for Vietnam environment
npm run test:e2e:vn

# Run tests for Indonesia environment
npm run test:e2e:id

# Run tests for Thailand environment
npm run test:e2e:th
```

### Country-Specific Test Configuration
```typescript
// playwright.config.ts configuration for different countries
export default defineConfig({
  projects: [
    {
      name: 'chromium-dev-vn',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4200' // VN dev environment
      },
    },
    {
      name: 'chromium-dev-id',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4300' // ID dev environment
      },
    },
    {
      name: 'chromium-dev-th',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4400' // TH dev environment
      },
    },
  ],
});
```

## E2E Testing Patterns

### Page Object Model
```typescript
// pages/sign-in.page.ts
export class SignInPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/sign-in');
  }

  async fillCredentials(username: string, password: string) {
    await this.page.fill('input[name="username"]', username);
    await this.page.fill('input[name="password"]', password);
  }

  async submit() {
    await this.page.click('button[type="submit"]');
  }

  async expectErrorMessage(message: string) {
    await expect(this.page.locator('.error-message')).toContainText(message);
  }
}

// Usage in test
test('SHOULD show error WHEN invalid credentials are used', async ({ page }) => {
  // given
  const signInPage = new SignInPage(page);

  // when
  await signInPage.goto();
  await signInPage.fillCredentials('invalid@email.com', 'wrongpassword');
  await signInPage.submit();

  // then
  await signInPage.expectErrorMessage('Invalid credentials');
});
```

### API Mocking in E2E Tests
```typescript
test('SHOULD handle API failure WHEN server is unavailable', async ({ page }) => {
  // given
  await page.route('**/api/auth/signin', route => {
    route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Server error' })
    });
  });

  // when
  await page.goto('/sign-in');
  await page.fill('input[name="username"]', 'test@example.com');
  await page.fill('input[name="password"]', 'password');
  await page.click('button[type="submit"]');

  // then
  await expect(page.locator('.error-message')).toContainText('Server error');
});
```

### Responsive Testing
```typescript
test('SHOULD be responsive WHEN viewed on mobile devices', async ({ page }) => {
  // given
  await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE

  // when
  await page.goto('/dashboard');

  // then
  await expect(page.locator('.mobile-menu-toggle')).toBeVisible();
  await expect(page.locator('.desktop-sidebar')).toBeHidden();
});
```

### Cross-Browser Testing
```typescript
// Configure multiple browsers in playwright.config.ts
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
]
```

## E2E Testing Best Practices

### 1. Test User Journeys, Not Individual Components
Focus on complete workflows that users actually perform:
```typescript
test('SHOULD complete publisher onboarding WHEN new user signs up', async ({ page }) => {
  // Complete user journey from sign-up to first dashboard view
});
```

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
// Wait for API call to complete
await page.waitForResponse('**/api/user/profile');

// Wait for element to be visible
await page.waitForSelector('[data-testid="user-dashboard"]');
```

### 4. Clean Test Data
Ensure tests don't interfere with each other:
```typescript
test.beforeEach(async ({ page }) => {
  // Clear cookies and local storage
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
});
```

## E2E Test Maintenance

### Regular Test Review
- Review and update tests when UI changes
- Remove or update tests for deprecated features
- Ensure tests reflect current user workflows

### Performance Considerations
- Keep E2E tests focused on critical paths
- Use unit tests for detailed logic testing
- Run E2E tests in CI/CD pipeline for key branches

### Debugging Failed Tests
```bash
# Run with debug mode
npm run test:e2e:debug

# Generate trace files for failed tests
npx playwright test --trace on

# View trace files
npx playwright show-trace trace.zip
```

## Resources

- [Angular Testing Guide](https://angular.io/guide/testing)
- [Jasmine Documentation](https://jasmine.github.io/api/edge/global)
- [Karma Configuration](https://karma-runner.github.io/latest/config/configuration-file.html)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- Project test examples: `src/test/**/*.spec.ts` (Unit Tests), `e2e/tests/**/*.spec.ts` (E2E Tests)

## Maintenance Checklist

### Unit Testing Maintenance
- Run tests before committing: `ng test --watch=false`
- Update tests when changing functionality
- Add tests for new features
- Keep test coverage above 40% (current threshold)
- Review test failures in CI/CD pipeline

### E2E Testing Maintenance
- Run E2E tests for critical user journeys: `npm run test:e2e`
- Update E2E tests when UI/UX changes
- Test across all supported countries (VN, ID, TH)
- Monitor test execution time and optimize slow tests
- Review and update page object models when needed
