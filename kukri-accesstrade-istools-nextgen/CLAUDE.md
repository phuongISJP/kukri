# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AccessTrade ISTools NextGen is a Next.js 15 application for internal staff tools supporting multi-country operations (ID, VN, TH). The application uses the App Router pattern with TypeScript, Tailwind CSS, and a custom API service layer.

**Node.js Version**: v22.19.0 (see `.nvmrc`)

## Development Commands

### Core Commands
- `npm run dev` - Start development server on port 3800 with Turbopack
- `npm run build` - Build production bundle with Turbopack
- `npm start` - Start production server on port 3900
- `npm run lint` - Run ESLint
- `npm test` - Run Jest test suite
- `npm run test:watch` - Run Jest in watch mode

### Unit Testing (Jest)
- Test files use Jest with React Testing Library
- Tests are located alongside source files with `.test.ts` or `.test.tsx` extensions
- Run specific test: `npm test -- path/to/test.test.ts`
- Test setup file: `jest.setup.js`
- Coverage: `npm test -- --coverage`
- Watch mode: `npm run test:watch`
- CI mode: `npm run test:ci`

### E2E Testing (Playwright)
- E2E tests use Playwright with Page Object Model (POM) pattern
- Test directory: `e2e/` (excluded from Jest via `testPathIgnorePatterns`)
- Run E2E tests: `npm run test:e2e`
- Interactive UI mode: `npm run test:e2e:ui`
- Debug mode: `npm run test:e2e:debug`
- Headed mode: `npm run test:e2e:headed`
- View reports: `npm run test:e2e:report`

**E2E Test Structure (Feature-Based):**
Tests are organized by feature for better maintainability and discoverability:

- `e2e/tests/authentication.spec.ts` (55 tests)
  - Sign-in flows (regular and super sign-in)
  - Sign-out functionality
  - Route protection and middleware
  - Session persistence

- `e2e/tests/cfd.spec.ts` (100 tests)
  - Rule CRUD operations
  - Status management (single & bulk toggle)
  - Filter and search functionality
  - Table interactions (sorting, pagination)
  - Inheritance logic
  - End-to-end workflows

- `e2e/tests/rank-history.spec.ts` (52 tests)
  - Search and filter functionality
  - Form validation
  - Table display and interactions
  - Export functionality

- `e2e/tests/navigation.spec.ts` (8 tests)
  - Sidebar navigation
  - Mobile responsive behavior
  - URL persistence
  - Page titles

- `e2e/tests/user-journeys.spec.ts` (5 tests)
  - Complete end-to-end user workflows
  - Cross-feature integration tests

**Supporting Infrastructure:**
- `e2e/pages/*.page.ts` - Page Object Models for reusability
- `e2e/fixtures/*.fixture.ts` - Test data fixtures (auth, CFD, campaigns)
- `e2e/global-setup.ts` - Pre-authenticates test user and saves state to `e2e/.auth/user.json`
- `e2e/global-teardown.ts` - Cleanup after all tests

**E2E Environment Variables:**
- `NEXT_PUBLIC_TEST_USER_ID` - Test user ID for authentication
- `NEXT_PUBLIC_TEST_USER_PASSWORD` - Test user password
- Set these in `.env.local` for E2E tests to authenticate automatically

**E2E Configuration:**
- Base URL: `http://localhost:3800`
- Automatically starts dev server before tests via `webServer` config
- Screenshots and videos on failure only
- Runs on Chromium by default (other browsers commented out)
- Total test count: 220 tests across all features

## Architecture

### State Management with Redux Toolkit

The application uses **Redux Toolkit (RTK)** with **RTK Query** for centralized state management and API operations:

1. **Store Structure** (`src/store/`):
   - `index.ts` - Redux store configuration with all reducers and middleware
   - `hooks.ts` - Typed Redux hooks (`useAppDispatch`, `useAppSelector`, `useAppStore`)
   - `api/baseQuery.ts` - Custom base query wrapping existing ApiService
   - `features/` - Feature-specific slices organized by domain

