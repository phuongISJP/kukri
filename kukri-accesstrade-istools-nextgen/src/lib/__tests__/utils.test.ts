/**
 * Utils Tests
 * Tests utility functions including className merging, debounce, throttle, and deep equality
 */

import {cn, debounce, isEqual, throttle} from '../utils';

describe('utils', () => {
  describe('cn', () => {
    it('SHOULD merge class names WHEN cn is called with multiple classes WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn('class1', 'class2', 'class3');

      // then
      expect(result).toBe('class1 class2 class3');
    });

    it('SHOULD handle conditional classes WHEN cn is called with objects WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn('base', { active: true, disabled: false });

      // then
      expect(result).toContain('base');
      expect(result).toContain('active');
      expect(result).not.toContain('disabled');
    });

    it('SHOULD merge tailwind classes WHEN cn is called with conflicting utilities WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn('px-2', 'px-4');

      // then
      expect(result).toBe('px-4');
    });

    it('SHOULD handle undefined and null values WHEN cn is called with falsy values WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn('base', undefined, null, 'active');

      // then
      expect(result).toBe('base active');
    });

    it('SHOULD handle empty strings WHEN cn is called with empty values WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn('base', '', 'active');

      // then
      expect(result).toBe('base active');
    });

    it('SHOULD handle arrays of classes WHEN cn is called with arrays WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn(['base', 'text-sm'], 'active');

      // then
      expect(result).toContain('base');
      expect(result).toContain('text-sm');
      expect(result).toContain('active');
    });

    it('SHOULD return empty string WHEN cn is called with no arguments WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn();

      // then
      expect(result).toBe('');
    });

    it('SHOULD handle complex tailwind merges WHEN cn is called with multiple utilities WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const result = cn('bg-red-500 hover:bg-blue-500', 'bg-green-500');

      // then
      expect(result).toContain('bg-green-500');
      expect(result).toContain('hover:bg-blue-500');
    });
  });

  describe('debounce', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('SHOULD delay function execution WHEN debounce is called WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      // when
      debouncedFn();

      // then - should not be called immediately
      expect(mockFn).not.toHaveBeenCalled();

      // when - advance timers
      jest.advanceTimersByTime(100);

      // then - should be called after delay
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('SHOULD cancel previous execution WHEN debounce is called multiple times WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      // when
      debouncedFn();
      jest.advanceTimersByTime(50);
      debouncedFn();
      jest.advanceTimersByTime(50);
      debouncedFn();

      // then - should not be called yet
      expect(mockFn).not.toHaveBeenCalled();

      // when - advance timers past last call
      jest.advanceTimersByTime(100);

      // then - should be called only once
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('SHOULD pass arguments to function WHEN debounce is called with args WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      // when
      debouncedFn('arg1', 'arg2', 'arg3');
      jest.advanceTimersByTime(100);

      // then
      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2', 'arg3');
    });

    it('SHOULD use latest arguments WHEN debounce is called multiple times with different args WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 100);

      // when
      debouncedFn('first');
      jest.advanceTimersByTime(50);
      debouncedFn('second');
      jest.advanceTimersByTime(50);
      debouncedFn('third');
      jest.advanceTimersByTime(100);

      // then
      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith('third');
    });

    it('SHOULD handle zero delay WHEN debounce is called with 0 WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 0);

      // when
      debouncedFn();
      jest.advanceTimersByTime(0);

      // then
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('SHOULD handle functions with return values WHEN debounce is called WHEN condition is met', () => {
      // given
      const mockFn = jest.fn().mockReturnValue('result');
      const debouncedFn = debounce(mockFn, 100);

      // when
      const result = debouncedFn();

      // then - return value is void for debounced function
      expect(result).toBeUndefined();
    });
  });

  describe('throttle', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('SHOULD execute function immediately WHEN throttle is called first time WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      throttledFn();

      // then
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('SHOULD ignore subsequent calls during throttle period WHEN throttle is called multiple times WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      throttledFn();
      throttledFn();
      throttledFn();

      // then
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('SHOULD allow execution after throttle period WHEN throttle period expires WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      throttledFn();
      expect(mockFn).toHaveBeenCalledTimes(1);

      jest.advanceTimersByTime(100);
      throttledFn();

      // then
      expect(mockFn).toHaveBeenCalledTimes(2);
    });

    it('SHOULD pass arguments to function WHEN throttle is called with args WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      throttledFn('arg1', 'arg2');

      // then
      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
    });

    it('SHOULD use first call arguments during throttle period WHEN called with different args WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      throttledFn('first');
      throttledFn('second');
      throttledFn('third');

      // then
      expect(mockFn).toHaveBeenCalledTimes(1);
      expect(mockFn).toHaveBeenCalledWith('first');
    });

    it('SHOULD handle rapid successive calls WHEN throttle is called in loop WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      for (let i = 0; i < 10; i++) {
        throttledFn();
      }

      // then - should execute only once
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('SHOULD allow periodic execution WHEN throttle is called over time WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 100);

      // when
      throttledFn();
      jest.advanceTimersByTime(100);
      throttledFn();
      jest.advanceTimersByTime(100);
      throttledFn();

      // then
      expect(mockFn).toHaveBeenCalledTimes(3);
    });

    it('SHOULD handle zero limit WHEN throttle is called with 0 WHEN condition is met', () => {
      // given
      const mockFn = jest.fn();
      const throttledFn = throttle(mockFn, 0);

      // when
      throttledFn();
      jest.advanceTimersByTime(0);
      throttledFn();

      // then
      expect(mockFn).toHaveBeenCalledTimes(2);
    });
  });

  describe('isEqual', () => {
    it('SHOULD return true for identical primitive values WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual(1, 1),
        isEqual('test', 'test'),
        isEqual(true, true),
        isEqual(null, null),
        isEqual(undefined, undefined)
      ];

      // then
      expect(results[0]).toBe(true);
      expect(results[1]).toBe(true);
      expect(results[2]).toBe(true);
      expect(results[3]).toBe(true);
      expect(results[4]).toBe(true);
    });

    it('SHOULD return false for different primitive values WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual(1, 2),
        isEqual('test', 'other'),
        isEqual(true, false)
      ];

      // then
      expect(results[0]).toBe(false);
      expect(results[1]).toBe(false);
      expect(results[2]).toBe(false);
    });

    it('SHOULD return false when one value is null or undefined WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual(null, 1),
        isEqual(1, null),
        isEqual(undefined, 1),
        isEqual(1, undefined),
        isEqual(null, undefined)
      ];

      // then
      expect(results[0]).toBe(false);
      expect(results[1]).toBe(false);
      expect(results[2]).toBe(false);
      expect(results[3]).toBe(false);
      expect(results[4]).toBe(false);
    });

    it('SHOULD return true for identical arrays WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual([1, 2, 3], [1, 2, 3]),
        isEqual(['a', 'b'], ['a', 'b']),
        isEqual([], [])
      ];

      // then
      expect(results[0]).toBe(true);
      expect(results[1]).toBe(true);
      expect(results[2]).toBe(true);
    });

    it('SHOULD return false for different arrays WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual([1, 2, 3], [1, 2, 4]),
        isEqual([1, 2], [1, 2, 3]),
        isEqual([1, 2, 3], [1, 2])
      ];

      // then
      expect(results[0]).toBe(false);
      expect(results[1]).toBe(false);
      expect(results[2]).toBe(false);
    });

    it('SHOULD return true for identical objects WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual({ a: 1, b: 2 }, { a: 1, b: 2 }),
        isEqual({ name: 'test' }, { name: 'test' }),
        isEqual({}, {})
      ];

      // then
      expect(results[0]).toBe(true);
      expect(results[1]).toBe(true);
      expect(results[2]).toBe(true);
    });

    it('SHOULD return false for different objects WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual({ a: 1 }, { a: 2 }),
        isEqual({ a: 1 }, { b: 1 }),
        isEqual({ a: 1, b: 2 }, { a: 1 })
      ];

      // then
      expect(results[0]).toBe(false);
      expect(results[1]).toBe(false);
      expect(results[2]).toBe(false);
    });

    it('SHOULD handle nested arrays WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const result1 = isEqual([[1, 2], [3, 4]], [[1, 2], [3, 4]]);
      const result2 = isEqual([[1, 2], [3, 4]], [[1, 2], [3, 5]]);

      // then
      expect(result1).toBe(true);
      expect(result2).toBe(false);
    });

    it('SHOULD handle nested objects WHEN isEqual is called WHEN condition is met', () => {
      // given
      const obj1 = { a: { b: { c: 1 } } };
      const obj2 = { a: { b: { c: 1 } } };
      const obj3 = { a: { b: { c: 2 } } };

      // when
      const result1 = isEqual(obj1, obj2);
      const result2 = isEqual(obj1, obj3);

      // then
      expect(result1).toBe(true);
      expect(result2).toBe(false);
    });

    it('SHOULD handle arrays with objects WHEN isEqual is called WHEN condition is met', () => {
      // given
      const arr1 = [{ id: 1, name: 'test' }, { id: 2, name: 'other' }];
      const arr2 = [{ id: 1, name: 'test' }, { id: 2, name: 'other' }];
      const arr3 = [{ id: 1, name: 'test' }, { id: 2, name: 'different' }];

      // when
      const result1 = isEqual(arr1, arr2);
      const result2 = isEqual(arr1, arr3);

      // then
      expect(result1).toBe(true);
      expect(result2).toBe(false);
    });

    it('SHOULD handle objects with arrays WHEN isEqual is called WHEN condition is met', () => {
      // given
      const obj1 = { items: [1, 2, 3], name: 'test' };
      const obj2 = { items: [1, 2, 3], name: 'test' };
      const obj3 = { items: [1, 2, 4], name: 'test' };

      // when
      const result1 = isEqual(obj1, obj2);
      const result2 = isEqual(obj1, obj3);

      // then
      expect(result1).toBe(true);
      expect(result2).toBe(false);
    });

    it('SHOULD return false for different types WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual(1, '1'),
        isEqual(null, {}),
        isEqual(undefined, null),
        isEqual('string', 123)
      ];

      // then
      expect(results[0]).toBe(false);
      expect(results[1]).toBe(false);
      expect(results[2]).toBe(false);
      expect(results[3]).toBe(false);
    });

    it('SHOULD handle complex nested structures WHEN isEqual is called WHEN condition is met', () => {
      // given
      const complex1 = {
        user: {
          id: 1,
          name: 'John',
          tags: ['admin', 'user'],
          settings: {
            notifications: true,
            theme: 'dark',
          },
        },
      };
      const complex2 = {
        user: {
          id: 1,
          name: 'John',
          tags: ['admin', 'user'],
          settings: {
            notifications: true,
            theme: 'dark',
          },
        },
      };
      const complex3 = {
        user: {
          id: 1,
          name: 'John',
          tags: ['admin', 'user'],
          settings: {
            notifications: false,
            theme: 'dark',
          },
        },
      };

      // when
      const result1 = isEqual(complex1, complex2);
      const result2 = isEqual(complex1, complex3);

      // then
      expect(result1).toBe(true);
      expect(result2).toBe(false);
    });

    it('SHOULD handle objects with different key order WHEN isEqual is called WHEN condition is met', () => {
      // given
      const obj1 = { a: 1, b: 2, c: 3 };
      const obj2 = { c: 3, b: 2, a: 1 };

      // when
      const result = isEqual(obj1, obj2);

      // then
      expect(result).toBe(true);
    });

    it('SHOULD handle empty arrays and objects WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual([], []),
        isEqual({}, {}),
        isEqual([], {}),
        isEqual({}, [])
      ];

      // then
      expect(results[0]).toBe(true);
      expect(results[1]).toBe(true);
      expect(results[2]).toBe(true);
      expect(results[3]).toBe(true);
    });

    it('SHOULD use reference equality for same reference WHEN isEqual is called WHEN condition is met', () => {
      // given
      const obj = { a: 1 };
      const arr = [1, 2, 3];

      // when
      const result1 = isEqual(obj, obj);
      const result2 = isEqual(arr, arr);

      // then
      expect(result1).toBe(true);
      expect(result2).toBe(true);
    });

    it('SHOULD handle special number values WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual(NaN, NaN),
        isEqual(Infinity, Infinity),
        isEqual(-Infinity, -Infinity),
        isEqual(0, -0)
      ];

      // then
      expect(results[0]).toBe(false);
      expect(results[1]).toBe(true);
      expect(results[2]).toBe(true);
      expect(results[3]).toBe(true);
    });

    it('SHOULD handle objects with null values WHEN isEqual is called WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const results = [
        isEqual({ a: null }, { a: null }),
        isEqual({ a: null }, { a: undefined }),
        isEqual({ a: null }, {})
      ];

      // then
      expect(results[0]).toBe(true);
      expect(results[1]).toBe(false);
      expect(results[2]).toBe(false);
    });
  });
});
