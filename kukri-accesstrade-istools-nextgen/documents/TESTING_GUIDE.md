# Testing Guide for ISTools NextGen

## Overview
This guide documents the testing patterns, best practices, and conventions established for the ISTools NextGen project.

## ⚠️ MANDATORY TESTING STANDARDS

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
it('should [behavior] when [condition]', () => {
  // given - Setup/arrange phase (test data, mocks, initial state)
  const mockData = { id: 1, name: 'Test User' };
  const mockService = jest.fn().mockResolvedValue(mockData);

  // when - Action/act phase (the behavior being tested)
  const result = await getUserData(validId);

  // then - Assertion/assert phase (verification of expected outcomes)
  expect(result).toEqual(mockData);
  expect(mockService).toHaveBeenCalledWith(validId);
});
```

**Phase Descriptions:**
- **`// given`**: Setup test data, configure mocks, establish initial state
- **`// when`**: Execute the specific action or behavior being tested
- **`// then`**: Assert expected outcomes and verify side effects

**Note**: These standards are mandatory for ALL tests in the project to ensure consistency and readability across the codebase.

## Test File Organization

### Location
- Place test files alongside source files
- Use `.test.ts` extension for TypeScript tests
- Use `.test.tsx` extension for React component/hook tests

### Naming Convention
```
src/hooks/useApi.ts → src/hooks/useApi.test.ts
src/contexts/AuthContext.tsx → src/contexts/AuthContext.test.tsx
src/components/auth/SignInForm.tsx → src/components/auth/SignInForm.test.tsx
```

## Test Structure

### File Header
```typescript
/**
 * [ComponentName] Tests
 * Brief description of what is being tested
 */

import { renderHook, act } from '@testing-library/react';
import { ComponentToTest } from './ComponentToTest';

// Mock dependencies
jest.mock('@/services/ServiceName');
```

### Test Naming Pattern
Use the **SHOULD-WHEN** pattern:

```typescript
describe('FeatureName', () => {
  it('SHOULD [expected behavior] WHEN [condition]', () => {
    // given - Setup and arrange
    // when - Execute action
    // then - Assert expectations
  });
});
```

**Examples:**
```typescript
it('SHOULD return null WHEN user is not authenticated', () => {});
it('SHOULD update state WHEN value changes', () => {});
it('SHOULD throw error WHEN invalid data is provided', () => {});
```

## Testing React Hooks

### Basic Hook Test
```typescript
import { renderHook, act } from '@testing-library/react';

it('SHOULD initialize with default values WHEN hook is created', () => {
  // when
  const { result } = renderHook(() => useCustomHook());

  // then
  expect(result.current.value).toBe(defaultValue);
});
```

### Hook with Async Operations
```typescript
it('SHOULD fetch data WHEN execute is called', async () => {
  // given
  const mockData = { id: 1, name: 'Test' };
  mockApiService.get.mockResolvedValue({ data: mockData });

  const { result } = renderHook(() => useCustomHook());

  // when
  await act(async () => {
    await result.current.execute();
  });

  // then
  expect(result.current.data).toEqual(mockData);
  expect(result.current.loading).toBe(false);
});
```

### Hook with State Updates
```typescript
it('SHOULD update state WHEN setValue is called', () => {
  // given
  const { result } = renderHook(() => useCustomHook());

  // when
  act(() => {
    result.current.setValue('new value');
  });

  // then
  expect(result.current.value).toBe('new value');
});
```

## Testing React Components

### Basic Component Rendering
```typescript
import { render, screen } from '@testing-library/react';

it('SHOULD render component WHEN mounted', () => {
  // when
  render(<Component />);

  // then
  expect(screen.getByText('Expected Text')).toBeInTheDocument();
});
```

### User Interactions
```typescript
import { fireEvent } from '@testing-library/react';

it('SHOULD handle click WHEN button is clicked', () => {
  // given
  const onClick = jest.fn();
  render(<Button onClick={onClick} />);
  const button = screen.getByRole('button');

  // when
  fireEvent.click(button);

  // then
  expect(onClick).toHaveBeenCalled();
});
```

