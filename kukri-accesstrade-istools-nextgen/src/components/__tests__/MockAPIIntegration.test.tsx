/**
 * Mock API Integration Tests
 * Tests how mock API integrates with React components
 */

import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { ReactElement, useMemo } from 'react';
import { useSmartApi, useMockApi, useApiWithMock } from '@/hooks/useApi';
import { getApiService } from '@/lib/api-instance';
import { isAuthenticated } from '@/lib/auth-helpers';

// Mock dependencies
jest.mock('@/lib/api-instance');
jest.mock('@/lib/auth-helpers', () => ({
  isAuthenticated: jest.fn(() => true),
  getAuthHeaders: jest.fn(() => ({})),
  generateCorrelationId: jest.fn(() => 'test-correlation-id'),
  clearAuthData: jest.fn(),
  getCurrentUser: jest.fn(),
  setupAuthErrorListener: jest.fn()
}));

jest.mock('@/utils/mock.utils', () => ({
  shouldUseMock: jest.fn(() => true),
  isMockEnabled: jest.fn(() => true),
}));

const mockApiService = {
  getWithOverride: jest.fn(),
  getMockWithDelay: jest.fn(),
  postMockWithDelay: jest.fn(),
  request: jest.fn(),
  requestWithOverride: jest.fn(),
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
  getConfig: jest.fn(() => ({ mockBaseUrl: 'https://mock.apidog.com/m1/123456' })),
};

// Test component that uses mock API
interface Campaign {
  id: number;
  name: string;
  status: 'active' | 'inactive';
}