2. **API Slices (RTK Query)**:
   - **CFD API** (`src/store/features/cfd/cfdApi.ts`):
     - `getConfigurations` - Fetch all CFD configurations
     - `createConfiguration` - Create with optimistic temp ID
     - `updateConfiguration` - Update with optimistic UI updates
     - `bulkToggleStatus` - Bulk status changes with optimistic updates
     - `toggleSingleStatus` - Single status toggle wrapper

   - **Auth API** (`src/store/features/auth/authApi.ts`):
     - `signIn` - User authentication
     - `signOut` - User sign-out
     - `authenticate` - Token-based authentication
     - `superSignIn` - Super sign-in with encrypted token

   - **Rank History API** (`src/store/features/rankHistory/rankHistoryApi.ts`):
     - `searchRankHistory` - Search publisher rank history
     - `getRankHistoryById` - Get specific rank history entry
     - `exportRankHistory` - Export data to file

3. **Regular Slices**:
   - **Auth Slice** (`src/store/features/auth/authSlice.ts`):
     - Manages authentication state (user, credentials, loading, error)
     - Syncs state with localStorage and cookies for middleware
     - Actions: `setCredentials`, `clearCredentials`, `restoreAuth`, `setLoading`, `setError`

4. **Key Features**:
   - **Optimistic Updates**: Immediate UI updates with automatic rollback on error
   - **Hybrid API Layer**: Uses existing ApiService for interceptors, retry logic, logging
   - **Automatic Cache Invalidation**: Tag-based system for smart cache management
   - **Type-Safe**: Full TypeScript support with typed hooks
   - **Centralized State**: Single source of truth for application state

5. **Usage Pattern**:
   ```tsx
   // Fetching data
   const { data, isLoading, error } = useGetConfigurationsQuery();

   // Mutations with optimistic updates
   const [createConfig] = useCreateConfigurationMutation();
   await createConfig(data).unwrap();

   // Accessing Redux state
   const auth = useAppSelector(state => state.auth);
   const dispatch = useAppDispatch();
   ```

6. **Provider Setup**:
   - `ReduxProvider` wraps the app in `src/app/layout.tsx`
   - Creates new store instance per request (Next.js App Router pattern)
   - Enables `refetchOnFocus` and `refetchOnReconnect` behaviors

For detailed usage examples and best practices, see `src/store/README.md`.

### Multi-Country Environment System

The application uses a layered environment configuration system:

1. **Environment Config** (`src/lib/environment.ts`):
   - Defines `EnvironmentConfig` interface with `apiUrl`, `istoolsUrl`, `countryCode`, `isCountrySelectionEnabled`
   - `currentEnv` object is the single source of truth for environment settings
   - Server-side: Uses `COUNTRY_CODE` env var
   - Client-side: Uses `NEXT_PUBLIC_*` prefixed env vars

2. **API Config** (`src/lib/api-config.ts`):
   - `createApiConfig()` transforms EnvironmentConfig into ApiServiceConfig
   - `getCurrentApiConfig()` returns current environment's API config
   - Configures retry logic, timeouts, logging, caching based on environment

3. **Environment Variables**:
   - `NODE_ENV` - Node environment (development/production)
   - `ENV_TYPE` - Deployment environment (staging/prod/dev)
   - `COUNTRY_CODE` - Server-side country code (ID/VN/TH)
   - `NEXT_PUBLIC_API_URL` - Main API endpoint
   - `NEXT_PUBLIC_ISTOOLS_URL` - ISTools backend endpoint
   - `NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED` - Enable country selection UI
   - `NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE` - Default country for selection
   - `NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY` - AES encryption key for super sign-in
   - `NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV` - AES IV for super sign-in

### Authentication System

Multi-layered authentication architecture:

1. **AuthContext** (`src/contexts/AuthContext.tsx`):
   - React context providing authentication state and methods
   - Uses reducer pattern for state management
   - Syncs auth state between localStorage and cookies
   - Cookies (`accountId`, `userUid`, `secretKey`) enable middleware authentication checks

2. **AuthService** (`src/services/AuthService.ts`):
   - Handles authentication API calls
   - Methods: `signIn()`, `signOut()`, `authenticate()`, `superSignIn()`
   - Manages localStorage persistence