### Form Testing
```typescript
it('SHOULD update input value WHEN user types', () => {
  // given
  render(<Form />);
  const input = screen.getByLabelText('Name') as HTMLInputElement;

  // when
  fireEvent.change(input, { target: { value: 'John' } });

  // then
  expect(input.value).toBe('John');
});
```

## Testing Contexts

### Context Provider Testing
```typescript
const createWrapper = (props?: Partial<ProviderProps>) => {
  return ({ children }: { children: React.ReactNode }) => (
    <Provider {...props}>{children}</Provider>
  );
};

it('SHOULD provide context value WHEN used within provider', () => {
  // when
  const { result } = renderHook(() => useContext(MyContext), {
    wrapper: createWrapper(),
  });

  // then
  expect(result.current).toBeDefined();
});

it('SHOULD throw error WHEN used outside provider', () => {
  // given
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

  // when/then
  expect(() => {
    renderHook(() => useContext(MyContext));
  }).toThrow('must be used within a Provider');

  consoleError.mockRestore();
});
```

## Mocking Strategies

### Mocking Services
```typescript
jest.mock('@/services/ApiService');

const mockApiService = {
  get: jest.fn(),
  post: jest.fn(),
  // ... other methods
};

beforeEach(() => {
  jest.clearAllMocks();
  mockGetApiService.mockReturnValue(mockApiService as any);
});
```

### Mocking Next.js Router
```typescript
const mockPush = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
}));
```

### Mocking localStorage
```typescript
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

beforeEach(() => {
  localStorageMock.clear();
});
```

### Mocking Timers
```typescript
beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

it('SHOULD autosave after delay WHEN data changes', () => {
  // given
  const { result } = renderHook(() => useForm());

  // when
  act(() => {
    result.current.setValue('new value');
    jest.advanceTimersByTime(2000);
  });

  // then
  expect(localStorage.getItem('draft')).toBeTruthy();
});
```

## Common Test Patterns

### Testing Loading States
```typescript
it('SHOULD set loading to true WHEN request is in progress', async () => {
  // given
  mockService.fetch.mockImplementation(
    () => new Promise(resolve => setTimeout(resolve, 100))
  );

  const { result } = renderHook(() => useHook());

  // when
  act(() => {
    result.current.execute();
  });

  // then
  expect(result.current.loading).toBe(true);

  await waitFor(() => expect(result.current.loading).toBe(false));
});
```

### Testing Error Handling
```typescript
it('SHOULD handle errors WHEN API call fails', async () => {
  // given
  const errorMessage = 'API failed';
  mockService.fetch.mockRejectedValue(new Error(errorMessage));

  const { result } = renderHook(() => useHook());

  // when/then
  await expect(act(async () => {
    await result.current.execute();
  })).rejects.toThrow(errorMessage);
});
```

### Testing Callbacks
```typescript
it('SHOULD call callback WHEN action succeeds', async () => {
  // given
  const onSuccess = jest.fn();
  const mockData = { id: 1 };
  mockService.fetch.mockResolvedValue({ data: mockData });

  const { result } = renderHook(() => useHook({ onSuccess }));

  // when
  await act(async () => {
    await result.current.execute();
  });

  // then
  expect(onSuccess).toHaveBeenCalledWith(mockData);
});
```

### Testing State Updates
```typescript
it('SHOULD update state WHEN setter is called', () => {
  // given
  const { result } = renderHook(() => useState(0));

  // when
  act(() => {
    result.current[1](5);
  });

  // then
  expect(result.current[0]).toBe(5);
});
```

## Test Organization

### Describe Blocks
Group related tests using descriptive `describe` blocks:

```typescript
describe('ComponentName', () => {
  describe('Initialization', () => {
    it('SHOULD ...');
  });

  describe('User Interactions', () => {
    it('SHOULD ...');
  });

  describe('Error Handling', () => {
    it('SHOULD ...');
  });

  describe('Edge Cases', () => {
    it('SHOULD ...');
  });
});
```

### beforeEach and afterEach
```typescript
describe('TestSuite', () => {
  beforeEach(() => {
    // Setup before each test
    jest.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    // Cleanup after each test
    jest.clearAllTimers();
  });
});
```

