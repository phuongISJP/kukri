/**
 * Test ID Utility Tests
 * Tests environment-conditional test ID attribute generation
 */

const originalNodeEnv = process.env.NEXT_PUBLIC_NODE_ENV;

describe('testId', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  afterEach(() => {
    process.env.NEXT_PUBLIC_NODE_ENV = originalNodeEnv;
  });

  describe('getTestId', () => {
    it('SHOULD return test ID object WHEN in development environment WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('my-button');

      // then
      expect(result).toEqual({ 'data-testid': 'my-button' });
    });

    it('SHOULD return test ID object WHEN in test environment WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'test';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('my-input');

      // then
      expect(result).toEqual({ 'data-testid': 'my-input' });
    });

    it('SHOULD return empty object WHEN in production environment WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('my-button');

      // then
      expect(result).toEqual({});
      expect(Object.keys(result)).toHaveLength(0);
    });

    it('SHOULD handle complex test IDs WHEN getTestId is called WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('complex-test-id-with-dashes');

      // then
      expect(result).toEqual({ 'data-testid': 'complex-test-id-with-dashes' });
    });

    it('SHOULD handle test IDs with special characters WHEN getTestId is called WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('test_id.with:special@chars');

      // then
      expect(result).toEqual({ 'data-testid': 'test_id.with:special@chars' });
    });

    it('SHOULD handle empty string test ID WHEN getTestId is called WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('');

      // then
      expect(result).toEqual({ 'data-testid': '' });
    });

    it('SHOULD handle numeric test ID strings WHEN getTestId is called WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('123');

      // then
      expect(result).toEqual({ 'data-testid': '123' });
    });

    it('SHOULD be spreadable into component props WHEN used in JSX WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const props = {
        className: 'button',
        onClick: jest.fn(),
        ...getTestId('submit-button'),
      };

      // then
      expect(props).toMatchObject({
        className: 'button',
        onClick: expect.any(Function),
        'data-testid': 'submit-button',
      });
    });
  });

  describe('getTestIdValue', () => {
    it('SHOULD return test ID string WHEN in development environment WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestIdValue } = require('../testId');

      // when
      const result = getTestIdValue('my-element');

      // then
      expect(result).toBe('my-element');
    });

    it('SHOULD return test ID string WHEN in test environment WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'test';
      const { getTestIdValue } = require('../testId');

      // when
      const result = getTestIdValue('my-element');

      // then
      expect(result).toBe('my-element');
    });

    it('SHOULD return undefined WHEN in production environment WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
      const { getTestIdValue } = require('../testId');

      // when
      const result = getTestIdValue('my-element');

      // then
      expect(result).toBeUndefined();
    });

    it('SHOULD handle complex test ID values WHEN getTestIdValue is called WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestIdValue } = require('../testId');

      // when
      const result = getTestIdValue('complex-test-id-with-dashes');

      // then
      expect(result).toBe('complex-test-id-with-dashes');
    });

    it('SHOULD handle empty string WHEN getTestIdValue is called WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestIdValue } = require('../testId');

      // when
      const result = getTestIdValue('');

      // then
      expect(result).toBe('');
    });

    it('SHOULD be usable directly as attribute value WHEN in non-production WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestIdValue } = require('../testId');

      // when
      const testIdValue = getTestIdValue('search-input');

      // then
      expect(testIdValue).toBe('search-input');
    });
  });

  describe('environment detection', () => {
    it('SHOULD consistently detect production WHEN NODE_ENV is production WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
      const { getTestId, getTestIdValue } = require('../testId');

      // when
      const objResult = getTestId('test');
      const valueResult = getTestIdValue('test');

      // then
      expect(objResult).toEqual({});
      expect(valueResult).toBeUndefined();
    });

    it('SHOULD consistently detect non-production WHEN NODE_ENV is development WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId, getTestIdValue } = require('../testId');

      // when
      const objResult = getTestId('test');
      const valueResult = getTestIdValue('test');

      // then
      expect(objResult).toEqual({ 'data-testid': 'test' });
      expect(valueResult).toBe('test');
    });

    it('SHOULD handle undefined NODE_ENV WHEN environment variable is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_NODE_ENV;
      const { getTestId, getTestIdValue } = require('../testId');

      // when
      const objResult = getTestId('test');
      const valueResult = getTestIdValue('test');

      // then - undefined is not 'production', so test IDs should be included
      expect(objResult).toEqual({ 'data-testid': 'test' });
      expect(valueResult).toBe('test');
    });
  });

  describe('usage patterns', () => {
    it('SHOULD work with component naming conventions WHEN using kebab-case WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('submit-form-button');

      // then
      expect(result).toEqual({ 'data-testid': 'submit-form-button' });
    });

    it('SHOULD work with hierarchical test IDs WHEN using colon separator WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('form:input:email');

      // then
      expect(result).toEqual({ 'data-testid': 'form:input:email' });
    });

    it('SHOULD work with index-based test IDs WHEN testing lists WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      const { getTestId } = require('../testId');

      // when
      const result = getTestId('list-item-5');

      // then
      expect(result).toEqual({ 'data-testid': 'list-item-5' });
    });
  });
});
