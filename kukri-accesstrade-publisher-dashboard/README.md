# KukriAccesstradePublisherDashboard

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 14.3.0.

## Overview

The Kukri AccessTrade Publisher Dashboard is a comprehensive Angular application that provides publishers with tools to manage their affiliate marketing campaigns, track conversions, and analyze performance data. The application supports multiple regions (Vietnam, Indonesia, Thailand) and provides real-time reporting capabilities.

**Note:** This project uses [Bun](https://bun.sh) as the package manager and runtime for faster dependency installation and script execution.

## Prerequisites

- [Bun](https://bun.sh) 1.2.19 or higher
- Angular CLI 14.2.13

## Installation

```bash
# Install dependencies with Bun
bun install
```

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Multi-region Development
- **Vietnam**: `bun run "start VN dev"` (port 4200)
- **Indonesia**: `bun run "start ID dev"` (port 4300)
- **Thailand**: `bun run "start TH dev"` (port 4400)

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

### Multi-region Builds
- **Staging**: `bun run build.staging.{region}` (vn|id|th)
- **Production**: `bun run build.production.{region}` (vn|id|th)

## Testing

### Unit Tests
Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

```bash
# Run tests once
bun run test.once

# Run with coverage
bun run test.coverage
```

### End-to-End Tests
The project uses Playwright for modern E2E testing:

```bash
# Run E2E tests
bun run test:e2e

# Run with UI
bun run test:e2e:ui

# Debug mode
bun run test:e2e:debug

# Run for specific region
bun run test:e2e:vn
bun run test:e2e:id
bun run test:e2e:th
```

## Project Structure

```
src/
├── app/
│   ├── dashboard/           # Main dashboard components
│   ├── shared/             # Shared components, services, models
│   │   ├── services/       # Service layer
│   │   ├── models/         # TypeScript interfaces and models
│   │   ├── constants/      # Application constants
│   │   └── components/     # Reusable UI components
│   └── store/              # NgRx state management
│       ├── actions/        # Action creators
│       ├── effects/        # Side effects
│       ├── reducers/       # State reducers
│       └── selectors/      # State selectors
├── test/                   # Test files
└── e2e/                    # End-to-end tests
```

## Key Technologies

- **Angular 14.3.0** - Frontend framework
- **Bun** - Fast JavaScript runtime and package manager
- **NgRx** - State management
- **Angular Material** - UI components
- **TypeScript** - Type safety
- **Playwright** - E2E testing
- **Karma + Jasmine** - Unit testing
- **RxJS** - Reactive programming

## Environment Configuration

The application supports multiple environments:
- **Development** (dev.vn, dev.id, dev.th)
- **Staging** (staging.vn, staging.id, staging.th)
- **Production** (prod.vn, prod.id, prod.th)

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