## Coverage Best Practices

### Aim for Comprehensive Coverage
- **Statements**: Test all code paths
- **Branches**: Test all conditional branches (if/else, switch, ternary)
- **Functions**: Test all functions and methods
- **Lines**: Execute all lines of code

### Focus Areas
1. **Happy Path**: Test expected behavior
2. **Error Cases**: Test failure scenarios
3. **Edge Cases**: Test boundary conditions
4. **Integration**: Test component interactions

### Branch Coverage Examples
```typescript
// Test both branches of conditional
if (condition) {
  // Test when condition is true
} else {
  // Test when condition is false
}

// Example tests:
it('SHOULD execute if block WHEN condition is true', () => {});
it('SHOULD execute else block WHEN condition is false', () => {});
```

## Accessibility Testing

```typescript
it('SHOULD have proper labels WHEN form is rendered', () => {
  // when
  render(<Form />);

  // then
  expect(screen.getByLabelText('Username')).toBeInTheDocument();
  expect(screen.getByLabelText('Password')).toBeInTheDocument();
});

it('SHOULD have submit button type WHEN form has submit button', () => {
  // when
  render(<Form />);
  const button = screen.getByRole('button', { name: /submit/i });

  // then
  expect(button).toHaveAttribute('type', 'submit');
});
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Test File
```bash
npm test -- path/to/file.test.ts
```

### Run with Coverage
```bash
npm test -- --coverage
```

### Run in Watch Mode
```bash
npm run test:watch
```

### Run Tests Matching Pattern
```bash
npm test -- --testPathPattern='hooks'
```

## Common Issues and Solutions

### Issue: Test Timeout
```typescript
// Solution: Increase timeout or use fake timers
jest.setTimeout(10000);

// OR
beforeEach(() => {
  jest.useFakeTimers();
});
```

### Issue: Async State Updates
```typescript
// Solution: Use waitFor
await waitFor(() => {
  expect(result.current.data).toBeDefined();
});
```

### Issue: Mock Not Working
```typescript
// Solution: Clear mocks and reset modules
beforeEach(() => {
  jest.clearAllMocks();
  jest.resetModules();
});
```

## Test Data Helpers

### Create Mock Data
```typescript
const createMockRule = (overrides?: Partial<CFDRule>): CFDRule => ({
  id: 1,
  config_level: 'GLOBAL',
  threshold_minute: 10,
  // ... default values
  ...overrides,
});

// Usage
const rule = createMockRule({ id: 42, threshold_minute: 50 });
```

### Test Utilities
```typescript
// Use existing test utilities
import { render, screen } from '@testing-library/react';
import { renderHook, act, waitFor } from '@testing-library/react';
import { getTestId } from '@/utils/testId';
```

## Code Coverage Goals

- **Target**: 70% statements, 60% branches, 65% functions, 70% lines
- **Minimum**: All new code should have at least 80% coverage
- **Critical Paths**: Authentication, API calls, data mutations should have 95%+ coverage

## Quick Reference

### Hook Testing Template
```typescript
describe('useCustomHook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('SHOULD initialize with defaults WHEN created', () => {
    const { result } = renderHook(() => useCustomHook());
    expect(result.current.value).toBe(defaultValue);
  });

  it('SHOULD update state WHEN action is called', () => {
    const { result } = renderHook(() => useCustomHook());
    act(() => {
      result.current.action();
    });
    expect(result.current.value).toBe(newValue);
  });
});
```

### Component Testing Template
```typescript
describe('Component', () => {
  it('SHOULD render WHEN mounted', () => {
    render(<Component />);
    expect(screen.getByText('Expected')).toBeInTheDocument();
  });

  it('SHOULD handle interaction WHEN user acts', () => {
    render(<Component />);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Result')).toBeInTheDocument();
  });
});
```

## Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- Project test examples: `src/hooks/*.test.ts`, `src/contexts/*.test.tsx`

## Maintenance

- Run tests before committing: `npm test`
- Update tests when changing functionality
- Add tests for new features
- Keep test coverage above 70%
- Review test failures in CI/CD pipeline
