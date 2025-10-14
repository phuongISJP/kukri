# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AccessTrade ISTools NextGen is a Next.js 15 application for internal staff tools supporting multi-country operations (ID, VN, TH). The application uses the App Router pattern with TypeScript, Tailwind CSS, and a custom API service layer.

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
- `TEST_USER_ID` - Test user ID for authentication
- `TEST_USER_PASSWORD` - Test user password
- Set these in `.env.local` for E2E tests to authenticate automatically

**E2E Configuration:**
- Base URL: `http://localhost:3800`
- Automatically starts dev server before tests via `webServer` config
- Screenshots and videos on failure only
- Runs on Chromium by default (other browsers commented out)
- Total test count: 220 tests across all features

## Architecture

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
   - `src/lib/api-instance.ts` - Singleton API instance

3. **Usage Pattern**:
   - Custom hooks (`useApi.ts`, `useCampaigns.ts`, etc.) wrap ApiService
   - Hooks manage loading states, error handling, and data transformation
   - Services use ApiService directly for authentication and business logic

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
- `useCFDData()` - Click Flood Detection data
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
- Mock API calls using Jest mocks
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

### CFD Services and Hooks

**CFDService** (`src/services/CFDService.ts`):
- `fetchRules()` - Fetch all CFD rules
- `createRule(data)` - Create new rule
- `updateRule(id, data)` - Update existing rule
- `toggleRuleStatus(id, status)` - Toggle single rule status
- `bulkToggleStatus(ruleIds, status)` - Bulk toggle status

**useCFDRulesApi** (`src/hooks/useCFDRulesApi.ts`):
- Custom React hook wrapping CFDService
- Provides loading states and error handling
- Supports optimistic updates

**useCFDData** (`src/hooks/useCFDData.ts`):
- Manages CFD rules data with inheritance calculation
- Integrates with CFDService for API calls
- Provides `refresh()`, `updateRule()`, and `bulkAction()` methods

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