3. **Middleware** (`src/middleware.ts`):
   - Protects `/istools` and `/dashboard` routes
   - Checks authentication via cookies (synced from localStorage by AuthContext)
   - Redirects to `/sign-in` with `returnUrl` query param if not authenticated
   - Root `/` redirects to `/istools`

4. **Authentication Flow**:
   - User signs in → AuthService calls API → AuthContext updates state
   - AuthContext sets both localStorage and cookies
   - Middleware reads cookies to protect routes
   - Client components use `useAuth()` hook

### API Service Architecture

The application uses a sophisticated custom API service instead of Axios:

1. **ApiService** (`src/services/ApiService.ts`):
   - Main service class implementing all HTTP methods (get, post, put, patch, delete)
   - Built-in retry logic with exponential backoff
   - Request/response interceptor system
   - Correlation ID tracking for request tracing
   - Built-in caching for GET requests
   - Comprehensive error handling with ApiError class

2. **Supporting Modules**:
   - `src/lib/api-cache.ts` - In-memory caching layer
   - `src/lib/api-error.ts` - ApiError class with retry logic
   - `src/lib/api-logger.ts` - Request/response logging
   - `src/lib/api-interceptors.ts` - Interceptor management
   - `src/lib/api-instance.ts` - Singleton API instance (`getApiService()`)

3. **Usage Pattern**:
   - Custom hooks (`useApi.ts`, `useCampaigns.ts`, etc.) wrap ApiService
   - Hooks manage loading states, error handling, and data transformation
   - Services use ApiService directly for authentication and business logic
   - Access singleton via `getApiService()` from `@/lib/api-instance`

### Type System

TypeScript types are organized by domain:

- `src/types/api.ts` - API service configuration and request/response types
- `src/types/auth.ts` - Authentication state, credentials, user types
- `src/types/campaign.ts` - Campaign data structures
- `src/types/publisher.ts` - Publisher data structures
- `src/types/publisher-rank.ts` - Publisher ranking types
- `src/types/cfd.ts` - Click Flood Detection types
- `src/types/select.ts` - Select component option types

### Component Architecture

1. **App Router Structure** (`src/app/`):
   - Root layout (`layout.tsx`) wraps app with AuthProvider
   - ISTools layout (`istools/layout.tsx`) provides sidebar navigation
   - Pages use client components for interactivity
   - Pages: `/istools`, `/istools/rank-history-report`, `/istools/click-flood-detection`

2. **Component Organization**:
   - `src/components/ui/` - Reusable UI components (buttons, inputs, tables)
   - `src/components/ui/tailwind/` - Tailwind-styled components (Form, Panel, LoadingSpinner)
   - `src/components/auth/` - Authentication components (SignInForm, AuthGuard, AuthSync)
   - `src/components/layout/` - Layout components (SidebarLayout)
   - `src/components/[feature]/` - Feature-specific components (rank-history-report, click-flood-detection)

3. **Key Components**:
   - `ClientOnly.tsx` - Wrapper for client-only rendering
   - `AuthSync.tsx` - Syncs localStorage to cookies on mount
   - `SidebarLayout.tsx` - Main application layout with collapsible sidebar

### Custom Hooks

- `useAuth()` - Access authentication context
- `useApi()` - Generic API request hook with loading/error states
- `useCampaigns()` - Fetch campaign data
- `useRankHistoryData()` - Publisher rank history data
- `useCFDRules()` - Click Flood Detection rules
- `useCFDData()` - ⚠️ Deprecated - Click Flood Detection data (use RTK Query hooks instead)
- `useSelect()` - Generic select state management

### Services Layer

- `AuthService.ts` - Authentication API calls and localStorage management
- `ApiService.ts` - Core HTTP client with interceptors and retry logic
- `JwtService.ts` - JWT token generation and validation
- `CryptoService.ts` - Encryption/decryption utilities
- `StringService.ts` - String manipulation utilities (UUID generation)

## Path Aliases

