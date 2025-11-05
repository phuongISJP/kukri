import { ErrorMessageMap } from '@/types/error';

/**
 * CFD-specific error codes
 */
export const CFD_ERROR_CODES = {
  FETCH_FAILED: 'CFD_FETCH_FAILED',
  CREATE_FAILED: 'CFD_CREATE_FAILED',
  UPDATE_FAILED: 'CFD_UPDATE_FAILED',
  TOGGLE_FAILED: 'CFD_TOGGLE_FAILED',
  BULK_TOGGLE_FAILED: 'CFD_BULK_TOGGLE_FAILED',
  VALIDATION_FAILED: 'CFD_VALIDATION_FAILED',
  TRANSFORM_FAILED: 'CFD_TRANSFORM_FAILED',
  INVALID_RESPONSE: 'CFD_INVALID_RESPONSE',
  EMPTY_RULE_IDS: 'CFD_EMPTY_RULE_IDS',
  DUPLICATE_REQUEST: 'CFD_DUPLICATE_REQUEST',
} as const;

/**
 * General error codes
 */
export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  BUSINESS_LOGIC_ERROR: 'BUSINESS_LOGIC_ERROR',
  SERVICE_ERROR: 'SERVICE_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMIT: 'RATE_LIMIT',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

/**
 * User-friendly error messages for CFD operations
 */
export const CFD_ERROR_MESSAGES: ErrorMessageMap = {
  [CFD_ERROR_CODES.FETCH_FAILED]: {
    message: 'Failed to load Click Flood Detection rules. Please try again.',
    recoveryDescription: 'Click the refresh button to reload the rules',
  },
  [CFD_ERROR_CODES.CREATE_FAILED]: {
    message: 'Failed to create Click Flood Detection rule. Please check your input and try again.',
    recoveryDescription: 'Review your settings and try creating the rule again',
  },
  [CFD_ERROR_CODES.UPDATE_FAILED]: {
    message: 'Failed to update Click Flood Detection rule. Please try again.',
    recoveryDescription: 'Review your changes and try updating again',
  },
  [CFD_ERROR_CODES.TOGGLE_FAILED]: {
    message: 'Failed to change rule status. Please try again.',
    recoveryDescription: 'Try toggling the rule status again',
  },
  [CFD_ERROR_CODES.BULK_TOGGLE_FAILED]: {
    message: 'Failed to update multiple rule statuses. Please try again.',
    recoveryDescription: 'Try the bulk action again or update rules individually',
  },
  [CFD_ERROR_CODES.VALIDATION_FAILED]: {
    message: 'Rule validation failed. Please check your input.',
    recoveryDescription: 'Correct the highlighted errors and try again',
  },
  [CFD_ERROR_CODES.TRANSFORM_FAILED]: {
    message: 'Failed to process rule data. Please try again.',
    recoveryDescription: 'Refresh the page and try again',
  },
  [CFD_ERROR_CODES.INVALID_RESPONSE]: {
    message: 'Received invalid data from server. Please try again.',
    recoveryDescription: 'Refresh the page or contact support if the issue persists',
  },
  [CFD_ERROR_CODES.EMPTY_RULE_IDS]: {
    message: 'Please select at least one rule.',
    recoveryDescription: 'Select one or more rules to perform bulk actions',
  },
  [CFD_ERROR_CODES.DUPLICATE_REQUEST]: {
    message: 'This request is already being processed.',
    recoveryDescription: 'Please wait for the current operation to complete',
  },
};

/**
 * User-friendly error messages for validation errors
 */
export const VALIDATION_ERROR_MESSAGES: ErrorMessageMap = {
  REQUIRED_FIELD: {
    message: 'This field is required',
    recoveryDescription: 'Please fill in the required field',
  },
  INVALID_FORMAT: {
    message: 'Invalid format',
    recoveryDescription: 'Please enter a valid value in the correct format',
  },
  OUT_OF_RANGE: {
    message: 'Value is out of range',
    recoveryDescription: 'Please enter a value within the allowed range',
  },
  MIN_VALUE: {
    message: 'Value is below minimum',
    recoveryDescription: 'Please enter a higher value',
  },
  MAX_VALUE: {
    message: 'Value exceeds maximum',
    recoveryDescription: 'Please enter a lower value',
  },
  INVALID_LENGTH: {
    message: 'Invalid length',
    recoveryDescription: 'Please adjust the length of your input',
  },
  INVALID_EMAIL: {
    message: 'Invalid email address',
    recoveryDescription: 'Please enter a valid email address',
  },
  INVALID_URL: {
    message: 'Invalid URL',
    recoveryDescription: 'Please enter a valid URL',
  },
};

/**
 * User-friendly error messages for network errors
 */
