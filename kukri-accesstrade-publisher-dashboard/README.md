# KukriAccesstradePublisherDashboard

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 14.3.0.

## Overview

The Kukri AccessTrade Publisher Dashboard is a comprehensive Angular application that provides publishers with tools to manage their affiliate marketing campaigns, track conversions, and analyze performance data. The application supports multiple regions (Vietnam, Indonesia, Thailand) and provides real-time reporting capabilities.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

### Multi-region Development
- **Vietnam**: `npm run "start VN dev"` (port 4200)
- **Indonesia**: `npm run "start ID dev"` (port 4300)  
- **Thailand**: `npm run "start TH dev"` (port 4400)

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

### Multi-region Builds
- **Staging**: `npm run build.staging.{region}` (vn|id|th)
- **Production**: `npm run build.production.{region}` (vn|id|th)

## Testing

### Unit Tests
Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

```bash
# Run tests once
npm run test.once

# Run with coverage
npm run test.coverage
```

### End-to-End Tests
The project uses Playwright for modern E2E testing:

```bash
# Run E2E tests
npm run test:e2e

# Run with UI
npm run test:e2e:ui

# Debug mode
npm run test:e2e:debug

# Run for specific region
npm run test:e2e:vn
npm run test:e2e:id
npm run test:e2e:th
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
