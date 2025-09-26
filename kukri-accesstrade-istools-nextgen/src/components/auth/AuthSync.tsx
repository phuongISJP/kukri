'use client';

import { useEffect, useState } from 'react';
import { LOCAL_STORAGE_KEYS } from '@/constants/auth';

/**
 * Component that syncs localStorage authentication data with cookies
 * This allows the server-side middleware to detect authentication status
 */
export default function AuthSync() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const syncAuthToCookies = () => {
      try {
        if (typeof window === 'undefined' || !window.localStorage) {
          return;
        }

        const accountId = localStorage.getItem(LOCAL_STORAGE_KEYS.accountId);
        const userUid = localStorage.getItem(LOCAL_STORAGE_KEYS.userUid);
        const secretKey = localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey);

        if (accountId && userUid && secretKey) {
          document.cookie = `accountId=${accountId}; path=/; max-age=86400; SameSite=Strict`;
          document.cookie = `userUid=${userUid}; path=/; max-age=86400; SameSite=Strict`;
          document.cookie = `secretKey=${secretKey}; path=/; max-age=86400; SameSite=Strict`;
        } else {
          document.cookie = 'accountId=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
          document.cookie = 'userUid=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
          document.cookie = 'secretKey=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        }
      } catch (error) {
        console.error('Error syncing auth to cookies:', error);
      }
    };

    syncAuthToCookies();

    const handleStorageChange = (event: StorageEvent) => {
      if (
        event.key &&
        (Object.values(LOCAL_STORAGE_KEYS) as string[]).includes(event.key)
      ) {
        syncAuthToCookies();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    const interval = setInterval(syncAuthToCookies, 5000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [isClient]);

  return null;
}
