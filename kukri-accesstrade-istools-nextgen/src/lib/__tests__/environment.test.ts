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
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(true);
    });

    it('SHOULD detect development environment WHEN NODE_ENV is development WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.isProduction).toBe(false);
    });

    it('SHOULD detect development environment WHEN NODE_ENV is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_NODE_ENV;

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
      process.env.NEXT_PUBLIC_COUNTRY_CODE = 'VN';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.countryCode).toBe('VN');
    });

    it('SHOULD use default country code ID WHEN COUNTRY_CODE is not set WHEN condition is met', () => {
      // given
      delete process.env.NEXT_PUBLIC_COUNTRY_CODE;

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
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
      process.env.NEXT_PUBLIC_API_URL = 'https://api-id.accesstrade.co.id';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-id.accesstrade.co.id';
      process.env.NEXT_PUBLIC_COUNTRY_CODE = 'ID';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'ID';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';
      delete process.env.NEXT_PUBLIC_MOCK_API_URL;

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
        mockApiUrl: undefined,
      });
    });

    it('SHOULD configure Vietnam environment WHEN VN variables are set WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
      process.env.NEXT_PUBLIC_API_URL = 'https://api-vn.accesstrade.vn';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-vn.accesstrade.vn';
      process.env.NEXT_PUBLIC_COUNTRY_CODE = 'VN';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'VN';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';
      delete process.env.NEXT_PUBLIC_MOCK_API_URL;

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
        mockApiUrl: undefined,
      });
    });

    it('SHOULD configure Thailand environment WHEN TH variables are set WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
      process.env.NEXT_PUBLIC_API_URL = 'https://api-th.accesstrade.co.th';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-th.accesstrade.co.th';
      process.env.NEXT_PUBLIC_COUNTRY_CODE = 'TH';
      process.env.NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE = 'TH';
      process.env.NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED = 'false';
      delete process.env.NEXT_PUBLIC_MOCK_API_URL;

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
        mockApiUrl: undefined,
      });
    });

    it('SHOULD configure multi-country environment WHEN country selection is enabled WHEN condition is met', () => {
      // given
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      process.env.NEXT_PUBLIC_API_URL = 'https://api-dev.accesstrade.com';
      process.env.NEXT_PUBLIC_ISTOOLS_URL = 'https://istools-dev.accesstrade.com';
      process.env.NEXT_PUBLIC_COUNTRY_CODE = 'ID';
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
      process.env.NEXT_PUBLIC_COUNTRY_CODE = '';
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
      process.env.NEXT_PUBLIC_NODE_ENV = 'test';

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
      const originalNodeEnv = process.env.NEXT_PUBLIC_NODE_ENV;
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
      process.env.NEXT_PUBLIC_NODE_ENV = 'production';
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
      process.env.NEXT_PUBLIC_NODE_ENV = 'development';
      delete process.env.NEXT_PUBLIC_API_URL;
      delete process.env.NEXT_PUBLIC_ISTOOLS_URL;
      delete process.env.NEXT_PUBLIC_COUNTRY_CODE;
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
      let { currentEnv } = require('../environment');

      // then
      // Add assertions here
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

  describe('Mock API Configuration', () => {
    it('SHOULD set mock API URL WHEN NEXT_PUBLIC_MOCK_API_URL is provided', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_API_URL = 'https://mock.apidog.com/m1/123456';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockApiUrl).toBe('https://mock.apidog.com/m1/123456');
    });

    it('SHOULD set mockApiUrl to undefined WHEN NEXT_PUBLIC_MOCK_API_URL is not set', () => {
      // given
      delete process.env.NEXT_PUBLIC_MOCK_API_URL;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockApiUrl).toBeUndefined();
    });

    it('SHOULD parse mock delay as number WHEN NEXT_PUBLIC_MOCK_DELAY is provided', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_DELAY = '1500';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockDelay).toBe(1500);
      expect(typeof currentEnv.mockDelay).toBe('number');
    });

    it('SHOULD set mockDelay to undefined WHEN NEXT_PUBLIC_MOCK_DELAY is not set', () => {
      // given
      delete process.env.NEXT_PUBLIC_MOCK_DELAY;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockDelay).toBeUndefined();
    });

    it('SHOULD parse mock endpoints as array WHEN NEXT_PUBLIC_MOCK_ENDPOINTS is provided', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_ENDPOINTS = '/api/campaigns,/api/users,/api/reports/*';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockEndpoints).toEqual(['/api/campaigns', '/api/users', '/api/reports/*']);
      expect(Array.isArray(currentEnv.mockEndpoints)).toBe(true);
      expect(currentEnv.mockEndpoints).toHaveLength(3);
    });

    it('SHOULD trim whitespace from mock endpoints WHEN parsing comma-separated list', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_ENDPOINTS = '/api/campaigns , /api/users , /api/reports/*';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockEndpoints).toEqual(['/api/campaigns', '/api/users', '/api/reports/*']);
    });

    it('SHOULD set mockEndpoints to undefined WHEN NEXT_PUBLIC_MOCK_ENDPOINTS is not set', () => {
      // given
      delete process.env.NEXT_PUBLIC_MOCK_ENDPOINTS;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockEndpoints).toBeUndefined();
    });

    it('SHOULD parse mock error rate as number WHEN NEXT_PUBLIC_MOCK_ERROR_RATE is provided', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_ERROR_RATE = '15.5';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockErrorRate).toBe(15.5);
      expect(typeof currentEnv.mockErrorRate).toBe('number');
    });

    it('SHOULD set mockErrorRate to undefined WHEN NEXT_PUBLIC_MOCK_ERROR_RATE is not set', () => {
      // given
      delete process.env.NEXT_PUBLIC_MOCK_ERROR_RATE;

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockErrorRate).toBeUndefined();
    });

    it('SHOULD configure complete mock environment WHEN all mock variables are set', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_API_URL = 'https://mock.apidog.com/m1/123456';
      process.env.NEXT_PUBLIC_MOCK_DELAY = '2000';
      process.env.NEXT_PUBLIC_MOCK_ENDPOINTS = '/api/campaigns,/api/users';
      process.env.NEXT_PUBLIC_MOCK_ERROR_RATE = '10';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockApiUrl).toBe('https://mock.apidog.com/m1/123456');
      expect(currentEnv.mockDelay).toBe(2000);
      expect(currentEnv.mockEndpoints).toEqual(['/api/campaigns', '/api/users']);
      expect(currentEnv.mockErrorRate).toBe(10);
    });

    it('SHOULD handle zero mock delay WHEN NEXT_PUBLIC_MOCK_DELAY is 0', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_DELAY = '0';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockDelay).toBe(0);
    });

    it('SHOULD handle zero mock error rate WHEN NEXT_PUBLIC_MOCK_ERROR_RATE is 0', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_ERROR_RATE = '0';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockErrorRate).toBe(0);
    });

    it('SHOULD handle single mock endpoint WHEN NEXT_PUBLIC_MOCK_ENDPOINTS has one value', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_ENDPOINTS = '/api/campaigns';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockEndpoints).toEqual(['/api/campaigns']);
      expect(currentEnv.mockEndpoints).toHaveLength(1);
    });

    it('SHOULD handle empty string for mock API URL WHEN NEXT_PUBLIC_MOCK_API_URL is empty', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_API_URL = '';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockApiUrl).toBe('');
    });

    it('SHOULD handle NaN for mock delay WHEN NEXT_PUBLIC_MOCK_DELAY is invalid', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_DELAY = 'invalid';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockDelay).toBeNaN();
    });

    it('SHOULD handle NaN for mock error rate WHEN NEXT_PUBLIC_MOCK_ERROR_RATE is invalid', () => {
      // given
      process.env.NEXT_PUBLIC_MOCK_ERROR_RATE = 'invalid';

      // when
      const { currentEnv } = require('../environment');

      // then
      expect(currentEnv.mockErrorRate).toBeNaN();
    });
  });
});
