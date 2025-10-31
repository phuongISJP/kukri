/**
 * Publisher Rank Adapter Tests
 * Tests data transformation from API format to application format
 */

import {
    ApiPublisher,
    ApiResponse,
    transformApiMonthlyRecords,
    transformApiResponseToPublishers,
    transformChangeType,
    transformPagination,
    transformPublisherStatus,
} from '../publisherRankAdapter';

jest.mock('@/constants/publishers', () => ({
  CHANGE_TYPE_MAPPING: {
    'INCREASED': 'INCREASED',
    'DECREASED': 'DECREASED',
    'NO_CHANGE': 'NO_CHANGE',
    'NEW': 'NEW',
    'REMOVED': 'REMOVED',
  },
  PUBLISHER_STATUS_MAPPING: {
    'activated': 'ACTIVATED',
    'deactivated': 'DEACTIVATED',
    'pending': 'PENDING',
    'suspended': 'SUSPENDED',
  },
}));

describe('publisherRankAdapter', () => {
  describe('transformChangeType', () => {
    it('SHOULD transform valid change types WHEN transformChangeType is called WHEN condition is met', () => {
      // when/then
      expect(transformChangeType('INCREASED')).toBe('INCREASED');
      expect(transformChangeType('DECREASED')).toBe('DECREASED');
      expect(transformChangeType('NO_CHANGE')).toBe('NO_CHANGE');
      expect(transformChangeType('NEW')).toBe('NEW');
      expect(transformChangeType('REMOVED')).toBe('REMOVED');
    });

    it('SHOULD return NO_CHANGE for unknown types WHEN transformChangeType is called WHEN condition is met', () => {
      // when/then
      expect(transformChangeType('UNKNOWN')).toBe('NO_CHANGE');
      expect(transformChangeType('')).toBe('NO_CHANGE');
    });
  });

  describe('transformPublisherStatus', () => {
    it('SHOULD transform valid status values WHEN transformPublisherStatus is called WHEN condition is met', () => {
      // when/then
      expect(transformPublisherStatus('activated')).toBe('ACTIVATED');
      expect(transformPublisherStatus('deactivated')).toBe('DEACTIVATED');
      expect(transformPublisherStatus('pending')).toBe('PENDING');
      expect(transformPublisherStatus('suspended')).toBe('SUSPENDED');
    });

    it('SHOULD handle case-insensitive status WHEN transformPublisherStatus is called WHEN condition is met', () => {
      // when/then
      expect(transformPublisherStatus('ACTIVATED')).toBe('ACTIVATED');
      expect(transformPublisherStatus('Activated')).toBe('ACTIVATED');
    });

    it('SHOULD return ACTIVATED for unknown status WHEN transformPublisherStatus is called WHEN condition is met', () => {
      // when/then
      expect(transformPublisherStatus('unknown')).toBe('ACTIVATED');
    });
  });

  describe('transformApiResponseToPublishers', () => {
    const mockApiResponse: ApiResponse = {
      publishers: [
        {
          publisherId: 123,
          publisherStatus: 'activated',
          country: 'ID',
          sitesCount: 10,
          recentChanges: 5,
          monthlyRecords: [],
        },
        {
          publisherId: 456,
          publisherStatus: 'deactivated',
          country: 'VN',
          sitesCount: 3,
          recentChanges: 0,
          monthlyRecords: [],
        },
      ],
      pagination: {
        currentPage: 1,
        pageSize: 10,
        totalPages: 1,
        totalRecords: 2,
      },
    };

    it('SHOULD transform API publishers to application format WHEN transformApiResponseToPublishers is called WHEN condition is met', () => {
      // when
      const result = transformApiResponseToPublishers(mockApiResponse);

      // then
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('123');
      expect(result[0].name).toBe('Publisher 123');
      expect(result[0].status).toBe('ACTIVATED');
      expect(result[0].country).toBe('ID');
      expect(result[0].sitesCount).toBe(10);
      expect(result[0].recentChanges).toBe(5);
    });

    it('SHOULD handle empty publishers array WHEN transformApiResponseToPublishers is called WHEN condition is met', () => {
      // given
      const emptyResponse: ApiResponse = {
        publishers: [],
        pagination: {
          currentPage: 1,
          pageSize: 10,
          totalPages: 0,
          totalRecords: 0,
        },
      };

      // when
      const result = transformApiResponseToPublishers(emptyResponse);

      // then
      expect(result).toEqual([]);
    });

    it('SHOULD set createdAt and updatedAt timestamps WHEN transformApiResponseToPublishers is called WHEN condition is met', () => {
      // when
      const result = transformApiResponseToPublishers(mockApiResponse);

      // then
      result.forEach(publisher => {
        expect(publisher.createdAt).toBeDefined();
        expect(publisher.updatedAt).toBeDefined();
        expect(new Date(publisher.createdAt).getTime()).toBeLessThanOrEqual(Date.now());
      });
    });
  });

  describe('transformApiMonthlyRecords', () => {
    const mockApiPublisher: ApiPublisher = {
      publisherId: 789,
      publisherStatus: 'activated',
      country: 'TH',
      sitesCount: 5,
      recentChanges: 2,
      monthlyRecords: [
        {
          month: '2024-01',
          siteId: 100,
          campaignId: '200',
          rank: 5,
          previousRank: 3,
          updatedBy: 'admin@test.com',
          updatedOn: '2024-01-15T10:00:00Z',
          hasChange: true,
          changeType: 'INCREASED',
        },
        {
          month: '2024-02',
          siteId: 101,
          campaignId: '201',
          rank: 10,
          previousRank: null,
          updatedBy: null,
          updatedOn: null,
          hasChange: false,
          changeType: 'NO_CHANGE',
        },
      ],
    };

    it('SHOULD transform API monthly records to application format WHEN transformApiMonthlyRecords is called WHEN condition is met', () => {
      // when
      const result = transformApiMonthlyRecords(mockApiPublisher);

      // then
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('789-2024-01-100-200');
      expect(result[0].publisherId).toBe('789');
      expect(result[0].month).toBe('2024-01');
      expect(result[0].currentRank).toBe(5);
      expect(result[0].previousRank).toBe(3);
    });

    it('SHOULD handle null optional fields WHEN transformApiMonthlyRecords is called WHEN condition is met', () => {
      // when
      const result = transformApiMonthlyRecords(mockApiPublisher);

      // then
      const recordWithNulls = result.find(r => r.month === '2024-02');
      expect(recordWithNulls?.previousRank).toBeNull();
      expect(recordWithNulls?.updatedBy).toBeNull();
      expect(recordWithNulls?.updatedOn).toBeNull();
    });

    it('SHOULD transform change types correctly WHEN transformApiMonthlyRecords is called WHEN condition is met', () => {
      // when
      const result = transformApiMonthlyRecords(mockApiPublisher);

      // then
      expect(result[0].changeType).toBe('INCREASED');
      expect(result[1].changeType).toBe('NO_CHANGE');
    });

    it('SHOULD generate unique IDs for each record WHEN transformApiMonthlyRecords is called WHEN condition is met', () => {
      // when
      const result = transformApiMonthlyRecords(mockApiPublisher);

      // then
      const ids = result.map(r => r.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('SHOULD convert numeric fields to strings WHEN transformApiMonthlyRecords is called WHEN condition is met', () => {
      // when
      const result = transformApiMonthlyRecords(mockApiPublisher);

      // then
      expect(typeof result[0].siteId).toBe('string');
      expect(typeof result[0].campaignId).toBe('string');
      expect(typeof result[0].publisherId).toBe('string');
    });
  });

  describe('transformPagination', () => {
    it('SHOULD transform pagination data correctly WHEN transformPagination is called WHEN condition is met', () => {
      // given
      const apiPagination = {
        currentPage: 2,
        pageSize: 20,
        totalPages: 5,
        totalRecords: 100,
      };

      // when
      const result = transformPagination(apiPagination);

      // then
      expect(result).toEqual({
        currentPage: 2,
        pageSize: 20,
        totalRecords: 100,
        totalPages: 5,
      });
    });

    it('SHOULD handle first page WHEN transformPagination is called WHEN condition is met', () => {
      // given
      const apiPagination = {
        currentPage: 1,
        pageSize: 10,
        totalPages: 1,
        totalRecords: 5,
      };

      // when
      const result = transformPagination(apiPagination);

      // then
      expect(result.currentPage).toBe(1);
      expect(result.totalRecords).toBe(5);
    });
  });
});
