/**
 * AuthSync Tests
 * Testing localStorage to cookie synchronization for authentication
 */

import React from 'react';
import {render, waitFor} from '@testing-library/react';
import AuthSync from '../AuthSync';
import {LOCAL_STORAGE_KEYS} from '@/constants/auth';

describe('AuthSync', () => {
  let cookieStore: Record<string, string> = {};
  let localStorageMock: {
    getItem: jest.Mock;
    setItem: jest.Mock;
    removeItem: jest.Mock;
    clear: jest.Mock;
  };
  let storageListeners: Array<(event: StorageEvent) => void> = [];
  
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    cookieStore = {};
    storageListeners = [];
    

    localStorageMock = {
      getItem: jest.fn(),
      setItem: jest.fn(),
      removeItem: jest.fn(),
      clear: jest.fn(),
    };
    
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true,
    });
    

    Object.defineProperty(document, 'cookie', {
      get: jest.fn(() => {
        return Object.entries(cookieStore)
          .map(([key, value]) => `${key}=${value}`)
          .join('; ');
      }),
      set: jest.fn((value: string) => {
        const [cookiePair] = value.split(';');
        if (cookiePair) {
          
      // given
      // No setup required

      // when
const [key, val] = cookiePair.split('=');
          if (val && !value.includes('1970')) {
            cookieStore[key] = val;

      // then
      // Add assertions here
    
          } else {
            delete cookieStore[key];
          }
        }
      }),
      configurable: true,
    });
    

    window.addEventListener = jest.fn((event: string, handler: any) => {
      if (event === 'storage') {
        storageListeners.push(handler);
      }
    });
    
    window.removeEventListener = jest.fn((event: string, handler: any) => {
      if (event === 'storage') {
        const index = storageListeners.indexOf(handler);
        if (index > -1) {
          storageListeners.splice(index, 1);
        }
      }
    });
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  describe('Initial sync on mount', () => {
    it('SHOULD sync auth data from localStorage to cookies WHEN auth data exists WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'test-secret',
        };
        return data[key] || null;
      });

      // when
      render(<AuthSync />);

      // then
      await waitFor(() => {
        expect(cookieStore['accountId']).toBe('test-account');
        expect(cookieStore['userUid']).toBe('test-user');
        expect(cookieStore['secretKey']).toBe('test-secret');
      });
    });

    it('SHOULD clear cookies WHEN localStorage has no auth data WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockReturnValue(null);
      

      cookieStore = {
        accountId: 'old-account',
        userUid: 'old-user',
        secretKey: 'old-secret',
      };

      // when
      render(<AuthSync />);

      // then
      await waitFor(() => {
        expect(cookieStore['accountId']).toBeUndefined();
        expect(cookieStore['userUid']).toBeUndefined();
        expect(cookieStore['secretKey']).toBeUndefined();
      });
    });

    it('SHOULD clear cookies WHEN localStorage has incomplete auth data WHEN condition is met', async () => {
      // given - missing secretKey
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-user',
        };
        return data[key] || null;
      });

      // when
      render(<AuthSync />);

      // then
      await waitFor(() => {
        expect(cookieStore['accountId']).toBeUndefined();
        expect(cookieStore['userUid']).toBeUndefined();
        expect(cookieStore['secretKey']).toBeUndefined();
      });
    });

    it('SHOULD handle errors during initial sync gracefully WHEN condition is met', async () => {
      // given
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('localStorage error');
      });

      // when
      render(<AuthSync />);

      // then
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Error syncing auth to cookies:',
          expect.any(Error)
        );
      });

      consoleSpy.mockRestore();
    });
  });

  describe('Storage event listener', () => {
    it('SHOULD re-sync cookies WHEN auth-related localStorage changes WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockReturnValue(null);
      const { rerender } = render(<AuthSync />);


      await waitFor(() => {
        expect(cookieStore['accountId']).toBeUndefined();
      });

      // when - simulate storage event for auth key
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'new-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'new-user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'new-secret',
        };
        return data[key] || null;
      });

      const storageEvent = new StorageEvent('storage', {
        key: LOCAL_STORAGE_KEYS.accountId,
        newValue: 'new-account',
        oldValue: null,
      });


      storageListeners.forEach(listener => listener(storageEvent));

      // then
      await waitFor(() => {
        expect(cookieStore['accountId']).toBe('new-account');
        expect(cookieStore['userUid']).toBe('new-user');
        expect(cookieStore['secretKey']).toBe('new-secret');
      });
    });

    it('SHOULD re-sync WHEN userUid changes WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'account',
          [LOCAL_STORAGE_KEYS.userUid]: 'old-user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'secret',
        };
        return data[key] || null;
      });

      render(<AuthSync />);

      // when - change userUid
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'account',
          [LOCAL_STORAGE_KEYS.userUid]: 'new-user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'secret',
        };
        return data[key] || null;
      });

      const storageEvent = new StorageEvent('storage', {
        key: LOCAL_STORAGE_KEYS.userUid,
        newValue: 'new-user',
        oldValue: 'old-user',
      });

      storageListeners.forEach(listener => listener(storageEvent));

      // then
      await waitFor(() => {
        expect(cookieStore['userUid']).toBe('new-user');
      });
    });

    it('SHOULD re-sync WHEN secretKey changes WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'account',
          [LOCAL_STORAGE_KEYS.userUid]: 'user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'old-secret',
        };
        return data[key] || null;
      });

      render(<AuthSync />);

      // when - change secretKey
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'account',
          [LOCAL_STORAGE_KEYS.userUid]: 'user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'new-secret',
        };
        return data[key] || null;
      });

      const storageEvent = new StorageEvent('storage', {
        key: LOCAL_STORAGE_KEYS.secretKey,
        newValue: 'new-secret',
        oldValue: 'old-secret',
      });

      storageListeners.forEach(listener => listener(storageEvent));

      // then
      await waitFor(() => {
        expect(cookieStore['secretKey']).toBe('new-secret');
      });
    });

    it('SHOULD ignore storage events for non-auth keys WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'account',
          [LOCAL_STORAGE_KEYS.userUid]: 'user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'secret',
        };
        return data[key] || null;
      });

      render(<AuthSync />);
      const initialCookieStore = { ...cookieStore };

      // when - non-auth key change
      const storageEvent = new StorageEvent('storage', {
        key: 'someOtherKey',
        newValue: 'value',
        oldValue: null,
      });

      storageListeners.forEach(listener => listener(storageEvent));

      // then - cookies should not change
      await waitFor(() => {
        expect(cookieStore).toEqual(initialCookieStore);
      });
    });

    it('SHOULD handle storage events with null key gracefully WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockReturnValue(null);
      render(<AuthSync />);

      // when - storage event with null key
      const storageEvent = new StorageEvent('storage', {
        key: null,
        newValue: null,
        oldValue: null,
      });

      // then - should not throw
      expect(() => {
        storageListeners.forEach(listener => listener(storageEvent));
      }).not.toThrow();
    });
  });

  describe('Periodic sync', () => {
    it('SHOULD periodically sync auth data every 5 seconds WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockReturnValue(null);
      render(<AuthSync />);


      expect(cookieStore['accountId']).toBeUndefined();

      // when - auth data appears in localStorage after initial render
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'periodic-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'periodic-user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'periodic-secret',
        };
        return data[key] || null;
      });


      jest.advanceTimersByTime(5000);

      // then
      await waitFor(() => {
        expect(cookieStore['accountId']).toBe('periodic-account');
        expect(cookieStore['userUid']).toBe('periodic-user');
        expect(cookieStore['secretKey']).toBe('periodic-secret');
      });
    });

    it('SHOULD clear cookies periodically WHEN auth data is removed WHEN condition is met', async () => {
      // given - start with auth data
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'account',
          [LOCAL_STORAGE_KEYS.userUid]: 'user',
          [LOCAL_STORAGE_KEYS.secretKey]: 'secret',
        };
        return data[key] || null;
      });

      render(<AuthSync />);

      await waitFor(() => {
        expect(cookieStore['accountId']).toBe('account');
      });

      // when - auth data is removed
      localStorageMock.getItem.mockReturnValue(null);


      jest.advanceTimersByTime(5000);

      // then
      await waitFor(() => {
        expect(cookieStore['accountId']).toBeUndefined();
        expect(cookieStore['userUid']).toBeUndefined();
        expect(cookieStore['secretKey']).toBeUndefined();
      });
    });
  });

  describe('Cleanup', () => {
    it('SHOULD remove event listener and clear interval on unmount WHEN condition is met', () => {
      // given
      const { unmount } = render(<AuthSync />);


      const clearIntervalSpy = jest.spyOn(global, 'clearInterval');

      // when
      unmount();

      // then
      expect(window.removeEventListener).toHaveBeenCalledWith(
        'storage',
        expect.any(Function)
      );
      expect(clearIntervalSpy).toHaveBeenCalled();
      
      clearIntervalSpy.mockRestore();
    });
  });



});
