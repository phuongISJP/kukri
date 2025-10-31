import '@testing-library/jest-dom';

// Set NODE_ENV to test to avoid production React issues
process.env.NEXT_PUBLIC_NODE_ENV = 'test';

// Suppress React warnings in test environment
process.env.NEXT_PUBLIC_NODE_ENV = 'test';

// Mock React's internal warning functions to suppress warnings
const originalWarn = console.warn;
const originalError = console.error;

// Override console methods to filter out React warnings
console.warn = (...args) => {
  const message = args[0];
  if (
    typeof message === 'string' &&
    (message.includes('Warning: An update to') ||
     message.includes('Warning: Missing `Description`') ||
     message.includes('Warning: Missing') ||
     message.includes('aria-describedby') ||
     message.includes('DialogContent') ||
     message.includes('DialogTitle') ||
     message.includes('screen reader') ||
     message.includes('accessible') ||
     message.includes('VisuallyHidden') ||
     message.includes('radix-ui') ||
     message.includes('Warning:') ||
     message.includes('act(') ||
     message.includes('Warning'))
  ) {
    return; // Suppress React warnings
  }
  originalWarn.apply(console, args);
};

console.error = (...args) => {
  const message = args[0];
  if (
    typeof message === 'string' &&
    (message.includes('Warning: An update to') ||
     message.includes('Warning: Missing `Description`') ||
     message.includes('Warning: Missing') ||
     message.includes('aria-describedby') ||
     message.includes('DialogContent') ||
     message.includes('DialogTitle') ||
     message.includes('screen reader') ||
     message.includes('accessible') ||
     message.includes('VisuallyHidden') ||
     message.includes('radix-ui') ||
     message.includes('Warning:') ||
     message.includes('act(') ||
     message.includes('Warning'))
  ) {
    return; // Suppress React warnings
  }
  originalError.apply(console, args);
};

// Additional console suppression for non-React warnings
const originalConsoleLog = console.log;

// Create a more comprehensive console suppression
const suppressConsole = () => {
  // Suppress all console methods during tests
  console.log = jest.fn();
  console.info = jest.fn();
  console.debug = jest.fn();
  console.trace = jest.fn();
  // Also suppress warn and error completely during tests
  console.warn = jest.fn();
  console.error = jest.fn();
};

// Suppress console outputs immediately
suppressConsole();

// Additional suppression in beforeAll to ensure it's applied
beforeAll(() => {
  suppressConsole();
});

// Suppress console in beforeEach to catch any that slip through
beforeEach(() => {
  suppressConsole();
});

// Restore console outputs after all tests
afterAll(() => {
  console.warn = originalWarn;
  console.error = originalError;
  console.log = originalConsoleLog;
  console.info = originalConsoleLog;
  console.debug = originalConsoleLog;
  console.trace = originalConsoleLog;
});

// Note: MSW server setup is commented out due to Jest ESM compatibility issues
// Tests that need API mocking should set up MSW within the test file
// import { server } from './src/__tests__/mocks/server';

// // Establish API mocking before all tests with MSW
// beforeAll(() => {
//   server.listen({ onUnhandledRequest: 'warn' });
// });

// Reset any request handlers that we may add during the tests,
// so they don't affect other tests
afterEach(() => {
  // server.resetHandlers();
  // Clean up localStorage after each test
  localStorage.clear();
  // Clean up sessionStorage after each test
  sessionStorage.clear();
});

// // Clean up after the tests are finished
// afterAll(() => {
//   server.close();
// });

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
  takeRecords() { return []; }
};

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock scrollTo
Object.defineProperty(window, 'scrollTo', {
  value: jest.fn(),
  writable: true,
});

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // deprecated
    removeListener: jest.fn(), // deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

// Mock Web Crypto API
Object.defineProperty(global, 'crypto', {
  value: {
    subtle: {
      importKey: jest.fn(),
      sign: jest.fn(),
      digest: jest.fn(),
    },
    getRandomValues: jest.fn((array) => {
      for (let i = 0; i < array.length; i++) {
        array[i] = Math.floor(Math.random() * 256);
      }
      return array;
    }),
    randomUUID: () => {
      // Generate a valid UUID v4 - not mocked, actual implementation
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
      });
    },
  },
});

// Mock fetch API
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve({}),
    text: () => Promise.resolve(''),
    status: 200,
    statusText: 'OK',
  })
);

// Mock TextEncoder/TextDecoder
global.TextEncoder = class TextEncoder {
  encode(str) {
    const buf = Buffer.from(str, 'utf-8');
    return new Uint8Array(buf);
  }
};

global.TextDecoder = class TextDecoder {
  decode(arr) {
    return Buffer.from(arr).toString('utf-8');
  }
};

// Mock URL.createObjectURL and revokeObjectURL
global.URL.createObjectURL = jest.fn(() => 'blob:mock-url');
global.URL.revokeObjectURL = jest.fn();

// Mock Blob
global.Blob = jest.fn((content, options) => ({
  content,
  options,
  size: content[0].length,
  type: options?.type || '',
}));

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter() {
    return {
      push: jest.fn(),
      replace: jest.fn(),
      prefetch: jest.fn(),
      back: jest.fn(),
      pathname: '/',
      query: {},
      asPath: '/',
    };
  },
  useSearchParams() {
    return new URLSearchParams();
  },
  usePathname() {
    return '/';
  },
}));
