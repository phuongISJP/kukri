# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The Kukri AccessTrade Publisher Dashboard is an Angular 14 application that provides affiliate marketing tools for publishers across multiple regions (Vietnam, Indonesia, Thailand). The application supports real-time reporting, campaign management, conversion tracking, and payment processing for publishers in the AccessTrade affiliate network.

## Development Commands

### Starting the Development Server

The application is multi-region, with each region running on a different port:

```bash
# Vietnam (port 4200)
npm run "start VN dev"

# Indonesia (port 4300)
npm run "start ID dev"

# Thailand (port 4400)
npm run "start TH dev"
```

For staging environments:
```bash
npm run "start VN staging"  # port 4201
npm run "start ID staging"  # port 4301
npm run "start TH staging"  # port 4401
```

### Building

```bash
# Staging builds
npm run build.staging.vn
npm run build.staging.id
npm run build.staging.th

# Production builds
npm run build.production.vn
npm run build.production.id
npm run build.production.th
```

### Testing

```bash
# Unit tests (Karma + Jasmine)
npm test              # Watch mode
npm run test.once     # Run once in headless Chrome
npm run test.coverage # Generate coverage report

# E2E tests (Playwright)
npm run test:e2e           # Run all E2E tests
npm run test:e2e:ui        # Run with Playwright UI
npm run test:e2e:debug     # Run in debug mode
npm run test:e2e:headed    # Run with visible browser
npm run test:e2e:vn        # Run tests for Vietnam region
npm run test:e2e:id        # Run tests for Indonesia region
npm run test:e2e:th        # Run tests for Thailand region
```

Coverage thresholds are set to 40% for statements, branches, functions, and lines.

### Linting

```bash
npm run lint
```

## Architecture

### State Management (NgRx)

The application uses NgRx for centralized state management with a structured store pattern:

**Store Structure:**
- `src/app/store/states/` - State interfaces defining the shape of each slice
- `src/app/store/actions/` - Action creators for dispatching events
- `src/app/store/reducers/` - Pure functions handling state transitions
- `src/app/store/effects/` - Side effects for async operations (API calls)
- `src/app/store/selectors/` - Memoized state selection functions

**Main State Slices:**
- `devices` - Device-related data (desktop, mobile, tablet)
- `account` - Publisher account information
- `properties` - Publisher sites/properties
- `country` - Country-specific data and settings
- `report` - Reporting data (conversions, clicks, revenue)
- `campaigns` - Campaign data and status
- `filterPreferences` - User filter preferences for reports

The root state is defined in `src/app/store/app.state.ts` and combined in `src/app/store/app.reducer.ts`.

### Service Layer Organization

Services are organized by domain in `src/app/shared/services/`:

**Common Services** (`common/`):
- `api.service.ts` - HTTP client wrapper with JWT authentication and error handling using correlation IDs
- `auth.service.ts` - Authentication and session management
- `local-storage.service.ts` - Browser storage abstraction
- `localization.service.ts` - Multi-language support (works with ngx-translate)
- `date-range-picker.service.ts` - Date range selection utilities
- `crypto.service.ts` - Cryptographic operations
- `jwt.service.ts` - JWT token generation and validation
- `guard.service.ts` - Route protection

**Domain Services:**
- `account-settings/` - Publisher account, bank accounts, sites management
- `campaigns/` - Campaign operations and creative management
- `reports/` - Report generation and filter preferences
- `payments/` - Payment processing and invoices
- `alerts/` - Alert/notification system
- `notification.service.ts` - Toast notifications (uses ngx-toastr)

### Multi-Region Configuration

Each region has separate environment files in `src/environments/`:
- `environment.dev.{vn|id|th}.ts` - Development
- `environment.staging.{vn|id|th}.ts` - Staging
- `environment.prod.{vn|id|th}.ts` - Production

Environment configuration includes:
- API URLs (production and mock)
- Country code
- Feature flags (bank passbook, ID card, VAT, chat, tools menu)
- Google Analytics/Tag Manager IDs
- Regional settings and available languages
- External service links (influencer dashboard, bonus pages)

Angular's file replacement mechanism swaps `environment.ts` at build time based on the configuration.

### Routing Structure

The application uses hash-based routing with the following hierarchy:

```
/ (redirects to dashboard)
├── sign-in/
├── sign-up/
├── account-activation/
├── brand-bidding-keywords/
└── dashboard/
    ├── (protected by GuardService)
    ├── sites/
    │   ├── campaigns/
    │   ├── reports/ (daily, monthly, campaign, creative, device, conversion, sub-id)
    │   ├── creatives/
    │   ├── ai-optimizer/
    │   ├── custom-creative/
    │   └── smart-link-tag/
    ├── account-settings/
    │   ├── publisher-account/
    │   ├── bank-account/
    │   └── sites/
    ├── payments/
    ├── referral/
    ├── support/
    ├── faq/
    ├── about-us/
    ├── notification-listing/
    └── quick-questions/
```

Routes are defined in separate `.routes.ts` files per feature module and composed in `app.routes.ts`.

### Module Structure

The application uses Angular's modular architecture with lazy-loaded feature modules. Each major feature has its own module, following the pattern:
- `*.module.ts` - NgModule definition with imports/declarations
- `*.routes.ts` - Route configuration
- `*.component.ts/html/scss` - Component files

Shared components live in `src/app/shared/components/` and include reusable UI elements like:
- Pagination components (`pagination`, `at-pagination`, `custom-pagination`)
- Search components (`campaigns-search`, `conversion-report-search`, `search-checkbox`, `search-radio`)
- Filter components (`filter-tabs`, `quick-date-range-selector`, `multi-selector`, `single-selector`)
- Dialog/modal components (various mobile dialogs for responsive design)
- Tutorial system (`tutorial-base`, `tutorial-overlay`, `tutorial-tooltip`)

### Internationalization

The app uses `@ngx-translate` with JSON translation files in `src/assets/i18n/`:
- `en.json` - English
- `vi.json` - Vietnamese
- `id.json` - Indonesian
- `th.json` - Thai
- `ja.json` - Japanese
- `zh.json` - Chinese

Translation loader is configured in `app.module.ts` to load from `/assets/i18n/{lang}.json`.

## Key Patterns and Conventions

### API Communication

All API calls should go through `ApiService` which:
- Automatically adds JWT authentication headers via `JwtService`
- Generates correlation IDs for request tracking
- Handles HTTP methods (GET, POST, PUT, DELETE)
- Provides centralized error handling via `ErrorLogService`
- Extracts response bodies and handles errors consistently

Base API URL is determined by environment configuration using `getBaseApiUrl()`.

### Error Handling

The application uses a custom error handler (`CustomErrorHandler`) registered globally that:
- Logs errors via `ErrorLogService`
- Displays user-friendly error messages via `AlertsService`
- Captures console errors (configurable in karma.conf.js)

### Component Base Classes

Several base classes exist for common patterns:
- `BasePaginationComponent` - Shared pagination logic
- `TutorialBaseComponent` - Tutorial overlay system
- `TutorialElementBaseComponent` - Individual tutorial step elements

### Responsive Design

The application has desktop and mobile variants for many components, with mobile-specific dialog components for filters and search interfaces. Detect device type using `DeviceService`.

## Testing Patterns

### Unit Tests (Jasmine)

Tests use:
- `jasmine-marbles` for testing Observable streams
- Karma with mocha reporter for better console output
- ChromeHeadless for CI/CD environments
- Coverage reports in HTML, LCOV, and text formats

The test runner is configured with:
- 3-minute timeout for operations
- Retry limit of 3 for flaky tests
- Non-random test execution order (`random: false`)

### E2E Tests (Playwright)

Playwright is configured for:
- Multi-region testing (separate projects per region)
- Screenshot capture on failure
- Video recording on failure
- Trace collection on first retry
- HTML, JSON, and list reporters

The webServer configuration automatically starts the Indonesia staging environment on port 4301 for local E2E test runs.

## Git Workflow

- Main branch: `master`
- Feature branches: `feature/{TICKET-ID}/{description}`
- Current branch example: `feature/PD-138/Conversion-report-Update-UI-to-Match-Design`

Commit messages should reference ticket IDs (e.g., "PD-138: Add conversion report filters").

## Build Configuration Notes

- Bundle size budgets: 20-25MB for initial bundle, 1-2MB for component styles
- CommonJS dependencies are explicitly allowed in `angular.json` (moment, crypto-js, etc.)
- Production builds use optimization, output hashing, and disable source maps
- Hash routing is enabled (`useHash: true`) for compatibility with server environments