TypeScript paths are configured with `@/` prefix:
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/hooks` → `src/hooks`
- `@/types` → `src/types`
- `@/contexts` → `src/contexts`
- `@/services` → `src/services`
- `@/utils` → `src/utils`
- `@/constants` → `src/constants`

## Styling

- **Tailwind CSS** for utility-first styling
- **Global styles**: `src/app/globals.css`
- **Component library**: Radix UI for accessible primitives
- **Icons**: Lucide React
- **Utility**: `clsx` and `tailwind-merge` via `src/lib/utils.ts` for conditional classes

## Important Implementation Notes

### Adding New API Endpoints

1. Define TypeScript types in `src/types/`
2. Create a custom hook in `src/hooks/` using `useApi()` or ApiService directly
3. Handle loading, error, and success states
4. Use the hook in components

### Mock API Support with Apidog Integration

The application includes comprehensive mock API support designed for seamless Apidog integration. Mock functionality allows developers to work with realistic API responses without relying on backend services.

#### Environment Configuration

Mock API is configured via environment variables:

```bash
# Mock API URL (Apidog endpoint)
NEXT_PUBLIC_MOCK_API_URL=https://mock.apidog.com/m1/1087940-1086149-914196

# Artificial delay in milliseconds (simulates network latency)
NEXT_PUBLIC_MOCK_DELAY=1000

# Comma-separated list of endpoints to mock (per-endpoint control)
NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns,/api/users,/api/reports

# Error simulation rate (0-100%, for testing error handling)
NEXT_PUBLIC_MOCK_ERROR_RATE=10
```

#### Usage Patterns

**1. Direct Mock API Calls**
```typescript
// Basic mock calls (already available)
const campaigns = await apiService.getMock<Campaign[]>('/api/campaigns');
const result = await apiService.postMock<Campaign>('/api/campaigns', campaignData);
```

**2. Enhanced Mock with Delay and Error Simulation**
```typescript
// Mock with artificial delay for realistic simulation
const campaigns = await apiService.getMockWithDelay<Campaign[]>('/api/campaigns', { mockDelay: 2000 });

// Mock with 10% chance of simulated error (configured globally)
const result = await apiService.postMockWithDelay<Campaign>('/api/campaigns', data, { mockDelay: 1500 });
```

**3. Smart Auto-Switching (Recommended)**
```typescript
// Automatically switches between mock and real API based on configuration
const campaigns = await apiService.getWithOverride<Campaign[]>('/api/campaigns');
const result = await apiService.postWithOverride<Campaign>('/api/campaigns', data);

// Universal smart request method
const response = await apiService.requestWithOverride<Campaign[]>({
  method: 'GET',
  url: '/api/campaigns'
});
```

**4. React Hook Integration**
```typescript
import { useApi, useSmartApi, useMockApi } from '@/hooks/useApi';

// Standard API call (uses smart override)
const { data, loading, error } = useSmartApi<Campaign[]>({
  url: '/api/campaigns'
});

// Force mock API usage
const { data, loading, error } = useMockApi<Campaign[]>({
  url: '/api/campaigns'
}, { mockDelay: 1000 });

// Advanced configuration with mock options
const { data, loading, error } = useApiWithMock<Campaign[]>({
  url: '/api/campaigns'
}, {
  useMock: true,
  mockDelay: 1500,
  onError: (error) => console.error('API Error:', error)
});
```

#### Per-Endpoint Mock Control

Configure specific endpoints to use mock API:

```typescript
// In your .env.local
NEXT_PUBLIC_MOCK_ENDPOINTS=/api/campaigns,/api/users,/api/reports

// Now only these endpoints will use mock API when using smart methods
const campaigns = await apiService.getWithOverride<Campaign[]>('/api/campaigns'); // Uses mock
const settings = await apiService.getWithOverride<Settings>('/api/settings'); // Uses real API
```

#### Mock Features

**✅ Realistic Simulation**
- Configurable artificial delay with random variation (±25%)
- Error rate simulation (configurable 0-100%)
- Realistic HTTP status codes and error messages

**✅ Per-Endpoint Control**
- Mock only specific endpoints or all endpoints
- Environment-based configuration
- Runtime switching capability

**✅ Type Safety**
- Full TypeScript support maintained
- Same interfaces as real API methods
- Compile-time type checking

**✅ Advanced Features**
- Retry logic works with mock APIs
- Caching and interceptors supported
- Error handling and correlation IDs

**✅ Zero Breaking Changes**
- Existing code continues to work unchanged
- Opt-in functionality only
- Backward compatible

#### Apidog Integration

The system is designed to work seamlessly with Apidog mock APIs:

1. **Setup your Apidog project** and configure mock endpoints
2. **Get your Apidog mock URL** (format: `https://mock.apidog.com/m1/{project-id}`)
3. **Configure environment variable** `NEXT_PUBLIC_MOCK_API_URL`
4. **Start using mock methods** or smart override functionality

