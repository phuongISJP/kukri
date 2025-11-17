/**
 * Session Utilities Tests
 * Tests utility functions for session data processing and transformation
 */

import { Md5 } from 'ts-md5';
import {
  transformSessionData,
  formatClickTime,
  copyToClipboard,
  truncateText,
  generateSessionIds,
} from '../sessionUtils';
import type { SessionData, SessionTableRow } from '@/types/session';

// Mock dayjs to avoid timezone issues
jest.mock('dayjs', () => {
  const actualDayjs = jest.requireActual('dayjs');
  return (date: string) => actualDayjs(date, 'YYYY-MM-DD HH:mm:ss');
});

describe('Session Utils', () => {
  describe('generateSessionIds', () => {
    it('SHOULD generate MD5 prefixed session IDs WHEN valid campaign and IDs provided', () => {
      // given
      const campaignNo = 'campaign-123';
      const sessionIds = ['id1', 'id2', 'id3'];
      const expectedMd5 = Md5.hashStr(campaignNo);

      // when
      const result = generateSessionIds(campaignNo, sessionIds);

      // then
      expect(result).toHaveLength(3);
      expect(result[0]).toBe(`${expectedMd5}id1`);
      expect(result[1]).toBe(`${expectedMd5}id2`);
      expect(result[2]).toBe(`${expectedMd5}id3`);
    });

    it('SHOULD prefix all IDs with same MD5 hash WHEN multiple IDs provided', () => {
      // given
      const campaignNo = 'test-campaign';
      const sessionIds = ['session1', 'session2', 'session3'];
      const md5Hash = Md5.hashStr(campaignNo);

      // when
      const result = generateSessionIds(campaignNo, sessionIds);

      // then
      expect(result.every((id) => id.startsWith(md5Hash))).toBe(true);
    });

    it('SHOULD handle empty IDs array WHEN empty array provided', () => {
      // given
      const campaignNo = 'campaign-123';
      const sessionIds: string[] = [];

      // when
      const result = generateSessionIds(campaignNo, sessionIds);

      // then
      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('SHOULD maintain ID order WHEN generating prefixed IDs', () => {
      // given
      const campaignNo = 'order-test';
      const sessionIds = ['first', 'second', 'third', 'fourth'];
      const md5Hash = Md5.hashStr(campaignNo);

      // when
      const result = generateSessionIds(campaignNo, sessionIds);

      // then
      expect(result[0]).toBe(`${md5Hash}first`);
      expect(result[1]).toBe(`${md5Hash}second`);
      expect(result[2]).toBe(`${md5Hash}third`);
      expect(result[3]).toBe(`${md5Hash}fourth`);
    });

    it('SHOULD handle special characters in campaign ID WHEN campaign ID contains special chars', () => {
      // given
      const campaignNo = 'campaign-@#$%^&*';
      const sessionIds = ['id1'];
      const expectedMd5 = Md5.hashStr(campaignNo);

      // when
      const result = generateSessionIds(campaignNo, sessionIds);

      // then
      expect(result[0]).toBe(`${expectedMd5}id1`);
      expect(result[0].startsWith(expectedMd5)).toBe(true);
    });

    it('SHOULD handle large number of IDs WHEN 100+ IDs provided', () => {
      // given
      const campaignNo = 'large-batch';
      const sessionIds = Array.from({ length: 150 }, (_, i) => `id-${i}`);
      const md5Hash = Md5.hashStr(campaignNo);

      // when
      const result = generateSessionIds(campaignNo, sessionIds);

      // then
      expect(result).toHaveLength(150);
      expect(result.every((id) => id.startsWith(md5Hash))).toBe(true);
    });
  });

  describe('transformSessionData', () => {
    it('SHOULD transform API response to table format WHEN valid SessionData provided', () => {
      // given
      const mockData: SessionData[] = [
        {
          sessionId: 'session-123',
          rk: 'rk-123',
          siteId: 456,
          creativeId: 789,
          clickTime: '2024-11-10 10:30:00',
          additionalParameters: [
            { name: 'param1', value: 'value1' },
          ],
        },
      ];

      // when
      const result = transformSessionData(mockData);

      // then
      expect(result).toHaveLength(1);
      expect(result[0].uuid).toBe('session-123');
      expect(result[0].rk).toBe('rk-123');
      expect(result[0].siteNo).toBe(456);
      expect(result[0].bannerId).toBe(789);
    });

    it('SHOULD handle null additional parameters WHEN session has no parameters', () => {
      // given
      const mockData: SessionData[] = [
        {
          sessionId: 'session-456',
          rk: 'rk-456',
          siteId: 111,
          creativeId: 222,
          clickTime: '2024-11-10 11:00:00',
          additionalParameters: [],
        },
      ];

      // when
      const result = transformSessionData(mockData);

      // then
      expect(result[0].additionalParameters).toEqual([]);
      expect(result[0].additionalParameters).toHaveLength(0);
    });

    it('SHOULD preserve all properties from original SessionData WHEN transforming', () => {
      // given
      const mockData: SessionData[] = [
        {
          sessionId: 'preserve-test',
          rk: 'rk-preserve',
          siteId: 999,
          creativeId: 888,
          clickTime: '2024-11-10 12:00:00',
          additionalParameters: [
            { name: 'key1', value: 'val1' },
            { name: 'key2', value: 'val2' },
          ],
        },
      ];

      // when
      const result = transformSessionData(mockData);

      // then
      expect(result[0]._original).toEqual(mockData[0]);
      expect(result[0]._original.sessionId).toBe('preserve-test');
      expect(result[0]._original.additionalParameters).toHaveLength(2);
    });

    it('SHOULD handle empty array WHEN empty SessionData array provided', () => {
      // given
      const mockData: SessionData[] = [];

      // when
      const result = transformSessionData(mockData);

      // then
      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });

    it('SHOULD handle multiple sessions WHEN array contains multiple items', () => {
      // given
      const mockData: SessionData[] = [
        {
          sessionId: 'session-1',
          rk: 'rk-1',
          siteId: 100,
          creativeId: 200,
          clickTime: '2024-11-10 10:00:00',
          additionalParameters: [],
        },
        {
          sessionId: 'session-2',
          rk: 'rk-2',
          siteId: 101,
          creativeId: 201,
          clickTime: '2024-11-10 11:00:00',
          additionalParameters: [{ name: 'param', value: 'val' }],
        },
      ];

      // when
      const result = transformSessionData(mockData);

      // then
      expect(result).toHaveLength(2);
      expect(result[0].uuid).toBe('session-1');
      expect(result[1].uuid).toBe('session-2');
    });
  });

  describe('formatClickTime', () => {
    it('SHOULD format ISO date to display format WHEN valid ISO date provided', () => {
      // given
      const isoDate = '2024-11-10 10:30:00';

      // when
      const result = formatClickTime(isoDate);

      // then
      expect(result).toBe('2024-11-10 10:30:00');
    });

    it('SHOULD handle valid date string WHEN standard format provided', () => {
      // given
      const dateStr = '2024-06-15 14:45:30';

      // when
      const result = formatClickTime(dateStr);

      // then
      expect(result).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/);
    });

    it('SHOULD return original string WHEN invalid date string provided', () => {
      // given
      const invalidDate = 'invalid-date-string';

      // when
      const result = formatClickTime(invalidDate);

      // then
      expect(result).toBe(invalidDate);
    });

    it('SHOULD handle empty string WHEN empty string provided', () => {
      // given
      const emptyDate = '';

      // when
      const result = formatClickTime(emptyDate);

      // then
      expect(result).toBe(emptyDate);
    });

    it('SHOULD handle null-like values gracefully WHEN unusual input provided', () => {
      // given
      const nullishDate = 'not-a-date';

      // when
      const result = formatClickTime(nullishDate);

      // then
      expect(typeof result).toBe('string');
    });
  });

  describe('copyToClipboard', () => {
    beforeEach(() => {
      // Clear any previous mocks
      jest.clearAllMocks();
    });

    it('SHOULD copy text to clipboard successfully WHEN valid text provided', async () => {
      // given
      const text = 'test text to copy';
      const mockWrite = jest.fn().mockResolvedValue(undefined);
      Object.assign(navigator, {
        clipboard: { writeText: mockWrite },
      });

      // when
      const result = await copyToClipboard(text);

      // then
      expect(mockWrite).toHaveBeenCalledWith(text);
      expect(result).toBe(true);
    });

    it('SHOULD handle clipboard API errors gracefully WHEN write fails', async () => {
      // given
      const text = 'error text';
      const mockWrite = jest.fn().mockRejectedValue(new Error('Clipboard error'));
      Object.assign(navigator, {
        clipboard: { writeText: mockWrite },
      });

      // when
      const result = await copyToClipboard(text);

      // then
      expect(result).toBe(false);
      expect(mockWrite).toHaveBeenCalledWith(text);
    });

    it('SHOULD return success status WHEN clipboard operation succeeds', async () => {
      // given
      const mockWrite = jest.fn().mockResolvedValue(undefined);
      Object.assign(navigator, {
        clipboard: { writeText: mockWrite },
      });

      // when
      const result = await copyToClipboard('any text');

      // then
      expect(typeof result).toBe('boolean');
      expect(result).toBe(true);
    });

    it('SHOULD handle empty string WHEN empty string provided', async () => {
      // given
      const mockWrite = jest.fn().mockResolvedValue(undefined);
      Object.assign(navigator, {
        clipboard: { writeText: mockWrite },
      });

      // when
      const result = await copyToClipboard('');

      // then
      expect(mockWrite).toHaveBeenCalledWith('');
      expect(result).toBe(true);
    });

    it('SHOULD handle long text WHEN very long text provided', async () => {
      // given
      const longText = 'a'.repeat(10000);
      const mockWrite = jest.fn().mockResolvedValue(undefined);
      Object.assign(navigator, {
        clipboard: { writeText: mockWrite },
      });

      // when
      const result = await copyToClipboard(longText);

      // then
      expect(mockWrite).toHaveBeenCalledWith(longText);
      expect(result).toBe(true);
    });
  });

  describe('truncateText', () => {
    it('SHOULD truncate text longer than max length WHEN text exceeds limit', () => {
      // given
      const text = 'This is a very long text that should be truncated';
      const maxLength = 20;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result.length).toBe(maxLength + 3); // 20 + '...'
      expect(result.endsWith('...')).toBe(true);
      expect(result).toBe('This is a very long ...');
    });

    it('SHOULD add ellipsis suffix WHEN truncating occurs', () => {
      // given
      const text = 'truncate me please';
      const maxLength = 9;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result.endsWith('...')).toBe(true);
      expect(result).toBe('truncate ...');
    });

    it('SHOULD not truncate shorter text WHEN text is within limit', () => {
      // given
      const text = 'short';
      const maxLength = 10;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result).toBe('short');
      expect(result).not.toContain('...');
    });

    it('SHOULD not truncate text equal to max length WHEN text equals limit', () => {
      // given
      const text = 'exactly ten';
      const maxLength = 11;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result).toBe('exactly ten');
      expect(result).not.toContain('...');
    });

    it('SHOULD use default maxLength when not provided WHEN maxLength omitted', () => {
      // given
      const longText = 'a'.repeat(50);
      // default is 30

      // when
      const result = truncateText(longText);

      // then
      expect(result.length).toBe(33); // 30 + '...'
      expect(result.endsWith('...')).toBe(true);
    });

    it('SHOULD not truncate dash-only text WHEN text is single dash', () => {
      // given
      const text = '-';
      const maxLength = 10;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result).toBe('-');
      expect(result).not.toContain('...');
    });

    it('SHOULD truncate text with special characters WHEN special chars present', () => {
      // given
      const text = 'https://example.com/very/long/url?param=value&other=123';
      const maxLength = 20;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result.length).toBe(23); // 20 + '...'
      expect(result.endsWith('...')).toBe(true);
    });

    it('SHOULD handle zero max length gracefully WHEN maxLength is 0', () => {
      // given
      const text = 'any text';
      const maxLength = 0;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result.endsWith('...')).toBe(true);
      expect(result).toBe('...');
    });

    it('SHOULD handle empty string WHEN empty string provided', () => {
      // given
      const text = '';
      const maxLength = 10;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result).toBe('');
    });

    it('SHOULD handle whitespace-only text WHEN only spaces provided', () => {
      // given
      const text = '     ';
      const maxLength = 3;

      // when
      const result = truncateText(text, maxLength);

      // then
      expect(result).toBe('   ...');
    });
  });
});
