import { postbackApi } from '../postbackApi';

describe('postbackApi transformResponse', () => {
  describe('Field Name Mapping', () => {
    it('SHOULD map targetdate to date', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: 1000,
          totalFailure: 50,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].date).toBe('2026-01-01');
    });

    it('SHOULD map totalSent to totalPostback', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: 1000,
          totalFailure: 50,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].totalPostback).toBe(1000);
    });

    it('SHOULD map totalFailure to totalFailed', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: 1000,
          totalFailure: 50,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].totalFailed).toBe(50);
    });

    it('SHOULD preserve failureRate and siteId', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: 1000,
          totalFailure: 50,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].failureRate).toBe(5.0);
      expect(result.data[0].siteId).toBe(100);
    });

    it('SHOULD handle already-mapped field names', () => {
      const apiResponse = [
        {
          date: '2026-01-01',
          siteId: 100,
          totalPostback: 1000,
          totalFailed: 50,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].date).toBe('2026-01-01');
      expect(result.data[0].totalPostback).toBe(1000);
      expect(result.data[0].totalFailed).toBe(50);
    });
  });

  describe('Response Format Handling', () => {
    it('SHOULD handle raw array response', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: 1000,
          totalFailure: 50,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.success).toBe(true);
      expect(result.data).toHaveLength(1);
      expect(result.pagination).toEqual({
        total: 1,
        page: 1,
        limit: 50,
        pages: 1,
      });
    });

    it('SHOULD handle wrapped response without success field', () => {
      const apiResponse = {
        data: [
          {
            targetdate: '2026-01-01',
            siteId: 100,
            totalSent: 1000,
            totalFailure: 50,
            failureRate: 5.0,
          },
        ],
        pagination: { total: 1, page: 1, limit: 50, pages: 1 },
      };

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.success).toBe(true);
      expect(result.data[0].date).toBe('2026-01-01');
      expect(result.pagination).toEqual({
        total: 1,
        page: 1,
        limit: 50,
        pages: 1,
      });
    });

    it('SHOULD handle standard response with success field', () => {
      const apiResponse = {
        data: [
          {
            targetdate: '2026-01-01',
            siteId: 100,
            totalSent: 1000,
            totalFailure: 50,
            failureRate: 5.0,
          },
        ],
        pagination: { total: 1, page: 1, limit: 50, pages: 1 },
        success: true,
      };

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.success).toBe(true);
      expect(result.data[0].totalPostback).toBe(1000);
    });

    it('SHOULD handle empty array response', () => {
      const apiResponse: any[] = [];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.success).toBe(true);
      expect(result.data).toHaveLength(0);
      expect(result.pagination.total).toBe(0);
      expect(result.pagination.pages).toBe(0);
    });
  });

  describe('Data Type Conversion', () => {
    it('SHOULD convert numeric fields to numbers', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: '100', // string
          totalSent: '1000', // string
          totalFailure: '50', // string
          failureRate: '5.0', // string
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(typeof result.data[0].siteId).toBe('number');
      expect(typeof result.data[0].totalPostback).toBe('number');
      expect(typeof result.data[0].totalFailed).toBe('number');
      expect(typeof result.data[0].failureRate).toBe('number');
    });

    it('SHOULD handle missing optional fields with defaults', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].totalPostback).toBe(0);
      expect(result.data[0].totalFailed).toBe(0);
      expect(result.data[0].failureRate).toBe(0);
    });
  });

  describe('Multiple Records Mapping', () => {
    it('SHOULD map all records in array', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: 1000,
          totalFailure: 50,
          failureRate: 5.0,
        },
        {
          targetdate: '2026-01-02',
          siteId: 200,
          totalSent: 2000,
          totalFailure: 100,
          failureRate: 5.0,
        },
        {
          targetdate: '2026-01-03',
          siteId: 300,
          totalSent: 500,
          totalFailure: 25,
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data).toHaveLength(3);
      expect(result.data[0].date).toBe('2026-01-01');
      expect(result.data[1].date).toBe('2026-01-02');
      expect(result.data[2].date).toBe('2026-01-03');
      expect(result.data[0].totalPostback).toBe(1000);
      expect(result.data[1].totalPostback).toBe(2000);
      expect(result.data[2].totalPostback).toBe(500);
    });

    it('SHOULD handle pagination for large datasets', () => {
      const apiResponse = Array.from({ length: 100 }, (_, i) => ({
        targetdate: `2026-01-${String(i + 1).padStart(2, '0')}`,
        siteId: 100 + i,
        totalSent: 1000 + i * 10,
        totalFailure: 50 + i,
        failureRate: 5.0,
      }));

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data).toHaveLength(100);
      expect(result.pagination.total).toBe(100);
      expect(result.pagination.pages).toBe(1);
    });
  });

  describe('Edge Cases', () => {
    it('SHOULD handle null/undefined values gracefully', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01',
          siteId: 100,
          totalSent: null,
          totalFailure: undefined,
          failureRate: null,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].totalPostback).toBe(0);
      expect(result.data[0].totalFailed).toBe(0);
      expect(result.data[0].failureRate).toBe(0);
    });

    it('SHOULD handle mixed field name formats', () => {
      const apiResponse = [
        {
          targetdate: '2026-01-01', // API format
          siteId: 100,
          totalSent: 1000, // API format
          totalFailed: 50, // Already mapped format
          failureRate: 5.0,
        },
      ];

      const endpoint = postbackApi.endpoints.searchPostbackMetrics;
      const result = endpoint.transformResponse!(apiResponse);

      expect(result.data[0].totalPostback).toBe(1000);
      expect(result.data[0].totalFailed).toBe(50);
    });
  });
});
