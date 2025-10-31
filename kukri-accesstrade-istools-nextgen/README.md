# AccessTrade ISTools NextGen

A Next.js application for AccessTrade Internal Staff Tools, supporting multiple environments and countries (ID, VN, TH).

## 🚀 Quick Start

### Prerequisites

- Node.js v22.19.0 (see `.nvmrc`)
- npm or compatible package manager

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Configure environment variables
# Edit .env.local with your specific settings

# Start development server
npm run dev
```

The application will be available at `http://localhost:3800`

## 📋 Available Scripts

### Development
- **`npm run dev`** - Start development server on port 3800 with Turbopack
- **`npm run build`** - Build production bundle with Turbopack
- **`npm run start`** - Start production server on port 3900

### Code Quality & Testing
- **`npm run lint`** - Run ESLint with Next.js configuration
- **`npm run test`** - Run Jest test suite
- **`npm run test:watch`** - Run Jest in watch mode

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── istools/            # ISTools application pages
│   │   ├── rank-history-report/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── sign-in/            # Authentication pages
│   │   └── page.tsx
│   ├── layout.tsx          # Root layout with AuthProvider
│   ├── page.tsx            # Root page (redirects to /istools)
│   └── globals.css         # Global styles
├── components/             # React components
│   ├── ui/                 # Reusable UI components
│   │   ├── CampaignAsyncSelect.tsx
│   │   ├── RankHistoryFilterPanel.tsx
│   │   └── tailwind/       # Tailwind-based components
│   ├── auth/               # Authentication components
│   │   └── AuthSync.tsx
│   └── ClientOnly.tsx      # Client-side only wrapper
├── contexts/               # React contexts
│   └── AuthContext.tsx     # Authentication context
├── hooks/                  # Custom React hooks
│   ├── useCampaigns.ts
│   └── usePublisherRankSearch.ts
├── lib/                    # Utility libraries
│   ├── environment.ts      # Environment configuration
│   └── api-config.ts       # API service configuration
├── types/                  # TypeScript type definitions
│   └── api.ts              # API-related types
├── constants/              # Application constants
│   └── auth.ts             # Authentication constants
└── middleware.ts           # Next.js middleware for route protection

Configuration Files:
├── next.config.js          # Next.js configuration
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── eslint.config.mjs       # ESLint configuration
├── jest.config.js          # Jest testing configuration
├── .env.example            # Environment variables template
├── .nvmrc                  # Node.js version specification
└── README.md               # This file
```

## 🌍 Environment Configuration

### Environment Variables

Create `.env.local` from `.env.example` and configure:

#### Server-side Variables
```bash
NODE_ENV=development                    # development/production
ENV_TYPE=staging                        # staging/prod/dev
COUNTRY_CODE=ID                         # ID/VN/TH (server-side)
```

#### Client-side Variables (NEXT_PUBLIC_*)
```bash
NEXT_PUBLIC_API_URL=https://gurkha-staging.accesstrade.co.id
NEXT_PUBLIC_ISTOOLS_URL=http://st-istools-id.asean-accesstrade.net/istools-id
```

#### Authentication Variables
```bash
NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY=your_aes256_key
NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV=your_aes256_iv
```

### Environment Interface

The environment configuration is managed through `src/lib/environment.ts`:

```typescript
export interface EnvironmentConfig {
    isProduction: boolean;
    apiUrl: string;
    istoolsUrl: string;
    countryCode: string;
}

export const currentEnv: EnvironmentConfig = {
    isProduction: process.env.NEXT_PUBLIC_NODE_ENV === 'production',
    apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://gurkha-staging.accesstrade.co.id',
    istoolsUrl: process.env.NEXT_PUBLIC_ISTOOLS_URL || 'http://st-istools-id.asean-accesstrade.net/istools-id',
    countryCode: process.env.COUNTRY_CODE || 'ID',
};
```

### Using Environment in Code

#### Client-side Usage
```typescript
import { currentEnv } from '@/lib/environment';

