/**
 * CFD Transformers Tests
 * Tests transformation functions between API and frontend CFD configuration formats
 */

import {
  toApiRequestFormat,
  fromApiResponseFormat,
  fromApiResponseArrayFormat,
} from '../cfdTransformers';
import type {
  CFDConfiguration,
  ClickFloodDetectionConfigApiResponse,
} from '@/types/cfd';
import { CFD_CONFIG_LEVELS } from '@/constants/cfd';

describe('cfdTransformers', () => {
  const mockConsoleLog = jest.spyOn(console, 'log').mockImplementation();
  const mockConsoleError = jest.spyOn(console, 'error').mockImplementation();

  beforeEach(() => {
    mockConsoleLog.mockClear();
    mockConsoleError.mockClear();
  });

  afterAll(() => {
    mockConsoleLog.mockRestore();
    mockConsoleError.mockRestore();
  });

  describe('toApiRequestFormat', () => {
    it('SHOULD transform complete configuration with all fields WHEN all fields are provided WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 123,
        siteIds: [1, 2, 3],
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 500,
        enableDetectHour: true,
        dayThreshold: 1000,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: ['test@example.com', 'admin@example.com'],
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result).toEqual({
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 123,
        siteIds: [1, 2, 3],
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 500,
        enableDetectHour: true,
        dayThreshold: 1000,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: ['test@example.com', 'admin@example.com'],
      });
    });

    it('SHOULD transform minimal configuration with only required fields WHEN only configLevel is provided WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result).toEqual({
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 0,
        enableDetectMinute: false,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 0,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
      });
    });

    it('SHOULD apply default values using nullish coalescing WHEN fields are undefined WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN_SITE,
        campaignId: undefined,
        siteIds: undefined,
        minuteThreshold: undefined,
        enableDetectMinute: undefined,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result).toEqual({
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN_SITE,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 0,
        enableDetectMinute: false,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 0,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
      });
    });

    it('SHOULD preserve null values for optional fields WHEN fields are explicitly null WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        emailRecipients: undefined,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result.campaignId).toBeNull();
      expect(result.siteIds).toBeNull();
      expect(result.emailRecipients).toBeNull();
    });

    it('SHOULD preserve false boolean values WHEN boolean fields are false WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        enableDetectMinute: false,
        enableDetectHour: false,
        enableDetectDay: false,
        enableNotification: false,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result.enableDetectMinute).toBe(false);
      expect(result.enableDetectHour).toBe(false);
      expect(result.enableDetectDay).toBe(false);
      expect(result.enableNotification).toBe(false);
    });

    it('SHOULD preserve zero threshold values WHEN threshold values are 0 WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        minuteThreshold: 0,
        hourThreshold: 0,
        dayThreshold: 0,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result.minuteThreshold).toBe(0);
      expect(result.hourThreshold).toBe(0);
      expect(result.dayThreshold).toBe(0);
    });

    it('SHOULD map field names correctly WHEN transforming to API format WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        minuteThreshold: 50,
        hourThreshold: 200,
        dayThreshold: 500,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result).toHaveProperty('minuteThreshold', 50);
      expect(result).toHaveProperty('hourThreshold', 200);
      expect(result).toHaveProperty('dayThreshold', 500);
    });

    it('SHOULD handle empty configuration object WHEN empty object is provided WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {};

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result).toEqual({
        campaignId: null,
        siteIds: null,
        minuteThreshold: 0,
        enableDetectMinute: false,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 0,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
      });
      expect(result).not.toHaveProperty('configLevel');
    });

    it('SHOULD handle partial configuration with mixed values WHEN some fields have values and others are undefined WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 456,
        minuteThreshold: 75,
        enableDetectMinute: true,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result).toEqual({
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 456,
        siteIds: null,
        minuteThreshold: 75,
        enableDetectMinute: true,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 0,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
      });
    });

    it('SHOULD handle large threshold values WHEN threshold values are very large WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        minuteThreshold: 999999,
        hourThreshold: 9999999,
        dayThreshold: 49999999,
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result.minuteThreshold).toBe(999999);
      expect(result.hourThreshold).toBe(9999999);
      expect(result.dayThreshold).toBe(49999999);
    });

    it('SHOULD handle empty arrays WHEN siteIds and emailRecipients are empty arrays WHEN condition is met', () => {
      // given
      const rule: Partial<CFDConfiguration> = {
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN_SITE,
        siteIds: [],
        emailRecipients: [],
      };

      // when
      const result = toApiRequestFormat(rule);

      // then
      expect(result.siteIds).toEqual([]);
      expect(result.emailRecipients).toEqual([]);
    });
  });

  describe('fromApiResponseFormat', () => {
    it('SHOULD transform valid API response with all fields populated WHEN complete response is provided WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 1,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 123,
        siteIds: [1, 2, 3],
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 500,
        enableDetectHour: true,
        dayThreshold: 1000,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: ['test@example.com', 'admin@example.com'],
        status: true,
        updatedOn: '2025-10-24T10:00:00Z',
        createdOn: '2025-10-20T10:00:00Z',
        createdBy: 'admin',
        updatedBy: 'admin',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result).toEqual({
        id: 1,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 123,
        siteIds: [1, 2, 3],
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 500,
        enableDetectHour: true,
        dayThreshold: 1000,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: ['test@example.com', 'admin@example.com'],
        status: true,
        updatedOn: '2025-10-24T10:00:00Z',
        createdOn: '2025-10-20T10:00:00Z',
        createdBy: 'admin',
        updatedBy: 'admin',
      });
    });

    it('SHOULD handle emailRecipients as array WHEN emailRecipients is array WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 2,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 50,
        enableDetectMinute: true,
        hourThreshold: 200,
        enableDetectHour: false,
        dayThreshold: 500,
        enableDetectDay: false,
        enableNotification: true,
        emailRecipients: ['user1@example.com', 'user2@example.com', 'user3@example.com'],
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual(['user1@example.com', 'user2@example.com', 'user3@example.com']);
      expect(Array.isArray(result.emailRecipients)).toBe(true);
    });

    it('SHOULD handle emailRecipients as comma-separated string WHEN emailRecipients is string WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 3,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 456,
        siteIds: null,
        minuteThreshold: 75,
        enableDetectMinute: true,
        hourThreshold: 300,
        enableDetectHour: true,
        dayThreshold: 800,
        enableDetectDay: false,
        enableNotification: true,
        emailRecipients: 'user1@example.com,user2@example.com,user3@example.com',
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual(['user1@example.com', 'user2@example.com', 'user3@example.com']);
      expect(Array.isArray(result.emailRecipients)).toBe(true);
    });

    it('SHOULD handle emailRecipients as null WHEN emailRecipients is null WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 4,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 400,
        enableDetectHour: false,
        dayThreshold: 1000,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual([]);
      expect(Array.isArray(result.emailRecipients)).toBe(true);
    });

    it('SHOULD filter out empty email strings WHEN emailRecipients array contains empty strings WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 5,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 789,
        siteIds: [5, 6],
        minuteThreshold: 60,
        enableDetectMinute: true,
        hourThreshold: 250,
        enableDetectHour: true,
        dayThreshold: 700,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: ['valid@example.com', '', 'another@example.com', ''],
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual(['valid@example.com', 'another@example.com']);
      expect(result.emailRecipients).toHaveLength(2);
    });

    it('SHOULD trim email strings and filter empty ones WHEN emailRecipients contains whitespace WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 6,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN_SITE,
        campaignId: 111,
        siteIds: [7, 8, 9],
        minuteThreshold: 80,
        enableDetectMinute: true,
        hourThreshold: 350,
        enableDetectHour: false,
        dayThreshold: 900,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: '  user1@example.com  ,  user2@example.com  ,   ,  user3@example.com  ',
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual(['user1@example.com', 'user2@example.com', 'user3@example.com']);
    });

    it('SHOULD apply default values for optional fields WHEN optional fields are missing WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 7,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 0,
        enableDetectMinute: false,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 0,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
        // status, createdOn, createdBy, updatedBy are missing
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.status).toBe(true); // Default value
      expect(result.createdOn).toBeUndefined();
      expect(result.createdBy).toBeUndefined();
      expect(result.updatedBy).toBeUndefined();
    });

    it('SHOULD default status to true WHEN status is undefined WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 8,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 222,
        siteIds: null,
        minuteThreshold: 90,
        enableDetectMinute: true,
        hourThreshold: 400,
        enableDetectHour: true,
        dayThreshold: 1100,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
        status: undefined,
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.status).toBe(true);
    });

    it('SHOULD default threshold values to 0 WHEN threshold values are undefined WHEN condition is met', () => {
      // given
      const apiResponse = {
        id: 9,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: undefined,
        enableDetectMinute: false,
        hourThreshold: undefined,
        enableDetectHour: false,
        dayThreshold: undefined,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
      } as unknown as ClickFloodDetectionConfigApiResponse;

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.minuteThreshold).toBe(0);
      expect(result.hourThreshold).toBe(0);
      expect(result.dayThreshold).toBe(0);
    });

    it('SHOULD default enable flags to false WHEN enable flags are undefined WHEN condition is met', () => {
      // given
      const apiResponse = {
        id: 10,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 333,
        siteIds: null,
        minuteThreshold: 100,
        enableDetectMinute: undefined,
        hourThreshold: 500,
        enableDetectHour: undefined,
        dayThreshold: 1000,
        enableDetectDay: undefined,
        enableNotification: undefined,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
      } as unknown as ClickFloodDetectionConfigApiResponse;

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.enableDetectMinute).toBe(false);
      expect(result.enableDetectHour).toBe(false);
      expect(result.enableDetectDay).toBe(false);
      expect(result.enableNotification).toBe(false);
    });

    it('SHOULD throw error WHEN apiResponse is null WHEN condition is met', () => {
      // given
      const nullResponse = null as unknown as ClickFloodDetectionConfigApiResponse;

      // when/then
      expect(() => fromApiResponseFormat(nullResponse)).toThrow('Invalid API response: apiResponse is null or undefined');
    });

    it('SHOULD throw error WHEN apiResponse is undefined WHEN condition is met', () => {
      // given
      const undefinedResponse = undefined as unknown as ClickFloodDetectionConfigApiResponse;

      // when/then
      expect(() => fromApiResponseFormat(undefinedResponse)).toThrow('Invalid API response: apiResponse is null or undefined');
    });


    it('SHOULD map field names correctly WHEN transforming from API format WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 12,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 444,
        siteIds: [10, 11],
        minuteThreshold: 150,
        enableDetectMinute: true,
        hourThreshold: 700,
        enableDetectHour: true,
        dayThreshold: 1500,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: 'test@example.com',
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result).toHaveProperty('minuteThreshold', 150);
      expect(result).toHaveProperty('hourThreshold', 700);
      expect(result).toHaveProperty('dayThreshold', 1500);
    });

    it('SHOULD handle emailRecipients with only whitespace WHEN emailRecipients contains only spaces WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 13,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 500,
        enableDetectHour: false,
        dayThreshold: 1000,
        enableDetectDay: false,
        enableNotification: true,
        emailRecipients: '   ,   ,   ',
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual([]);
    });

    it('SHOULD handle emailRecipients array with whitespace-only strings WHEN array contains whitespace WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 14,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 555,
        siteIds: null,
        minuteThreshold: 110,
        enableDetectMinute: true,
        hourThreshold: 550,
        enableDetectHour: true,
        dayThreshold: 1100,
        enableDetectDay: false,
        enableNotification: true,
        emailRecipients: ['valid@example.com', '   ', '', '  \t  ', 'another@example.com'],
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual(['valid@example.com', 'another@example.com']);
    });

    it('SHOULD preserve false status WHEN status is explicitly false WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 15,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 100,
        enableDetectMinute: false,
        hourThreshold: 500,
        enableDetectHour: false,
        dayThreshold: 1000,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        status: false,
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.status).toBe(false);
    });

    it('SHOULD handle zero threshold values WHEN thresholds are 0 WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 16,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 666,
        siteIds: null,
        minuteThreshold: 0,
        enableDetectMinute: false,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 0,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.minuteThreshold).toBe(0);
      expect(result.hourThreshold).toBe(0);
      expect(result.dayThreshold).toBe(0);
    });

    it('SHOULD handle empty emailRecipients string WHEN emailRecipients is empty string WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 17,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: 100,
        enableDetectMinute: true,
        hourThreshold: 500,
        enableDetectHour: false,
        dayThreshold: 1000,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: '',
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual([]);
    });

    it('SHOULD handle empty emailRecipients array WHEN emailRecipients is empty array WHEN condition is met', () => {
      // given
      const apiResponse: ClickFloodDetectionConfigApiResponse = {
        id: 18,
        configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
        campaignId: 777,
        siteIds: [12, 13],
        minuteThreshold: 130,
        enableDetectMinute: true,
        hourThreshold: 650,
        enableDetectHour: true,
        dayThreshold: 1300,
        enableDetectDay: true,
        enableNotification: true,
        emailRecipients: [],
        updatedOn: '2025-10-24T10:00:00Z',
      };

      // when
      const result = fromApiResponseFormat(apiResponse);

      // then
      expect(result.emailRecipients).toEqual([]);
    });
  });

  describe('fromApiResponseArrayFormat', () => {
    it('SHOULD transform array with multiple valid responses WHEN array contains multiple items WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = [
        {
          id: 1,
          configLevel: CFD_CONFIG_LEVELS.GLOBAL,
          campaignId: null,
          siteIds: null,
          minuteThreshold: 100,
          enableDetectMinute: true,
          hourThreshold: 500,
          enableDetectHour: false,
          dayThreshold: 1000,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: null,
          updatedOn: '2025-10-24T10:00:00Z',
        },
        {
          id: 2,
          configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
          campaignId: 123,
          siteIds: null,
          minuteThreshold: 200,
          enableDetectMinute: true,
          hourThreshold: 800,
          enableDetectHour: true,
          dayThreshold: 2000,
          enableDetectDay: false,
          enableNotification: true,
          emailRecipients: 'admin@example.com',
          updatedOn: '2025-10-24T11:00:00Z',
        },
        {
          id: 3,
          configLevel: CFD_CONFIG_LEVELS.CAMPAIGN_SITE,
          campaignId: 456,
          siteIds: [1, 2, 3],
          minuteThreshold: 150,
          enableDetectMinute: true,
          hourThreshold: 600,
          enableDetectHour: true,
          dayThreshold: 1500,
          enableDetectDay: true,
          enableNotification: true,
          emailRecipients: ['user1@example.com', 'user2@example.com'],
          updatedOn: '2025-10-24T12:00:00Z',
        },
      ];

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      expect(result).toHaveLength(3);
      expect(result[0].id).toBe(1);
      expect(result[0].configLevel).toBe(CFD_CONFIG_LEVELS.GLOBAL);
      expect(result[0].minuteThreshold).toBe(100);
      expect(result[1].id).toBe(2);
      expect(result[1].configLevel).toBe(CFD_CONFIG_LEVELS.CAMPAIGN);
      expect(result[1].campaignId).toBe(123);
      expect(result[1].emailRecipients).toEqual(['admin@example.com']);
      expect(result[2].id).toBe(3);
      expect(result[2].configLevel).toBe(CFD_CONFIG_LEVELS.CAMPAIGN_SITE);
      expect(result[2].siteIds).toEqual([1, 2, 3]);
      expect(result[2].emailRecipients).toEqual(['user1@example.com', 'user2@example.com']);
    });

    it('SHOULD return empty array WHEN input array is empty WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = [];

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('SHOULD transform array with single response WHEN array contains one item WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = [
        {
          id: 1,
          configLevel: CFD_CONFIG_LEVELS.GLOBAL,
          campaignId: null,
          siteIds: null,
          minuteThreshold: 100,
          enableDetectMinute: true,
          hourThreshold: 500,
          enableDetectHour: false,
          dayThreshold: 1000,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: null,
          updatedOn: '2025-10-24T10:00:00Z',
        },
      ];

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(1);
      expect(result[0].minuteThreshold).toBe(100);
      expect(result[0].emailRecipients).toEqual([]);
    });

    it('SHOULD preserve array order WHEN transforming array WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = [
        {
          id: 5,
          configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
          campaignId: 500,
          siteIds: null,
          minuteThreshold: 50,
          enableDetectMinute: true,
          hourThreshold: 250,
          enableDetectHour: false,
          dayThreshold: 500,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: null,
          updatedOn: '2025-10-24T10:00:00Z',
        },
        {
          id: 3,
          configLevel: CFD_CONFIG_LEVELS.GLOBAL,
          campaignId: null,
          siteIds: null,
          minuteThreshold: 30,
          enableDetectMinute: true,
          hourThreshold: 150,
          enableDetectHour: false,
          dayThreshold: 300,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: null,
          updatedOn: '2025-10-24T09:00:00Z',
        },
        {
          id: 7,
          configLevel: CFD_CONFIG_LEVELS.CAMPAIGN_SITE,
          campaignId: 700,
          siteIds: [7, 8],
          minuteThreshold: 70,
          enableDetectMinute: true,
          hourThreshold: 350,
          enableDetectHour: true,
          dayThreshold: 700,
          enableDetectDay: false,
          enableNotification: true,
          emailRecipients: 'test@example.com',
          updatedOn: '2025-10-24T11:00:00Z',
        },
      ];

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      expect(result).toHaveLength(3);
      expect(result[0].id).toBe(5);
      expect(result[1].id).toBe(3);
      expect(result[2].id).toBe(7);
    });

    it('SHOULD transform each item correctly WHEN array contains mixed data WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = [
        {
          id: 1,
          configLevel: CFD_CONFIG_LEVELS.GLOBAL,
          campaignId: null,
          siteIds: null,
          minuteThreshold: 100,
          enableDetectMinute: true,
          hourThreshold: 500,
          enableDetectHour: false,
          dayThreshold: 1000,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: null,
          status: true,
          updatedOn: '2025-10-24T10:00:00Z',
        },
        {
          id: 2,
          configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
          campaignId: 888,
          siteIds: null,
          minuteThreshold: 0,
          enableDetectMinute: false,
          hourThreshold: 0,
          enableDetectHour: false,
          dayThreshold: 0,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: 'user1@example.com,user2@example.com',
          status: false,
          updatedOn: '2025-10-24T11:00:00Z',
        },
      ];

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      expect(result[0].status).toBe(true);
      expect(result[0].emailRecipients).toEqual([]);
      expect(result[0].minuteThreshold).toBe(100);
      expect(result[1].status).toBe(false);
      expect(result[1].emailRecipients).toEqual(['user1@example.com', 'user2@example.com']);
      expect(result[1].minuteThreshold).toBe(0);
    });

    it('SHOULD call fromApiResponseFormat for each item WHEN transforming array WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = [
        {
          id: 1,
          configLevel: CFD_CONFIG_LEVELS.GLOBAL,
          campaignId: null,
          siteIds: null,
          minuteThreshold: 100,
          enableDetectMinute: true,
          hourThreshold: 500,
          enableDetectHour: false,
          dayThreshold: 1000,
          enableDetectDay: false,
          enableNotification: false,
          emailRecipients: null,
          updatedOn: '2025-10-24T10:00:00Z',
        },
        {
          id: 2,
          configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
          campaignId: 999,
          siteIds: null,
          minuteThreshold: 200,
          enableDetectMinute: true,
          hourThreshold: 800,
          enableDetectHour: true,
          dayThreshold: 2000,
          enableDetectDay: false,
          enableNotification: true,
          emailRecipients: 'admin@example.com',
          updatedOn: '2025-10-24T11:00:00Z',
        },
      ];

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      // Verify each item was transformed correctly
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe(1);
      expect(result[1].id).toBe(2);
      expect(result[1].emailRecipients).toEqual(['admin@example.com']);
    });

    it('SHOULD handle large arrays WHEN array contains many items WHEN condition is met', () => {
      // given
      const apiResponses: ClickFloodDetectionConfigApiResponse[] = Array.from({ length: 100 }, (_, i) => ({
        id: i + 1,
        configLevel: CFD_CONFIG_LEVELS.GLOBAL,
        campaignId: null,
        siteIds: null,
        minuteThreshold: (i + 1) * 10,
        enableDetectMinute: true,
        hourThreshold: (i + 1) * 50,
        enableDetectHour: false,
        dayThreshold: (i + 1) * 100,
        enableDetectDay: false,
        enableNotification: false,
        emailRecipients: null,
        updatedOn: '2025-10-24T10:00:00Z',
      }));

      // when
      const result = fromApiResponseArrayFormat(apiResponses);

      // then
      expect(result).toHaveLength(100);
      expect(result[0].id).toBe(1);
      expect(result[0].minuteThreshold).toBe(10);
      expect(result[99].id).toBe(100);
      expect(result[99].minuteThreshold).toBe(1000);
    });
  });
});
