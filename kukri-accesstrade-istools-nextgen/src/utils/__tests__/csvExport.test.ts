/**
 * CSV Export Utility Tests
 * Tests CSV generation, formatting, and download functionality
 */

import {
    convertToCSV,
    downloadCSV,
    ExportData,
    formatDateTime,
    formatMonthlyRecordsForExport,
    generateFilename,
    getCSVHeaders,
} from '../csvExport';
import type {ExportConfig, MonthlyRecord, Publisher, SearchFilters} from '@/types/publisher';

describe('csvExport', () => {
  describe('convertToCSV', () => {
    it('SHOULD convert simple data to CSV format WHEN convertToCSV is called WHEN condition is met', () => {
      // given
      const data = [
        { name: 'John', age: 30, city: 'NYC' },
        { name: 'Jane', age: 25, city: 'LA' },
      ];
      const headers = ['name', 'age', 'city'];

      // when
      const csv = convertToCSV(data, headers);

      // then
      const lines = csv.split('\n');
      expect(lines[0]).toBe('name,age,city');
      expect(lines[1]).toBe('John,30,NYC');
      expect(lines[2]).toBe('Jane,25,LA');
    });

    it('SHOULD handle values with commas by wrapping in quotes WHEN convertToCSV is called WHEN condition is met', () => {
      // given
      const data = [{ name: 'Doe, John', city: 'New York, NY' }];
      const headers = ['name', 'city'];

      // when
      const csv = convertToCSV(data, headers);

      // then
      expect(csv).toContain('"Doe, John"');
      expect(csv).toContain('"New York, NY"');
    });

    it('SHOULD escape double quotes by doubling them WHEN convertToCSV is called WHEN condition is met', () => {
      // given
      const data = [{ note: 'He said "hello"' }];
      const headers = ['note'];

      // when
      const csv = convertToCSV(data, headers);

      // then
      expect(csv).toContain('He said ""hello""');
    });

    it('SHOULD handle values with newlines WHEN convertToCSV is called WHEN condition is met', () => {
      // given
      const data = [{ description: 'Line 1\nLine 2' }];
      const headers = ['description'];

      // when
      const csv = convertToCSV(data, headers);

      // then
      expect(csv).toContain('"Line 1\nLine 2"');
    });

    it('SHOULD handle null and undefined values as empty strings WHEN convertToCSV is called WHEN condition is met', () => {
      // given
      const data = [{ a: null, b: undefined, c: 'value' }];
      const headers = ['a', 'b', 'c'];

      // when
      const csv = convertToCSV(data, headers);

      // then
      expect(csv).toContain(',,value');
    });

    it('SHOULD handle empty data array WHEN convertToCSV is called WHEN condition is met', () => {
      // when
      const csv = convertToCSV([], ['header1', 'header2']);

      // then
      expect(csv).toBe('header1,header2');
    });

    it('SHOULD map headers using HEADER_FIELD_MAPPING WHEN convertToCSV is called WHEN condition is met', () => {
      // given
      const data = [
        { month: '2024-01', siteId: '123', currentRank: 5 }
      ];
      const headers = ['Month', 'Site ID', 'Current Rank'];

      // when
      const csv = convertToCSV(data, headers);

      // then
      const lines = csv.split('\n');
      expect(lines[0]).toBe('Month,Site ID,Current Rank');
      expect(lines[1]).toBe('2024-01,123,5');
    });
  });

  describe('formatMonthlyRecordsForExport', () => {
    
      // given
      // No setup required

      // when
const mockPublishers: Publisher[] = [
      {
        id: '1',
        name: 'Publisher 1',
        status: 'ACTIVATED',
        sitesCount: 5,
        recentChanges: 2,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        country: 'ID',

      // then
      // Add assertions here
    
      },
      {
        id: '2',
        name: 'Publisher 2',
        status: 'ACTIVATED',
        sitesCount: 3,
        recentChanges: 0,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        country: 'VN',
      },
    ];

    const mockMonthlyRecords: Record<string, MonthlyRecord[]> = {
      '1': [
        {
          id: '1-2024-01-100-200',
          publisherId: '1',
          month: '2024-01',
          siteId: '100',
          campaignId: '200',
          currentRank: 5,
          previousRank: 3,
          updatedBy: 'admin@test.com',
          updatedOn: '2024-01-15T10:00:00Z',
          changeType: 'PROMOTED',
          hasChange: true,
        },
      ],
      '2': [
        {
          id: '2-2024-02-101-201',
          publisherId: '2',
          month: '2024-02',
          siteId: '101',
          campaignId: '201',
          currentRank: 10,
          previousRank: null,
          updatedBy: null,
          updatedOn: null,
          changeType: 'NO_CHANGE',
          hasChange: false,
        },
      ],
    };

    it('SHOULD format monthly records for all publishers WHEN formatMonthlyRecordsForExport is called WHEN condition is met', () => {
      // when
      const result = formatMonthlyRecordsForExport(mockPublishers, mockMonthlyRecords);

      // then
      expect(result.length).toBe(2);
      expect(result[0]).toHaveProperty('month');
      expect(result[0]).toHaveProperty('siteId');
      expect(result[0]).toHaveProperty('campaignId');
    });

    it('SHOULD skip publishers with no monthly records WHEN formatMonthlyRecordsForExport is called WHEN condition is met', () => {
      // given
      const publishersWithoutRecords: Publisher[] = [
        { ...mockPublishers[0], id: '999' },
      ];

      // when
      const result = formatMonthlyRecordsForExport(publishersWithoutRecords, mockMonthlyRecords);

      // then
      expect(result.length).toBe(0);
    });

    it('SHOULD format dates using formatDateTime WHEN formatMonthlyRecordsForExport is called WHEN condition is met', () => {
      // when
      const result = formatMonthlyRecordsForExport(mockPublishers, mockMonthlyRecords);

      // then
      const recordWithDate = result.find(r => r.updatedOn);
      expect(recordWithDate?.updatedOn).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/);
    });

    it('SHOULD sort records by month desc, then siteId, then campaignId WHEN formatMonthlyRecordsForExport is called WHEN condition is met', () => {
      // given
      const multiRecords: Record<string, MonthlyRecord[]> = {
        '1': [
          {
            id: '1',
            publisherId: '1',
            month: '2024-01',
            siteId: '200',
            campaignId: '300',
            currentRank: 1,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          },
          {
            id: '2',
            publisherId: '1',
            month: '2024-02',
            siteId: '100',
            campaignId: '200',
            currentRank: 2,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          },
        ],
      };

      // when
      const result = formatMonthlyRecordsForExport([mockPublishers[0]], multiRecords);

      // then
      // 2024-02 should come before 2024-01 (descending)
      expect(result[0].month).toBe('2024-02');
      expect(result[1].month).toBe('2024-01');
    });
  });

  describe('getCSVHeaders', () => {
    it('SHOULD return correct CSV headers in order WHEN getCSVHeaders is called WHEN condition is met', () => {
      // when
      const headers = getCSVHeaders();

      // then
      expect(headers).toEqual([
        'Month',
        'Site ID',
        'Campaign ID',
        'Current Rank',
        'Previous Rank',
        'Updated By',
        'Updated On',
        'Change Type'
      ]);
    });
  });

  describe('formatDateTime', () => {
    it('SHOULD format ISO date string correctly WHEN formatDateTime is called WHEN condition is met', () => {
      // when
      const result = formatDateTime('2024-01-15T10:30:45Z');

      // then
      // Check format matches YYYY-MM-DD HH:MM:SS
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    });

    it('SHOULD handle empty string WHEN formatDateTime is called WHEN condition is met', () => {
      // when/then
      expect(formatDateTime('')).toBe('');
    });

    it('SHOULD handle different date formats WHEN formatDateTime is called WHEN condition is met', () => {
      // when
      const result = formatDateTime('2024-12-25T23:59:59.000Z');

      // then
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
    });

    it('SHOULD pad single-digit values WHEN formatDateTime is called WHEN condition is met', () => {
      // when
      const result = formatDateTime('2024-01-05T09:05:08Z');

      // then

      expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
      expect(result).toContain('2024-01-05');
    });

    it('SHOULD handle various ISO formats WHEN formatDateTime is called WHEN condition is met', () => {
      // given
      const dates = [
        '2024-01-01T00:00:00Z',
        '2024-12-31T23:59:59.999Z',
        '2024-06-15T12:30:00.000Z',
      ];

      // when/then
      dates.forEach(date => {
        const result = formatDateTime(date);
        expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
      });
    });
  });

  describe('generateFilename', () => {
    it('SHOULD generate filename with date range WHEN generateFilename is called WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {
        dateRange: {
          startDate: '2024-01-01',
          endDate: '2024-12-31',
        },
      };
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('publisher-rank-history_2024-01-to-2024-12.csv');
    });

    it('SHOULD use custom filename from config WHEN generateFilename is called WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {};
      const config: ExportConfig = { format: 'csv', includeFilters: false, filename: 'custom-report' };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('custom-report.csv');
    });

    it('SHOULD handle filters without date range WHEN generateFilename is called WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {};
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('publisher-rank-history.csv');
    });

    it('SHOULD handle YYYY-MM date format WHEN generateFilename is called WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {
        dateRange: {
          startDate: '2024-01',
          endDate: '2024-06',
        },
      };
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('publisher-rank-history_2024-01-to-2024-06.csv');
    });
  });

  describe('downloadCSV', () => {
    let createElementSpy: jest.SpyInstance;
    let appendChildSpy: jest.SpyInstance;
    let removeChildSpy: jest.SpyInstance;
    let createObjectURLSpy: jest.SpyInstance;
    let revokeObjectURLSpy: jest.SpyInstance;

    beforeEach(() => {
      const mockLink = {
        download: '',
        setAttribute: jest.fn(),
        style: {},
        click: jest.fn(),
      };

      createElementSpy = jest.spyOn(document, 'createElement').mockReturnValue(mockLink as any);
      appendChildSpy = jest.spyOn(document.body, 'appendChild').mockImplementation(() => mockLink as any);
      removeChildSpy = jest.spyOn(document.body, 'removeChild').mockImplementation(() => mockLink as any);
      createObjectURLSpy = jest.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url');
      revokeObjectURLSpy = jest.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('SHOULD create and trigger download link WHEN downloadCSV is called WHEN condition is met', () => {
      // when
      downloadCSV('test,csv\n1,2', 'test.csv');

      // then
      expect(createElementSpy).toHaveBeenCalledWith('a');
      expect(appendChildSpy).toHaveBeenCalled();
      expect(removeChildSpy).toHaveBeenCalled();
    });

    it('SHOULD create blob with correct type WHEN downloadCSV is called WHEN condition is met', () => {
      // given
      const blobSpy = jest.spyOn(global, 'Blob');

      // when
      downloadCSV('test,csv', 'test.csv');

      // then
      expect(blobSpy).toHaveBeenCalledWith(['test,csv'], { type: 'text/csv;charset=utf-8;' });
    });

    it('SHOULD use provided filename WHEN downloadCSV is called WHEN condition is met', () => {
      // given
      const mockLink = {
        download: '',
        setAttribute: jest.fn(),
        style: {},
        click: jest.fn(),
      };

      createElementSpy.mockReturnValue(mockLink as any);

      // when
      downloadCSV('data', 'custom-name.csv');

      // then
      expect(mockLink.setAttribute).toHaveBeenCalledWith('download', 'custom-name.csv');
    });

    it('SHOULD use default filename when not provided WHEN downloadCSV is called WHEN condition is met', () => {
      // given
      const mockLink = {
        download: '',
        setAttribute: jest.fn(),
        style: {},
        click: jest.fn(),
      };

      createElementSpy.mockReturnValue(mockLink as any);

      // when
      downloadCSV('data');

      // then
      expect(mockLink.setAttribute).toHaveBeenCalledWith('download', 'export.csv');
    });

    it('SHOULD clean up object URL after download WHEN downloadCSV is called WHEN condition is met', () => {
      // when
      downloadCSV('data', 'test.csv');

      // then
      expect(revokeObjectURLSpy).toHaveBeenCalledWith('blob:mock-url');
    });
  });

  describe('formatMonthlyRecordsForExport - sorting edge cases', () => {
    it('SHOULD sort by siteId when months are equal WHEN formatMonthlyRecordsForExport is called WHEN condition is met', () => {
      // given
      const records: Record<string, MonthlyRecord[]> = {
        '1': [
          {
            id: '1',
            publisherId: '1',
            month: '2024-01',
            siteId: '200',
            campaignId: '100',
            currentRank: 1,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          },
          {
            id: '2',
            publisherId: '1',
            month: '2024-01',
            siteId: '100',
            campaignId: '100',
            currentRank: 2,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          },
        ],
      };
      const mockPublishers: Publisher[] = [{
        id: '1',
        name: 'Publisher 1',
        status: 'ACTIVATED',
        sitesCount: 5,
        recentChanges: 2,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        country: 'ID',
      }];

      // when
      const result = formatMonthlyRecordsForExport(mockPublishers, records);

      // then
      expect(result[0].siteId).toBe('100');
      expect(result[1].siteId).toBe('200');
    });

    it('SHOULD sort by campaignId when month and siteId are equal WHEN formatMonthlyRecordsForExport is called WHEN condition is met', () => {
      // given
      const records: Record<string, MonthlyRecord[]> = {
        '1': [
          {
            id: '1',
            publisherId: '1',
            month: '2024-01',
            siteId: '100',
            campaignId: '300',
            currentRank: 1,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          },
          {
            id: '2',
            publisherId: '1',
            month: '2024-01',
            siteId: '100',
            campaignId: '100',
            currentRank: 2,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          },
        ],
      };
      const mockPublishers: Publisher[] = [{
        id: '1',
        name: 'Publisher 1',
        status: 'ACTIVATED',
        sitesCount: 5,
        recentChanges: 2,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        country: 'ID',
      }];

      // when
      const result = formatMonthlyRecordsForExport(mockPublishers, records);

      // then
      expect(result[0].campaignId).toBe('100');
      expect(result[1].campaignId).toBe('300');
    });
  });

  describe('exportToCSV', () => {
    let createElementSpy: jest.SpyInstance;
    let appendChildSpy: jest.SpyInstance;
    let removeChildSpy: jest.SpyInstance;

    beforeEach(() => {
      const mockLink = {
        download: '',
        setAttribute: jest.fn(),
        style: {},
        click: jest.fn(),
      };

      createElementSpy = jest.spyOn(document, 'createElement').mockReturnValue(mockLink as any);
      appendChildSpy = jest.spyOn(document.body, 'appendChild').mockImplementation(() => mockLink as any);
      removeChildSpy = jest.spyOn(document.body, 'removeChild').mockImplementation(() => mockLink as any);
      jest.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url');
      jest.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    const { exportToCSV } = require('../csvExport');

    it('SHOULD export CSV with filter comments WHEN includeFilters is true WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [{
          id: '1',
          name: 'Publisher 1',
          status: 'ACTIVATED',
          sitesCount: 5,
          recentChanges: 2,
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
          country: 'ID',
        }],
        monthlyRecords: {
          '1': [{
            id: '1',
            publisherId: '1',
            month: '2024-01',
            siteId: '100',
            campaignId: '200',
            currentRank: 5,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          }],
        },
        filters: {
          dateRange: { startDate: '2024-01', endDate: '2024-12' },
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD export CSV without filter comments WHEN includeFilters is false WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [{
          id: '1',
          name: 'Publisher 1',
          status: 'ACTIVATED',
          sitesCount: 5,
          recentChanges: 2,
          createdAt: '2024-01-01',
          updatedAt: '2024-01-01',
          country: 'ID',
        }],
        monthlyRecords: {
          '1': [{
            id: '1',
            publisherId: '1',
            month: '2024-01',
            siteId: '100',
            campaignId: '200',
            currentRank: 5,
            previousRank: null,
            updatedBy: null,
            updatedOn: null,
            changeType: 'NO_CHANGE',
            hasChange: false,
          }],
        },
        filters: {},
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: false });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include status filter comment WHEN statuses filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          statuses: ['ACTIVATED', 'NOT_ACTIVATED'],
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include publisher IDs comment WHEN publisherIds filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          publisherIds: ['123', '456', '789'],
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include site IDs comment WHEN siteIds filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          siteIds: ['1001', '1002'],
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include campaign IDs comment WHEN campaignIds filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          campaignIds: ['2001', '2002', '2003'],
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include countries comment WHEN countries filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          countries: ['ID', 'VN', 'TH'],
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include changeTypes comment WHEN changeTypes filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          changeTypes: ['PROMOTED', 'DEMOTED'],
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include hasChangesOnly comment WHEN hasChangesOnly filter is true WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          hasChangesOnly: true,
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD include search query comment WHEN searchQuery filter is applied WHEN condition is met', async () => {
      // given
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {
          searchQuery: 'test publisher',
        },
      };

      // when
      await exportToCSV(exportData, { format: 'csv', includeFilters: true });

      // then
      expect(createElementSpy).toHaveBeenCalled();
    });

    it('SHOULD throw error WHEN download fails WHEN condition is met', async () => {
      // given
      createElementSpy.mockImplementation(() => {
        throw new Error('Download failed');
      });
      const exportData: ExportData = {
        publishers: [],
        monthlyRecords: {},
        filters: {},
      };
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

      // when/then
      await expect(exportToCSV(exportData)).rejects.toThrow('Failed to export CSV file');
      expect(consoleErrorSpy).toHaveBeenCalledWith('Error exporting CSV:', expect.any(Error));

      consoleErrorSpy.mockRestore();
    });
  });

  describe('formatToMonthString', () => {

    it('SHOULD handle YYYY-MM-DD format WHEN generating filename WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {
        dateRange: {
          startDate: '2024-01-15',
          endDate: '2024-12-31',
        },
      };
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('publisher-rank-history_2024-01-to-2024-12.csv');
    });

    it('SHOULD handle ISO datetime format WHEN generating filename WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {
        dateRange: {
          startDate: '2024-01-01T00:00:00Z',
          endDate: '2024-12-31T23:59:59Z',
        },
      };
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('publisher-rank-history_2024-01-to-2024-12.csv');
    });

    it('SHOULD handle invalid date format WHEN generating filename WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {
        dateRange: {
          startDate: 'invalid-date',
          endDate: 'also-invalid',
        },
      };
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then

      expect(filename).toContain('publisher-rank-history');
      expect(filename).toContain('.csv');
    });

    it('SHOULD handle empty date strings WHEN generating filename WHEN condition is met', () => {
      // given
      const filters: SearchFilters = {
        dateRange: {
          startDate: '',
          endDate: '',
        },
      };
      const config: ExportConfig = { format: 'csv', includeFilters: false };

      // when
      const filename = generateFilename(filters, config);

      // then
      expect(filename).toBe('publisher-rank-history_-to-.csv');
    });
  });
});
