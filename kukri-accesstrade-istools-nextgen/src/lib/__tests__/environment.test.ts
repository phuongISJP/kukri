/**
 * Environment Configuration Tests
 * Tests environment detection and configuration based on process.env
 */

describe('environment', () => {
  
  const originalEnv = process.env;

  beforeEach(() => {

    jest.resetModules();

    process.env = { ...originalEnv };
  });

  afterEach(() => {

    process.env = originalEnv;
  });

  describe('currentEnv', () => {
    it('SHOULD detect production environment WHEN NODE_ENV is production WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'production',
        writable: true,
        configurable: true
      });

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(true);

      Object.defineProperty(process.env, 'NODE_ENV', {
        value: originalNodeEnv,
        writable: true,
        configurable: true
      });
    });

    it('SHOULD detect development environment WHEN NODE_ENV is development WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'development',
        writable: true,
        configurable: true
      });

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(false);

      // cleanup
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: originalNodeEnv,
        writable: true,
        configurable: true
      });
    });

    it('SHOULD detect development environment WHEN NODE_ENV is not set WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: undefined,
        writable: true,
        configurable: true
      });

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(false);
    });

    it('SHOULD use provided API URL WHEN NEXT_PUBLIC_API_URL is set WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_API_URL = 'https://custom-api.example.com';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.apiUrl).toBe('https://custom-api.example.com');
    });

    it('SHOULD use default API URL WHEN NEXT_PUBLIC_API_URL is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_API_URL;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.apiUrl).toBe('https://gurkha-staging.accesstrade.co.id');
    });

    it('SHOULD use provided ISTools URL WHEN NEXT_PUBLIC_ISTOOLS_URL is set WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://custom-istools.example.com';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.istoolsUrl).toBe('https://custom-istools.example.com');
    });

    it('SHOULD use default ISTools URL WHEN NEXT_PUBLIC_ISTOOLS_URL is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_ISTOOLS_URL;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.istoolsUrl).toBe('http://st-istools-id.asean-accesstrade.net/istools-id');
    });

    it('SHOULD use provided country code WHEN COUNTRY_CODE is set WHEN condition is met', () => {
      // given
      process.env.COUNTRY_CODE = 'VN';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.countryCode).toBe('VN');
    });

    it('SHOULD use default country code ID WHEN COUNTRY_CODE is not set WHEN condition is met', () => {
      // given
      delete process.env.COUNTRY_CODE;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.countryCode).toBe('ID');
    });

    it('SHOULD enable country selection WHEN NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED is true WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'true';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isCountrySelectionEnabled).toBe(true);
    });

    it('SHOULD disable country selection WHEN NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED is false WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isCountrySelectionEnabled).toBe(false);
    });

    it('SHOULD disable country selection WHEN NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isCountrySelectionEnabled).toBe(false);
    });

    it('SHOULD use provided default country code WHEN NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE is set WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'TH';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.defaultSelectedCountryCode).toBe('TH');
    });

    it('SHOULD use default country code ID WHEN NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.defaultSelectedCountryCode).toBe('ID');
    });

    it('SHOULD configure Indonesia environment WHEN ID variables are set WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'production',
        writable: true,
        configurable: true
      });
      process.env.NEXT_PUBLIC_API_URL = 'https://api-id.accesstrade.co.id';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-id.accesstrade.co.id';
      process.env.COUNTRY_CODE = 'ID';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'ID';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv).toEqual({
        isProduction: true,
        apiUrl: 'https://api-id.accesstrade.co.id',
        istoolsUrl: 'https://istools-id.accesstrade.co.id',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      });
    });

    it('SHOULD configure Vietnam environment WHEN VN variables are set WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'production',
        writable: true,
        configurable: true
      });
      process.env.NEXT_PUBLIC_API_URL = 'https://api-vn.accesstrade.vn';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-vn.accesstrade.vn';
      process.env.COUNTRY_CODE = 'VN';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'VN';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv).toEqual({
        isProduction: true,
        apiUrl: 'https://api-vn.accesstrade.vn',
        istoolsUrl: 'https://istools-vn.accesstrade.vn',
        countryCode: 'VN',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'VN',
      });
    });

    it('SHOULD configure Thailand environment WHEN TH variables are set WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'production',
        writable: true,
        configurable: true
      });
      process.env.NEXT_PUBLIC_API_URL = 'https://api-th.accesstrade.co.th';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-th.accesstrade.co.th';
      process.env.COUNTRY_CODE = 'TH';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'TH';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv).toEqual({
        isProduction: true,
        apiUrl: 'https://api-th.accesstrade.co.th',
        istoolsUrl: 'https://istools-th.accesstrade.co.th',
        countryCode: 'TH',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'TH',
      });
    });

    it('SHOULD configure multi-country environment WHEN country selection is enabled WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'development',
        writable: true,
        configurable: true
      });
      process.env.NEXT_PUBLIC_API_URL = 'https://api-dev.accesstrade.com';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-dev.accesstrade.com';
      process.env.COUNTRY_CODE = 'ID';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'true';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'VN';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isCountrySelectionEnabled).toBe(true);
      expect(currentEnv.defaultSelectedCountryCode).toBe('VN');
      expect(currentEnv.countryCode).toBe('ID');
    });

    it('SHOULD handle empty string environment variables WHEN variables are empty WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_API_URL = '';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = '';
      process.env.COUNTRY_CODE = '';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = '';

      // when
      const { currentEnv } = require('../environment');

      // then

      expect(currentEnv.apiUrl).toBe('https://gurkha-staging.accesstrade.co.id');
      expect(currentEnv.istoolsUrl).toBe('http://st-istools-id.asean-accesstrade.net/istools-id');
      expect(currentEnv.countryCode).toBe('ID');
      expect(currentEnv.defaultSelectedCountryCode).toBe('ID');
    });

    it('SHOULD handle test environment WHEN NODE_ENV is test WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'test',
        writable: true,
        configurable: true
      });

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(false);
    });

    it('SHOULD export EnvironmentConfig interface WHEN module is imported WHEN condition is met', () => {
      // when
      const environment = require('../environment');

      // then
      expect(environment).toHaveProperty('currentEnv');
      expect(typeof environment.currentEnv).toBe('object');
    });

    it('SHOULD provide consistent config WHEN accessed multiple times WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'production',
        writable: true,
        configurable: true
      });
      process.env.NEXT_PUBLIC_API_URL = 'https://api.example.com';

      // when
      const { currentEnv: env1 } = require('../environment');
      const { currentEnv: env2 } = require('../environment');

      // then
      expect(env1).toBe(env2);
      expect(env1.apiUrl).toBe(env2.apiUrl);
    });

    it('SHOULD handle staging environment WHEN staging variables are set WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'production',
        writable: true,
        configurable: true
      });
      process.env.NEXT_PUBLIC_API_URL = 'https://gurkha-staging.accesstrade.co.id';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'http://st-istools-id.asean-accesstrade.net/istools-id';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(true);
      expect(currentEnv.apiUrl).toContain('staging');
    });

    it('SHOULD handle local development WHEN minimal env is set WHEN condition is met', () => {
      // given
      const originalNodeEnv = process.env.NODE_ENV;
      Object.defineProperty(process.env, 'NODE_ENV', {
        value: 'development',
        writable: true,
        configurable: true
      });
      delete process.env.NEXT_PUBLIC_API_URL;
      delete process.env.NEXT_PUBLIC_ISTOOLS_URL;
      delete process.env.COUNTRY_CODE;
      delete process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED;
      delete process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(false);
      expect(currentEnv.apiUrl).toBe('https://gurkha-staging.accesstrade.co.id');
      expect(currentEnv.istoolsUrl).toBe('http://st-istools-id.asean-accesstrade.net/istools-id');
      expect(currentEnv.countryCode).toBe('ID');
      expect(currentEnv.isCountrySelectionEnabled).toBe(false);
      expect(currentEnv.defaultSelectedCountryCode).toBe('ID');
    });

    it('SHOULD handle various truthy/falsy values for country selection WHEN different values are set WHEN condition is met', () => {

      
      // given
      // No setup required

      // when
process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'true';
      let { currentEnv

      // then
      // Add assertions here
     } = require('../environment');
      expect(currentEnv.isCountrySelectionEnabled).toBe(true);


      jest.resetModules();


      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'yes';
      ({ currentEnv } = require('../environment'));
      expect(currentEnv.isCountrySelectionEnabled).toBe(false);


      jest.resetModules();


      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = '1';
      ({ currentEnv } = require('../environment'));
      expect(currentEnv.isCountrySelectionEnabled).toBe(false);
    });
  });
});