#### Error Simulation

Test error handling with realistic error responses:

```typescript
// Set 10% error rate in environment
NEXT_PUBLIC_MOCK_ERROR_RATE=10

// Or simulate errors programmatically
import { shouldSimulateError, getSimulatedErrorStatus } from '@/utils/mock.utils';

if (shouldSimulateError()) {
  const errorStatus = getSimulatedErrorStatus('/api/campaigns');
  // Returns realistic HTTP error codes (404, 500, 503, etc.)
}
```

#### Mock Helper Utilities

Access advanced mock functionality:

```typescript
import {
  shouldUseMock,
  applyMockDelay,
  isMockEnabled,
  getMockEndpointsList
} from '@/utils/mock.utils';

// Check if endpoint should use mock
if (shouldUseMock('/api/campaigns')) {
  await applyMockDelay(1000); // Apply 1-second delay
}

// Check if mock is properly configured
if (isMockEnabled()) {
  console.log('Mock endpoints:', getMockEndpointsList());
}
```

#### Production Safety

Mock functionality is automatically disabled in production:
- Mock methods throw clear errors if `NEXT_PUBLIC_MOCK_API_URL` is not set
- Smart override methods prefer real API in production
- Environment-based switching prevents accidental mock usage in production

#### Best Practices

1. **Use Smart Override Methods** - `getWithOverride()`, `postWithOverride()`, etc. for automatic switching
2. **Configure Per-Endpoint Mocking** - Use `NEXT_PUBLIC_MOCK_ENDPOINTS` to mock only necessary APIs
3. **Set Realistic Delays** - Use `NEXT_PUBLIC_MOCK_DELAY=1000` for 1-second average delay
4. **Test Error Scenarios** - Configure `NEXT_PUBLIC_MOCK_ERROR_RATE=10` for 10% error rate
5. **Use React Hooks** - `useSmartApi()` for components, `useMockApi()` for forced mock usage

### Adding New Pages

1. Create page in `src/app/istools/[feature]/page.tsx`
2. Add route to sidebar in `src/components/layout/SidebarLayout.tsx`
3. Protected routes are automatically handled by middleware
4. Use `'use client'` directive if page needs client-side interactivity

### Authentication Patterns

- Client components: Use `useAuth()` hook to access auth state
- Server components: Cannot access auth context (use cookies or pass data as props)
- Protected routes: Middleware automatically handles redirects
- API calls: ApiService automatically adds auth headers via interceptors

### Environment-Specific Code

Always use `currentEnv` from `@/lib/environment` instead of accessing `process.env` directly:

```typescript
import { currentEnv } from '@/lib/environment';

// Good
const apiUrl = currentEnv.apiUrl;

// Avoid
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
```

### Testing Patterns

**Unit Testing:**
- Use `@testing-library/react` for component tests
- Use `@testing-library/jest-dom` for matchers
- Mock API calls using Jest mocks or MSW (Mock Service Worker)
- Use `data-testid` attributes via `testId()` utility from `@/utils/testId.ts`

**Coverage Thresholds:**
- Global minimum: 70% lines, 70% statements, 60% branches, 65% functions
- Services (`src/services/**`): 80% lines, 75% branches, 80% functions
- Lib utilities (`src/lib/**`): 80% lines, 75% branches, 80% functions
- Utils (`src/utils/**`): 70% lines, 65% branches, 70% functions

