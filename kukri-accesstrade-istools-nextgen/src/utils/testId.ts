/**
 * Utility for conditionally adding data-testid attributes
 * Only adds test IDs in non-production environments
 */

/**
 * Returns test id props only in development/staging environments
 * In production, returns empty object to remove data-testid attributes
 *
 * @param testId - The test identifier string
 * @returns Object with data-testid prop or empty object
 *
 * @example
 * // In dev/staging: returns { 'data-testid': 'my-button' }
 * // In production: returns {}
 * <button {...getTestId('my-button')}>Click me</button>
 */
export function getTestId(testId: string): { 'data-testid': string } | Record<string, never> {
  if (process.env.NODE_ENV === 'production') {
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
  if (process.env.NODE_ENV === 'production') {
    return undefined;
  }

  return testId;
}
