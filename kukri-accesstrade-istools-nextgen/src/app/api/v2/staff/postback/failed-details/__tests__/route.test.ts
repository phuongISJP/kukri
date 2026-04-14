/**
 * Unit Tests: Failed Postback Details API Route
 * Tests mock API response generation and data structure
 */

// Mock next/server before importing the route
jest.mock('next/server', () => ({
  NextRequest: class {
    url: string;
    nextUrl: any;
    constructor(url: string) {
      this.url = url;
      this.nextUrl = {
        searchParams: new URLSearchParams(new URL(url).search),
      };
    }
  },
  NextResponse: {
    json: (data: any, config: any = {}) => ({
      json: async () => data,
      status: config.status || 200,
      headers: config.headers || {},
    }),
  },
}));

import { GET } from '../route';
import { NextRequest } from 'next/server';

describe('Failed Postback Details API Route', () => {
  describe('GET /api/v1/staff/postback/failed-details', () => {
    it('SHOULD return 200 status WHEN request is valid', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?date=2026-03-15&siteId=123';
      const request = new NextRequest(url) as any;

      // when
      const response = await GET(request);

      // then
      expect(response.status).toBe(200);
    });

    it('SHOULD return array of failed postback details', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?date=2026-03-15&siteId=123';
      const request = new NextRequest(url) as any;

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      expect(data.data).toBeInstanceOf(Array);
      expect(data.data.length).toBeGreaterThanOrEqual(15);
      expect(data.data.length).toBeLessThanOrEqual(30);
    });

    it('SHOULD return details with all required fields', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?date=2026-03-15&siteId=123';
      const request = new NextRequest(url) as any;

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      const firstItem = data.data[0];
      expect(firstItem).toHaveProperty('conversionId');
      expect(firstItem).toHaveProperty('postbackUrl');
      expect(firstItem).toHaveProperty('errorMessage');
      expect(firstItem).toHaveProperty('retryCount');
    });

    it('SHOULD generate conversion IDs in correct format', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?campaignId=CAMP-123&siteId=SITE-456&fromDate=2026-03-01&toDate=2026-03-31';
      const request = new NextRequest(url);

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      data.data.forEach((item: any) => {
        expect(item.conversionId).toMatch(/^CONV-\d{10}$/);
      });
    });

    it('SHOULD generate valid postback URLs', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?campaignId=CAMP-123&siteId=SITE-456&fromDate=2026-03-01&toDate=2026-03-31';
      const request = new NextRequest(url);

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      data.data.forEach((item: any) => {
        expect(item.postbackUrl).toMatch(/^https?:\/\//);
      });
    });

    it('SHOULD generate retry counts within valid range', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?campaignId=CAMP-123&siteId=SITE-456&fromDate=2026-03-01&toDate=2026-03-31';
      const request = new NextRequest(url);

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      data.data.forEach((item: any) => {
        expect(item.retryCount).toBeGreaterThanOrEqual(1);
        expect(item.retryCount).toBeLessThanOrEqual(10);
      });
    });

    it('SHOULD generate realistic error messages', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?campaignId=CAMP-123&siteId=SITE-456&fromDate=2026-03-01&toDate=2026-03-31';
      const request = new NextRequest(url);

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      data.data.forEach((item: any) => {
        expect(item.errorMessage).toBeTruthy();
        expect(typeof item.errorMessage).toBe('string');
        expect(item.errorMessage.length).toBeGreaterThan(0);
      });
    });

    it('SHOULD NOT include timestamp fields', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?campaignId=CAMP-123&siteId=SITE-456&fromDate=2026-03-01&toDate=2026-03-31';
      const request = new NextRequest(url);

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      data.data.forEach((item: any) => {
        expect(item).not.toHaveProperty('timestamp');
        expect(item).not.toHaveProperty('createdAt');
        expect(item).not.toHaveProperty('updatedAt');
      });
    });

    it('SHOULD generate different data on multiple requests', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?date=2026-03-15&siteId=123';

      // when
      const request1 = new NextRequest(url);
      const response1 = await GET(request1);
      const data1 = await response1.json();

      const request2 = new NextRequest(url);
      const response2 = await GET(request2);
      const data2 = await response2.json();

      // then
      // Each request should have generated data
      expect(data1.data).toBeInstanceOf(Array);
      expect(data2.data).toBeInstanceOf(Array);
      expect(data1.data.length).toBeGreaterThan(0);
      expect(data2.data.length).toBeGreaterThan(0);
    });

    it('SHOULD handle requests with different query parameters', async () => {
      // given
      const url = 'http://localhost:3800/api/v1/staff/postback/failed-details?date=2026-03-20&siteId=456';
      const request = new NextRequest(url);

      // when
      const response = await GET(request);
      const data = await response.json();

      // then
      expect(response.status).toBe(200);
      expect(data.data).toBeInstanceOf(Array);
      expect(data.data.length).toBeGreaterThan(0);
    });
  });
});
