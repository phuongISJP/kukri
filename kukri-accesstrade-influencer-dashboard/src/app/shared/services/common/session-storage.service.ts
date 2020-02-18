import {FactoryProvider, InjectionToken, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';

export const SESSION_STORAGE = new InjectionToken('SessionStorageToken');

export function sessionStorageFactory(platformId: Object): Storage {
  if (isPlatformBrowser(platformId)) {
    return sessionStorage;
  } else {
    return {
      length: 0,
      clear: () => {},
      getItem: () => null,
      key: () => null,
      removeItem: () => {},
      setItem: () => {}
    };
  }
}

export const sessionStorageProvider: FactoryProvider = {
  provide: SESSION_STORAGE,
  useFactory: sessionStorageFactory,
  deps: [PLATFORM_ID]
};

export const SESSION_STORAGE_PROVIDERS = [
  sessionStorageProvider
];
