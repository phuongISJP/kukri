/**
 * Session fixture data for Click Session E2E tests
 */

export const mockSessionData = [
  {
    sessionId: 'XxKc8tc6NpOtCp01D1uH6UapAiC7w2RtKoKkEM34A5TgnOsG',
    rk: '1234567890abcdef',
    creativeId: 5001,
    siteId: 10001,
    clickTime: '2025-11-12 10:30:45',
    additionalParameters: [
      { name: 'utm_source', value: 'google' },
      { name: 'utm_medium', value: 'cpc' },
      { name: 'utm_campaign', value: 'spring_sale' },
      { name: 'landing_page', value: 'https://example.com/products' },
    ],
  },
  {
    sessionId: 'naj0BIiOWx30qU2lGpkUZgvXZoKq3YHQHaomIzmyRA49tpRh',
    rk: 'fedcba0987654321',
    creativeId: 5002,
    siteId: 10002,
    clickTime: '2025-11-12 11:15:20',
    additionalParameters: [
      { name: 'utm_source', value: 'facebook' },
      { name: 'utm_medium', value: 'social' },
      { name: 'referrer', value: 'https://facebook.com' },
    ],
  },
  {
    sessionId: 'ABC123XYZ456DEF789GHI012JKL345MNO678PQR901STU234',
    rk: 'aabbccdd11223344',
    creativeId: 5003,
    siteId: 10003,
    clickTime: '2025-11-12 12:00:00',
    additionalParameters: [],
  },
];

export const mockSessionIds = mockSessionData.map((session) => session.sessionId);

/**
 * Generate mock session data with specified count
 */
export function generateMockSessions(count: number) {
  const sessions = [];
  for (let i = 0; i < count; i++) {
    sessions.push({
      sessionId: `MockSession${i.toString().padStart(40, '0')}`,
      rk: `rk${i.toString().padStart(16, '0')}`,
      creativeId: 5000 + i,
      siteId: 10000 + i,
      clickTime: `2025-11-12 ${(10 + (i % 14)).toString().padStart(2, '0')}:${((i * 5) % 60).toString().padStart(2, '0')}:00`,
      additionalParameters:
        i % 3 === 0
          ? []
          : [
              { name: 'utm_source', value: `source_${i}` },
              { name: 'utm_medium', value: `medium_${i}` },
            ],
    });
  }
  return sessions;
}

/**
 * Mock API response for session search
 */
export const mockSessionSearchResponse = {
  success: mockSessionData,
  empty: [],
  error: { message: 'Failed to fetch sessions' },
};