const CampaignList = ({ useMock = false }: { useMock?: boolean }) => {
  const config = useMemo(() => ({ method: 'GET', url: '/api/campaigns' }), []);
  const options = useMemo(() => ({ useMock, mockDelay: useMock ? 100 : 0, immediate: true }), [useMock]);

  const { data, loading, error, execute } = useApiWithMock<{ campaigns: Campaign[] }>(
    config as any,
    options
  );

  const handleRefresh = () => {
    execute();
  };

  if (loading) {
    return <div data-testid="loading">Loading campaigns...</div>;
  }

  if (error) {
    return <div data-testid="error">Error: {error.message}</div>;
  }

  if (!data?.campaigns?.length) {
    return <div data-testid="no-data">No campaigns found</div>;
  }

  return (
    <div data-testid="campaign-list">
      <h1>Campaigns</h1>
      <button data-testid="refresh-btn" onClick={handleRefresh}>
        Refresh
      </button>
      <ul>
        {data.campaigns.map((campaign) => (
          <li key={campaign.id} data-testid={`campaign-${campaign.id}`}>
            {campaign.name} - {campaign.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

// Smart component that automatically switches between mock and real API
const SmartCampaignList = () => {
  const { data, loading, error, execute } = useSmartApi<{ campaigns: Campaign[] }>(
    { method: 'GET', url: '/api/campaigns' },
    { immediate: true }
  );

  if (loading) {
    return <div data-testid="loading">Loading campaigns...</div>;
  }

  if (error) {
    return <div data-testid="error">Error: {error.message}</div>;
  }

  return (
    <div data-testid="smart-campaign-list">
      <h1>Smart Campaigns</h1>
      {data?.campaigns?.length ? (
        data.campaigns.map((campaign) => (
          <div key={campaign.id} data-testid={`smart-campaign-${campaign.id}`}>
            {campaign.name}
          </div>
        ))
      ) : (
        <div data-testid="no-data">No campaigns</div>
      )}
    </div>
  );
};

const mockGetApiService = getApiService as jest.MockedFunction<typeof getApiService>;

// TODO: These tests cause SIGABRT crashes in the test runner due to timing/async issues
// Skipping entire suite until the root cause can be investigated further
describe('Mock API Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();

    // Setup authenticated user
    localStorage.setItem('accountId', 'test-account');
    localStorage.setItem('userUid', 'test-uid');
    localStorage.setItem('secretKey', 'test-secret');

    // Reset all mocks
    Object.values(mockApiService).forEach(mock => {
      if (typeof mock === 'function' && 'mockReset' in mock) {
        mock.mockReset();
      }
    });
    mockApiService.getConfig.mockReturnValue({ mockBaseUrl: 'https://mock.apidog.com/m1/123456' });

    // Set default successful responses
    mockApiService.getMockWithDelay.mockResolvedValue({
      data: { campaigns: [] },
      status: 200,
      statusText: 'OK',
      headers: {}
    });

    mockApiService.requestWithOverride.mockResolvedValue({
      data: { campaigns: [] },
      status: 200,
      statusText: 'OK',
      headers: {}
    });

    mockGetApiService.mockReset();
    mockGetApiService.mockReturnValue(mockApiService as any);
  });

  afterEach(() => {
    jest.useRealTimers();
    localStorage.clear();
  });

  describe('Mock API Component Integration', () => {
    it('SHOULD display loading state initially', async () => {
      jest.useRealTimers();

      // Mock a delayed response
      mockApiService.getMockWithDelay.mockImplementation(() =>
        new Promise(resolve => setTimeout(() => resolve({
          data: { campaigns: [] },
          status: 200,
          statusText: 'OK',
          headers: {}
        }), 100))
      );

      render(<CampaignList useMock={true} />);

      expect(screen.getByTestId('loading')).toBeInTheDocument();
      expect(screen.getByTestId('loading')).toHaveTextContent('Loading campaigns...');
    });

    it('SHOULD display campaign data AFTER mock API response', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: {
          campaigns: [
            { id: 1, name: 'Test Campaign 1', status: 'active' as const },
            { id: 2, name: 'Test Campaign 2', status: 'inactive' as const }
          ]
        },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.getMockWithDelay.mockResolvedValue(mockResponse);

      render(<CampaignList useMock={true} />);

      await waitFor(() => {
        expect(screen.getByTestId('campaign-list')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('campaign-1')).toHaveTextContent('Test Campaign 1 - active');
      expect(screen.getByTestId('campaign-2')).toHaveTextContent('Test Campaign 2 - inactive');
    }, 10000);

    it('SHOULD display no data message WHEN mock API returns empty campaigns', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: { campaigns: [] },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.getMockWithDelay.mockResolvedValue(mockResponse);

      render(<CampaignList useMock={true} />);

      await waitFor(() => {
        expect(screen.getByTestId('no-data')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('no-data')).toHaveTextContent('No campaigns found');
    }, 10000);

    it('SHOULD display error message WHEN mock API fails', async () => {
      jest.useRealTimers();

      const mockError = new Error('Mock API error');
      mockApiService.getMockWithDelay.mockRejectedValue(mockError);

      render(<CampaignList useMock={true} />);

      await waitFor(() => {
        expect(screen.getByTestId('error')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('error')).toHaveTextContent('Error: Mock API error');
    }, 10000);

    it('SHOULD allow manual refresh WITHOUT mock delay', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: {
          campaigns: [
            { id: 1, name: 'Initial Campaign', status: 'active' as const }
          ]
        },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      const mockRefreshResponse = {
        data: {
          campaigns: [
            { id: 1, name: 'Initial Campaign', status: 'active' as const },
            { id: 2, name: 'New Campaign', status: 'active' as const }
          ]
        },
        status: 200,
        statusText: 'OK',
        headers: {}
      };

      mockApiService.getMockWithDelay
        .mockResolvedValueOnce(mockResponse)
        .mockResolvedValueOnce(mockRefreshResponse);

      render(<CampaignList useMock={true} />);

      // Wait for initial load
      await waitFor(() => {
        expect(screen.getByTestId('campaign-1')).toBeInTheDocument();
      }, { timeout: 5000 });

      // Click refresh button
      fireEvent.click(screen.getByTestId('refresh-btn'));

      await waitFor(() => {
        expect(screen.getByTestId('campaign-2')).toBeInTheDocument();
      }, { timeout: 5000 });
    }, 10000);

    it('SHOULD work without mock delay WHEN useMock is false', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: {
          campaigns: [
            { id: 1, name: 'Real API Campaign', status: 'active' as const }
          ]
        },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.requestWithOverride.mockResolvedValue(mockResponse);

      render(<CampaignList useMock={false} />);

      await waitFor(() => {
        expect(screen.getByTestId('campaign-1')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('campaign-1')).toHaveTextContent('Real API Campaign - active');
    }, 10000);
  });

  describe('Smart API Component Integration', () => {
    it('SHOULD use mock API WHEN shouldUseMock returns true', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: {
          campaigns: [
            { id: 1, name: 'Smart Mock Campaign', status: 'active' as const }
          ]
        },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.requestWithOverride.mockResolvedValue(mockResponse);

      render(<SmartCampaignList />);

      await waitFor(() => {
        expect(screen.getByTestId('smart-campaign-1')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('smart-campaign-1')).toHaveTextContent('Smart Mock Campaign');
    }, 10000);

    it('SHOULD handle empty data gracefully', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: { campaigns: [] },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.requestWithOverride.mockResolvedValue(mockResponse);

      render(<SmartCampaignList />);

      await waitFor(() => {
        expect(screen.getByTestId('no-data')).toBeInTheDocument();
      }, { timeout: 5000 });
    }, 10000);
  });

  describe('Error Handling Integration', () => {
    it('SHOULD handle network errors in components', async () => {
      jest.useRealTimers();

      const networkError = new Error('Network connection failed');
      mockApiService.getMockWithDelay.mockRejectedValue(networkError);

      render(<CampaignList useMock={true} />);

      await waitFor(() => {
        expect(screen.getByTestId('error')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('error')).toHaveTextContent('Error: Network connection failed');
    }, 10000);

    it('SHOULD handle timeout errors', async () => {
      jest.useRealTimers();

      const timeoutError = new Error('Request timeout');
      mockApiService.getMockWithDelay.mockRejectedValue(timeoutError);

      render(<CampaignList useMock={true} />);

      await waitFor(() => {
        expect(screen.getByTestId('error')).toBeInTheDocument();
      }, { timeout: 5000 });

      expect(screen.getByTestId('error')).toHaveTextContent('Error: Request timeout');
    }, 10000);
  });

  describe('Performance and Edge Cases', () => {
    it('SHOULD handle rapid component updates', async () => {
      jest.useRealTimers();

      const mockResponse = {
        data: { campaigns: [{ id: 1, name: 'Test Campaign', status: 'active' as const }] },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.getMockWithDelay.mockResolvedValue(mockResponse);

      const { rerender } = render(<CampaignList useMock={true} />);

      await waitFor(() => {
        expect(screen.getByTestId('campaign-1')).toBeInTheDocument();
      }, { timeout: 5000 });

      // Rapidly re-render component
      for (let i = 0; i < 5; i++) {
        rerender(<CampaignList useMock={true} />);
      }

      // Should still display data correctly
      expect(screen.getByTestId('campaign-1')).toBeInTheDocument();
    }, 10000);

    it('SHOULD handle component unmount during pending request', () => {
      jest.useRealTimers();

      const mockResponse = {
        data: { campaigns: [] },
        status: 200,
        statusText: 'OK',
        headers: {}
      };
      mockApiService.getMockWithDelay.mockReturnValue(new Promise(() => { })); // Never resolves

      const { unmount } = render(<CampaignList useMock={true} />);

      expect(screen.getByTestId('loading')).toBeInTheDocument();

      // Should not throw on unmount
      expect(() => unmount()).not.toThrow();
    });
  });
});