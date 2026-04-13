export const mockPostbackData = [
  {
    targetdate: '2026-01-01',
    siteId: 100,
    totalSent: 1000,
    totalFailure: 50,
    failureRate: 5.0,
  },
  {
    targetdate: '2026-01-02',
    siteId: 101,
    totalSent: 2000,
    totalFailure: 100,
    failureRate: 5.0,
  },
  {
    targetdate: '2026-01-03',
    siteId: 102,
    totalSent: 1500,
    totalFailure: 75,
    failureRate: 5.0,
  },
  {
    targetdate: '2026-01-04',
    siteId: 100,
    totalSent: 3000,
    totalFailure: 600,
    failureRate: 20.0,
  },
  {
    targetdate: '2026-01-05',
    siteId: 101,
    totalSent: 2500,
    totalFailure: 125,
    failureRate: 5.0,
  },
];

export const mockEmptyPostbackData: any[] = [];

export const mockPostbackDataWithSites = (siteIds: string) => {
  const ids = siteIds.split(',').map(id => parseInt(id.trim()));
  return mockPostbackData.filter(item => ids.includes(item.siteId));
};

export const mockPostbackDataByDateRange = (fromDate: string, toDate: string) => {
  return mockPostbackData.filter(item => {
    return item.targetdate >= fromDate && item.targetdate <= toDate;
  });
};

export const mockPostbackErrorResponse = {
  error: 'Internal Server Error',
  message: 'Failed to fetch postback metrics',
  statusCode: 500,
};