console.log('API URL:', currentEnv.apiUrl);
console.log('Country:', currentEnv.countryCode);
console.log('Is Production:', currentEnv.isProduction);
```

#### Server-side Usage
```typescript
// Direct access to environment variables
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
const countryCode = process.env.COUNTRY_CODE;

// Or use the environment config
import { currentEnv } from '@/lib/environment';
```

## 🌐 API Endpoints by Environment

### Development (Local)
- **Main API**: `http://localhost:8338`
- **ISTools**: `http://localhost:8080/istools`

### Staging
| Country | Main API | ISTools |
|---------|----------|---------|
| **ID** | `https://gurkha-staging.accesstrade.co.id` | `http://st-istools-id.asean-accesstrade.net/istools-id` |
| **VN** | `https://gurkha-staging.accesstrade.vn` | `http://st-istools-vn.asean-accesstrade.net/istools-vn` |
| **TH** | `https://gurkha-staging.accesstrade.co.th` | `http://st-istools-th.asean-accesstrade.net/istools-th` |

### Production
| Country | Main API | ISTools |
|---------|----------|---------|
| **ID** | `https://gurkha.accesstrade.co.id` | `http://istools-id.asean-accesstrade.net/istools-id` |
| **VN** | `https://gurkha.accesstrade.vn` | `http://istools-vn.asean-accesstrade.net/istools-vn` |
| **TH** | `https://gurkha.accesstrade.co.th` | `http://istools-th.asean-accesstrade.net/istools-th` |

## 🏗️ Architecture Overview

### Next.js Configuration
- **App Router**: Using Next.js 15 App Router for routing
- **Turbopack**: Enabled for faster development and builds
- **Standalone Output**: Configured for containerized deployments
- **Image Optimization**: Configured for AccessTrade domains

### Authentication System
- **AuthContext**: React context for authentication state
- **AuthSync**: Component for synchronizing auth state
- **Middleware**: Route protection for `/istools` and `/dashboard`
- **Super Sign-in**: AES256 encryption for secure authentication

### Key Features
- **Multi-country Support**: ID, VN, TH environments
- **Environment-based Configuration**: Automatic API endpoint selection
- **Protected Routes**: Middleware-based route protection
- **TypeScript**: Full TypeScript support with strict configuration

## 🧪 Testing

### Running Tests
```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

### Test Configuration
- **Framework**: Jest with Next.js integration
- **Configuration**: `jest.config.js` with Next.js preset
- **Coverage**: Available through Jest

## 🔧 Development Workflow

### Port Configuration
| Service | Port | Description |
|---------|------|-------------|
| Development | 3800 | Next.js dev server with Turbopack |
| Production | 3900 | Next.js production server |

### Code Quality
- **ESLint**: Next.js recommended configuration with TypeScript
- **TypeScript**: Strict mode enabled with path mapping (`@/*`)
- **Formatting**: Consistent code style enforcement

### Middleware
Route protection is handled by `src/middleware.ts`:
- Protects `/istools` and `/dashboard` routes
- Redirects root `/` to `/istools`
- Excludes static files and API routes

## 📦 Dependencies

### Core Dependencies
- **Next.js**: ^15.5.2 (React framework)
- **React**: ^18.3.1 (UI library)
- **TypeScript**: Full TypeScript support

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible UI components
- **Lucide React**: Icon library
- **React Select**: Advanced select components

### Utilities
- **Lodash**: Utility functions
- **Day.js**: Date manipulation
- **Crypto-js**: Cryptographic functions
- **clsx**: Conditional className utility

## 🚢 Deployment

### Build Process
```bash
# Build for production
npm run build

# Start production server
npm run start
```

### Docker/Container Support
- **Standalone Output**: Configured in `next.config.js`
- **Environment Variables**: Managed through `.env` files
- **Image Optimization**: Remote patterns configured for AccessTrade domains

## 🔍 Troubleshooting

### Common Issues
1. **Port Conflicts**: Development runs on 3800, production on 3900
2. **Environment Variables**: Ensure `.env.local` is properly configured
3. **Node Version**: Use Node.js v22.19.0 as specified in `.nvmrc`

### Debug Mode
Enable detailed logging in development by setting appropriate environment variables in your `.env.local` file.

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
