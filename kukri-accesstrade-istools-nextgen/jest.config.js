// eslint-disable-next-line @typescript-eslint/no-require-imports
const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: './',
});

// Add any custom config to be passed to Jest
const customJestConfig = {
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testTimeout: 10000, // 10 second timeout for tests
  
  // Memory management
  maxWorkers: process.env.CI ? 2 : '50%', // Use fewer workers to reduce memory usage
  workerIdleMemoryLimit: '500MB', // Kill workers that exceed this memory limit
  
  // Ensure tests run in development mode
  globals: {
    'process.env.NEXT_PUBLIC_NODE_ENV': 'test',
  },

  // Module resolution
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^msw/node$': '<rootDir>/node_modules/msw/lib/node/index.js',
    '^msw$': '<rootDir>/node_modules/msw/lib/core/index.js',
  },

  // Test file patterns
  testMatch: [
    '<rootDir>/src/**/*.{test,spec}.{ts,tsx}',
  ],

  testPathIgnorePatterns: [
    '<rootDir>/.next/',
    '<rootDir>/node_modules/',
    '<rootDir>/e2e/',
    '<rootDir>/playwright-report/',
    '<rootDir>/test-results/',
    '<rootDir>/src/__tests__/mocks/',
    '<rootDir>/src/__tests__/utils/',
  ],

  // Transform ESM packages
  transformIgnorePatterns: [
    'node_modules/(?!(msw|@mswjs)/)',
  ],

  // Coverage configuration
  collectCoverage: true,
  collectCoverageFrom: [
    'src/**/*.{ts,tsx,js,jsx}',
    '!src/**/*.d.ts',
    '!src/**/index.{ts,tsx}',
    '!src/**/*.stories.{ts,tsx,js,jsx}',
    '!src/**/__mocks__/**',
    '!src/types/**',
    '!src/constants/**',
    '!src/app/**/layout.tsx',
    '!src/app/**/page.tsx',
  ],

  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text', 'lcov', 'json', 'clover', 'html'],

  coveragePathIgnorePatterns: [
    '/node_modules/',
    '<rootDir>/.next/',
    '<rootDir>/e2e/',
    '<rootDir>/public/',
    '<rootDir>/tests/',
  ],

  // Coverage thresholds
  coverageThreshold: {
    global: {
      lines: 70,
      statements: 70,
      branches: 60,
      functions: 65,
    },
    './src/services/**': {
      lines: 80,
      branches: 75,
      functions: 80,
    },
    './src/lib/**': {
      lines: 80,
      branches: 75,
      functions: 80,
    },
    './src/utils/**': {
      lines: 70,
      branches: 65,
      functions: 70,
    },
  },
};

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig);