export const NETWORK_ERROR_MESSAGES: ErrorMessageMap = {
  CONNECTION_FAILED: {
    message: 'Unable to connect to the server. Please check your internet connection.',
    recoveryDescription: 'Check your internet connection and try again',
  },
  TIMEOUT: {
    message: 'The request took too long to complete. Please try again.',
    recoveryDescription: 'Try again or check your internet connection',
  },
  DNS_ERROR: {
    message: 'Unable to reach the server. Please check your internet connection.',
    recoveryDescription: 'Check your internet connection and try again',
  },
  NETWORK_UNREACHABLE: {
    message: 'Network is unreachable. Please check your internet connection.',
    recoveryDescription: 'Check your internet connection and try again',
  },
  SSL_ERROR: {
    message: 'Secure connection failed. Please try again later.',
    recoveryDescription: 'Try again later or contact support if the issue persists',
  },
  ABORTED: {
    message: 'The request was cancelled.',
    recoveryDescription: 'Start a new request if needed',
  },
  RATE_LIMIT: {
    message: 'Too many requests. Please slow down.',
    recoveryDescription: 'Wait a moment before trying again',
  },
};

/**
 * User-friendly error messages for business logic errors
 */
export const BUSINESS_LOGIC_ERROR_MESSAGES: ErrorMessageMap = {
  DUPLICATE: {
    message: 'This resource already exists',
    recoveryDescription: 'Use the existing resource or choose a different value',
  },
  NOT_FOUND: {
    message: 'Resource not found',
    recoveryDescription: 'Refresh the page or check if the resource still exists',
  },
  CONFLICT: {
    message: 'This operation conflicts with existing data',
    recoveryDescription: 'Review the conflict and adjust your changes',
  },
  INVALID_STATE: {
    message: 'This operation is not allowed in the current state',
    recoveryDescription: 'Check the current state and try a different action',
  },
  CONSTRAINT_VIOLATION: {
    message: 'This operation violates business rules',
    recoveryDescription: 'Review the business rules and adjust your operation',
  },
  INSUFFICIENT_PERMISSION: {
    message: 'You do not have permission to perform this operation',
    recoveryDescription: 'Contact your administrator for access',
  },
  LIMIT_EXCEEDED: {
    message: 'Resource limit exceeded',
    recoveryDescription: 'Remove some items or contact support to increase your limit',
  },
  NOT_ALLOWED: {
    message: 'This operation is not allowed',
    recoveryDescription: 'Choose a different action',
  },
};

/**
 * HTTP status code messages
 */
export const HTTP_STATUS_MESSAGES: Record<number, string> = {
  400: 'Bad request. Please check your input.',
  401: 'Authentication required. Please sign in.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource was not found.',
  408: 'Request timeout. Please try again.',
  409: 'Conflict with existing data.',
  422: 'Validation failed. Please check your input.',
  429: 'Too many requests. Please slow down.',
  500: 'Server error. Please try again later.',
  502: 'Bad gateway. Please try again later.',
  503: 'Service unavailable. Please try again later.',
  504: 'Gateway timeout. Please try again later.',
};

/**
 * Default fallback error message
 */
export const DEFAULT_ERROR_MESSAGE = 'An unexpected error occurred. Please try again.';

/**
 * Default fallback recovery description
 */
export const DEFAULT_RECOVERY_DESCRIPTION = 'Try again or contact support if the issue persists';

/**
 * Development-only error message suffix
 */
export const DEV_ERROR_SUFFIX = '(Development mode: Check console for details)';

/**
 * Error logging categories
 */
export const ERROR_LOG_CATEGORIES = {
  API: 'API',
  SERVICE: 'Service',
  VALIDATION: 'Validation',
  NETWORK: 'Network',
  BUSINESS_LOGIC: 'BusinessLogic',
  UNKNOWN: 'Unknown',
} as const;

/**
 * Gets user-friendly error message by error code
 */
export function getErrorMessage(code?: string): string {
  if (!code) return DEFAULT_ERROR_MESSAGE;

  const allMessages = {
    ...CFD_ERROR_MESSAGES,
    ...VALIDATION_ERROR_MESSAGES,
    ...NETWORK_ERROR_MESSAGES,
    ...BUSINESS_LOGIC_ERROR_MESSAGES,
  };

  return allMessages[code]?.message || DEFAULT_ERROR_MESSAGE;
}

/**
 * Gets recovery description by error code
 */
export function getRecoveryDescription(code?: string): string {
  if (!code) return DEFAULT_RECOVERY_DESCRIPTION;

  const allMessages = {
    ...CFD_ERROR_MESSAGES,
    ...VALIDATION_ERROR_MESSAGES,
    ...NETWORK_ERROR_MESSAGES,
    ...BUSINESS_LOGIC_ERROR_MESSAGES,
  };

  return allMessages[code]?.recoveryDescription || DEFAULT_RECOVERY_DESCRIPTION;
}

/**
 * Gets user-friendly message for HTTP status code
 */
export function getHttpStatusMessage(statusCode: number): string {
  return HTTP_STATUS_MESSAGES[statusCode] || DEFAULT_ERROR_MESSAGE;
}
