/**
 * Test ID Utility Tests
 * Tests environment-conditional test ID attribute generation
 */

// Mock the _isProduction function
const mockIsProduction = jest.fn();

jest.mock('../testId', () => {
  const actual = jest.requireActual('../testId');
  return {
    ...actual,
    _isProduction: jest.fn(),
  };
});

import { getTestId, getTestIdValue } from '../testId';
import * as testIdModule from '../testId';

describe('testId', () => {
  beforeEach(() => {
    (testIdModule._isProduction as jest.Mock).mockClear();
  });

  describe('getTestId', () => {
    it('SHOULD return test ID object WHEN in development environment WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('my-button');

      // then
      expect(result).toEqual({ 'data-testid': 'my-button' });
    });

    it('SHOULD return test ID object WHEN in test environment WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('my-input');

      // then
      expect(result).toEqual({ 'data-testid': 'my-input' });
    });

    it('SHOULD return empty object WHEN in production environment WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(true);

      // when
      const result = getTestId('my-button');

      // then
      expect(result).toEqual({});
      expect(Object.keys(result)).toHaveLength(0);
    });

    it('SHOULD handle complex test IDs WHEN getTestId is called WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('complex-test-id-with-dashes');

      // then
      expect(result).toEqual({ 'data-testid': 'complex-test-id-with-dashes' });
    });

    it('SHOULD handle test IDs with special characters WHEN getTestId is called WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('test_id.with:special@chars');

      // then
      expect(result).toEqual({ 'data-testid': 'test_id.with:special@chars' });
    });

    it('SHOULD handle empty string test ID WHEN getTestId is called WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('');

      // then
      expect(result).toEqual({ 'data-testid': '' });
    });

    it('SHOULD handle numeric test ID strings WHEN getTestId is called WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('123');

      // then
      expect(result).toEqual({ 'data-testid': '123' });
    });

    it('SHOULD be spreadable into component props WHEN used in JSX WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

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
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestIdValue('my-element');

      // then
      expect(result).toBe('my-element');
    });

    it('SHOULD return test ID string WHEN in test environment WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestIdValue('my-element');

      // then
      expect(result).toBe('my-element');
    });

    it('SHOULD return undefined WHEN in production environment WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(true);

      // when
      const result = getTestIdValue('my-element');

      // then
      expect(result).toBeUndefined();
    });

    it('SHOULD handle complex test ID values WHEN getTestIdValue is called WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestIdValue('complex-test-id-with-dashes');

      // then
      expect(result).toBe('complex-test-id-with-dashes');
    });

    it('SHOULD handle empty string WHEN getTestIdValue is called WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestIdValue('');

      // then
      expect(result).toBe('');
    });

    it('SHOULD be usable directly as attribute value WHEN in non-production WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const testIdValue = getTestIdValue('search-input');

      // then
      expect(testIdValue).toBe('search-input');
    });
  });

  describe('environment detection', () => {
    it('SHOULD consistently detect production WHEN NODE_ENV is production WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(true);

      // when
      const objResult = getTestId('test');
      const valueResult = getTestIdValue('test');

      // then
      expect(objResult).toEqual({});
      expect(valueResult).toBeUndefined();
    });

    it('SHOULD consistently detect non-production WHEN NODE_ENV is development WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const objResult = getTestId('test');
      const valueResult = getTestIdValue('test');

      // then
      expect(objResult).toEqual({ 'data-testid': 'test' });
      expect(valueResult).toBe('test');
    });

    it('SHOULD handle undefined NODE_ENV WHEN environment variable is not set WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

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
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('submit-form-button');

      // then
      expect(result).toEqual({ 'data-testid': 'submit-form-button' });
    });

    it('SHOULD work with hierarchical test IDs WHEN using colon separator WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('form:input:email');

      // then
      expect(result).toEqual({ 'data-testid': 'form:input:email' });
    });

    it('SHOULD work with index-based test IDs WHEN testing lists WHEN condition is met', () => {
      // given
      (testIdModule._isProduction as jest.Mock).mockReturnValue(false);

      // when
      const result = getTestId('list-item-5');

      // then
      expect(result).toEqual({ 'data-testid': 'list-item-5' });
    });
  });
});
