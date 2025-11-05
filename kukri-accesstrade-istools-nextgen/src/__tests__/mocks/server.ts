import {setupServer} from 'msw/node';
import {handlers} from './handlers';

/**
 * MSW Server for Node.js environment (Jest tests)
 * Intercepts HTTP requests during testing
 */
export const server = setupServer(...handlers);
