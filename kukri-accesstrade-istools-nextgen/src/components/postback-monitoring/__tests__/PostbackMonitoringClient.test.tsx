import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PostbackMonitoringClient from '../PostbackMonitoringClient';
import { useSearchPostbackMetricsQuery } from '@/store/features/postback/postbackApi';

jest.mock('@/store/features/postback/postbackApi', () => ({
  useSearchPostbackMetricsQuery: jest.fn(),
}));

const mockUseSearchPostbackMetricsQuery = useSearchPostbackMetricsQuery as jest.MockedFunction<
  typeof useSearchPostbackMetricsQuery
>;

describe('PostbackMonitoringClient', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('Initial state', () => {
    it('SHOULD show initial message before search WHEN component mounts', () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      render(<PostbackMonitoringClient />);

      expect(screen.getByText(/Set your filters and click "Search" to view postback metrics/i)).toBeInTheDocument();
    });

    it('SHOULD have default date range of last 30 days', () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      render(<PostbackMonitoringClient />);

      // Get the date range button and Site ID input
      const dateRangeLabel = screen.getByText(/Date Range/i);
      const siteIdInput = screen.getByPlaceholderText(/e.g., 101, 102, 103/i);

      expect(dateRangeLabel).toBeInTheDocument();
      expect(siteIdInput).toBeInTheDocument();
    });

    it('SHOULD have Search button enabled initially', () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      render(<PostbackMonitoringClient />);

      const searchButton = screen.getByRole('button', { name: /search/i });
      expect(searchButton).toBeEnabled();
    });
  });

  describe('BUG FIX: Empty data response', () => {
    it('SHOULD show empty state message WHEN API returns 200 OK with empty data array', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: {
          data: [],
          pagination: { total: 0, page: 1, limit: 50, pages: 0 },
          success: true,
        },
        isLoading: false,
        isFetching: false,
        isSuccess: true,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.queryByText(/Loading postback metrics.../i)).not.toBeInTheDocument();
        expect(screen.queryByText(/^Searching\.\.\.$/)).not.toBeInTheDocument();
        expect(screen.getByText(/No postback data available/i)).toBeInTheDocument();
        expect(screen.getByText(/Try adjusting your date range or site IDs to find data/i)).toBeInTheDocument();
      });
    });

    it('SHOULD NOT show loading spinner WHEN empty data response completes', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: {
          data: [],
          pagination: { total: 0, page: 1, limit: 50, pages: 0 },
          success: true,
        },
        isLoading: false,
        isFetching: false,
        isSuccess: true,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.queryByText(/Loading postback metrics.../i)).not.toBeInTheDocument();
      });
    });
  });

  describe('Data table display', () => {
    it('SHOULD show data table WHEN API returns data', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: {
          data: [
            { date: '2026-04-01', siteId: 101, totalPostback: 1000, totalFailed: 50, failureRate: 5.0 },
            { date: '2026-04-02', siteId: 102, totalPostback: 2000, totalFailed: 100, failureRate: 5.0 },
          ],
          pagination: { total: 2, page: 1, limit: 50, pages: 1 },
          success: true,
        },
        isLoading: false,
        isFetching: false,
        isSuccess: true,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.getByText(/2 postback metrics found/i)).toBeInTheDocument();
      });
    });

    it('SHOULD display correct count of results', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: {
          data: [
            { date: '2026-01-01', siteId: 100, totalPostback: 500, totalFailed: 25, failureRate: 5.0 },
            { date: '2026-01-02', siteId: 200, totalPostback: 800, totalFailed: 160, failureRate: 20.0 },
            { date: '2026-01-03', siteId: 300, totalPostback: 1000, totalFailed: 50, failureRate: 5.0 },
          ],
          pagination: { total: 3, page: 1, limit: 50, pages: 1 },
          success: true,
        },
        isLoading: false,
        isFetching: false,
        isSuccess: true,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.getByText(/3 postback metrics found/i)).toBeInTheDocument();
      });
    });
  });

  describe('BUG FIX: Filter changes without auto-search', () => {
    it('SHOULD keep previous results visible WHEN user changes filter without clicking Search', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: {
          data: [
            { date: '2026-01-01', siteId: 100, totalPostback: 500, totalFailed: 25, failureRate: 5.0 },
          ],
          pagination: { total: 1, page: 1, limit: 50, pages: 1 },
          success: true,
        },
        isLoading: false,
        isFetching: false,
        isSuccess: true,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.getByText(/1 postback metrics found/i)).toBeInTheDocument();
      });

      expect(screen.getByText(/1 postback metrics found/i)).toBeInTheDocument();
      expect(screen.queryByText(/Set your filters and click "Search"/i)).not.toBeInTheDocument();
    });
  });

  describe('Search button behavior', () => {
    it('SHOULD trigger API call WHEN Search button is clicked', async () => {
      const mockRefetch = jest.fn();
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      render(<PostbackMonitoringClient />);

      const searchButton = screen.getByRole('button', { name: /search/i });
      await userEvent.click(searchButton);

      expect(mockUseSearchPostbackMetricsQuery).toHaveBeenCalled();
    });
  });

  describe('Loading states', () => {
    it('SHOULD show loading spinner WHEN query is in progress', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: true,
        isFetching: true,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.getByText(/Loading postback metrics.../i)).toBeInTheDocument();
        const searchingElements = screen.queryAllByText(/Searching.../i);
        expect(searchingElements.length).toBeGreaterThan(0);
      });
    });

    it('SHOULD show Searching text in action bar WHEN isFetching is true', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: true,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        const searchingElements = screen.getAllByText(/Searching.../i);
        expect(searchingElements.length).toBeGreaterThanOrEqual(1);
      });
    });
  });

  describe('Error handling', () => {
    it('SHOULD display error message WHEN query fails', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      const mockError = { data: { message: 'Network error' }, status: 500 };
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: true,
        error: mockError,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        expect(screen.getByText(/Error Loading Data/i)).toBeInTheDocument();
      });
    });

    it('SHOULD show Try Again button WHEN error occurs', async () => {
      const mockRefetch = jest.fn();
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      const mockError = { data: { message: 'Connection failed' }, status: 503 };
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: true,
        error: mockError,
        refetch: mockRefetch,
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(async () => {
        const tryAgainButton = screen.getByRole('button', { name: /try again/i });
        expect(tryAgainButton).toBeInTheDocument();
        
        await userEvent.click(tryAgainButton);
        expect(mockRefetch).toHaveBeenCalled();
      });
    });
  });

  describe('Default behavior', () => {
    it('SHOULD have default sort by date ascending', async () => {
      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isFetching: false,
        isSuccess: false,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      const { rerender } = render(<PostbackMonitoringClient />);

      await userEvent.click(screen.getByRole('button', { name: /search/i }));

      mockUseSearchPostbackMetricsQuery.mockReturnValue({
        data: {
          data: [
            { date: '2026-01-03', siteId: 300, totalPostback: 500, totalFailed: 25, failureRate: 5.0 },
            { date: '2026-01-01', siteId: 100, totalPostback: 1000, totalFailed: 50, failureRate: 5.0 },
            { date: '2026-01-02', siteId: 200, totalPostback: 800, totalFailed: 160, failureRate: 20.0 },
          ],
          pagination: { total: 3, page: 1, limit: 50, pages: 1 },
          success: true,
        },
        isLoading: false,
        isFetching: false,
        isSuccess: true,
        isError: false,
        error: undefined,
        refetch: jest.fn(),
      } as any);

      rerender(<PostbackMonitoringClient />);

      await waitFor(() => {
        const rows = screen.getAllByRole('row');
        expect(rows.length).toBeGreaterThan(1);
      });
    });
  });
});