**E2E Testing:**
- Use Page Object Model (POM) pattern for reusability and maintainability
- Page objects in `e2e/pages/` encapsulate selectors and interactions
- Use fixtures (`e2e/fixtures/`) for test data
- Leverage `data-testid` attributes for stable selectors
- Tests are organized by priority (high-priority/ vs medium-priority/)
- Authentication state is pre-configured via global-setup for faster test execution

## Code Quality

- **ESLint**: Next.js recommended configuration with TypeScript support
- **TypeScript**: Strict mode enabled
- **Naming**: camelCase for variables/functions, PascalCase for components/types
- **File naming**: PascalCase for components (`.tsx`), camelCase for utilities (`.ts`)

## Deployment

- **Output**: Standalone mode enabled in `next.config.js`
- **Build**: `npm run build` creates optimized production build
- **Image optimization**: Configured for AccessTrade domains (*.accesstrade.vn, *.accesstrade.co.id, *.accesstrade.co.th)
- **Ports**: Development (3800), Production (3900)

## Current Features

1. **Rank History Report** - Publisher ranking history analysis
2. **Click Flood Detection** - Fraud detection and rule management with full CRUD operations
3. **Multi-country Support** - Switchable country selection (ID/VN/TH)
4. **Authentication** - Super sign-in with AES encryption

## Click Flood Detection (CFD) Feature

### API Endpoints

The CFD feature integrates with the following API endpoints:

```typescript
// Fetch all CFD rules
GET /api/click-flood-detection/rules
Response: { data: CFDRule[] }

// Create new CFD rule
POST /api/click-flood-detection/rules
Body: Partial<CFDRule>
Response: { data: CFDRule, message: string }

// Update existing CFD rule
PUT /api/click-flood-detection/rules/:id
Body: Partial<CFDRule>
Response: { data: CFDRule, message: string }

// Toggle single rule status
PATCH /api/click-flood-detection/rules/:id/status
Body: { status: boolean }
Response: { data: { id: number, status: boolean }, message: string }

// Bulk toggle status
PATCH /api/click-flood-detection/rules/bulk/status
Body: { ruleIds: number[], status: boolean }
Response: { data: { updated: number }, message: string }
```

### CFD State Management (Redux Toolkit Query)

**cfdApi** (`src/store/features/cfd/cfdApi.ts`) - RTK Query API slice:
- `useGetConfigurationsQuery()` - Fetch all CFD configurations with automatic caching
- `useCreateConfigurationMutation()` - Create new configuration with optimistic updates
- `useUpdateConfigurationMutation()` - Update existing configuration with optimistic updates
- `useBulkToggleStatusMutation()` - Bulk status toggle with optimistic updates
- `useToggleSingleStatusMutation()` - Single status toggle (wrapper around bulk)

**Key Features**:
- **Automatic Caching**: RTK Query manages cache automatically with tag-based invalidation
- **Optimistic Updates**: UI updates immediately before API confirmation, auto-rollback on error
- **Retry Prevention**: Create, update, and bulk operations have `retries: 0` to prevent duplicates
- **Type Safety**: Full TypeScript support with typed hooks
- **Loading States**: Automatic loading state management via `isLoading` flags

**Legacy Hooks (Deprecated)**:
- `useCFDData()` - ⚠️ Deprecated, use RTK Query hooks instead
- `useCFDConfigurationsApi()` - ⚠️ Deprecated, use RTK Query mutations instead
- These hooks remain for backward compatibility but should not be used in new code

### Important Notes

- **No Delete Functionality**: CFD rules cannot be deleted, only enabled/disabled via status toggle
- **Mobile Responsive**: All CFD components are fully responsive (320px+)
- **Optimistic Updates**: Status changes update UI immediately before API confirmation
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Loading indicators during all API operations

### CFD Components

- `CFDRuleFormModal` - Multi-step wizard for creating/editing rules with draft autosave
- `CFDFilterPanel` - Mobile-responsive filter panel for searching rules
- `CFDDataTable` - Responsive table with sorting, selection, and status toggle
- `BulkActionsPanel` - Mobile-optimized bulk enable/disable actions (no delete)
- `ClickFloodDetectionClient` - Main client component orchestrating all CFD functionality
