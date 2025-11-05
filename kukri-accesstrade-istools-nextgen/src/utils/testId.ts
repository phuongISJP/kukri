/**
 * Utility for conditionally adding data-testid attributes
 * Only adds test IDs in non-production environments
 */

/**
 * Helper function to check if we're in production environment
 * This is separated to make testing easier and avoid module caching issues
 */
export function _isProduction(): boolean {
  return process.env.NEXT_PUBLIC_NODE_ENV === 'production';
}

/**
 * Returns test id props only in development/staging environments
 * In production, returns empty object to remove data-testid attributes
 *
 * @param testId - The test identifier string
 * @returns Object with data-testid prop or empty object
 *
 * @example
 *
 *
 * <button {...getTestId('my-button')}>Click me</button>
 */
export function getTestId(testId: string): { 'data-testid': string } | Record<string, never> {
  if (_isProduction()) {
    return {};
  }

  return { 'data-testid': testId };
}

/**
 * Returns test id value only in development/staging environments
 * In production, returns undefined
 *
 * @param testId - The test identifier string
 * @returns Test id string or undefined
 *
 * @example
 * // In dev/staging: returns 'my-button'
 * // In production: returns undefined
 * <button data-testid={getTestIdValue('my-button')}>Click me</button>
 */
export function getTestIdValue(testId: string): string | undefined {
  if (_isProduction()) {
    return undefined;
  }

  return testId;
}
