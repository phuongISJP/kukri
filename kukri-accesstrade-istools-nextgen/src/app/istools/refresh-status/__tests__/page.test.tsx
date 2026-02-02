/**
 * RefreshStatusPage Tests
 * Tests main refresh status page with loading, error, and data states
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import RefreshStatusPage from '../page';
import { useRefreshStatus } from '@/hooks/useRefreshStatus';
import { mockRefreshStatusData } from '@/components/refresh-status/__tests__/fixtures/refresh-status.fixture';

// Mock the useRefreshStatus hook
jest.mock('@/hooks/useRefreshStatus');

// Mock child components
jest.mock('@/components/refresh-status/RefreshStatusHeader', () => {
  return function MockRefreshStatusHeader({ data }: { data: unknown }) {
    return <div data-testid="refresh-status-header">Header - Country: {(data as { country?: string })?.country}</div>;
  };
});

jest.mock('@/components/refresh-status/RefreshStatusTabs', () => {
  return function MockRefreshStatusTabs({
    activeTab,
    onTabChange,
    counts,
  }: {
    activeTab: string;
    onTabChange: (tab: string) => void;
    counts?: { conversionConfirmed?: number; conversionOccurred?: number; clickLog?: number };
  }) {
    return (
      <div data-testid="refresh-status-tabs">
        <span data-testid="active-tab">{activeTab}</span>
        <span data-testid="counts">
          {counts?.conversionConfirmed},{counts?.conversionOccurred},{counts?.clickLog}
        </span>
        <button data-testid="tab-conversionConfirmed" onClick={() => onTabChange('conversionConfirmed')}>
          Conversion Confirmed
        </button>
        <button data-testid="tab-conversionOccurred" onClick={() => onTabChange('conversionOccurred')}>
          Conversion Occurred
        </button>
        <button data-testid="tab-clickLog" onClick={() => onTabChange('clickLog')}>
          Click Log
        </button>
      </div>
    );
  };
});

jest.mock('@/components/refresh-status/MonthStatusTable', () => {
  return function MockMonthStatusTable({
    data,
    className,
  }: {
    data: Array<{ month: string }>;
    className?: string;
  }) {
    return (
      <div data-testid="month-status-table" className={className}>
        Table - {data.length} items
        {data.map((item, index) => (
          <span key={index} data-testid={`table-item-${index}`}>
            {item.month}
          </span>
        ))}
      </div>
    );
  };
});

jest.mock('@/components/ui/PageContainer', () => ({
  PageContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="page-container">{children}</div>
  ),
}));

jest.mock('@/components/ui/PageTitle', () => ({
  PageTitle: ({ children }: { children: React.ReactNode }) => (
    <h1 data-testid="page-title">{children}</h1>
  ),
}));

jest.mock('@/components/ui/tailwind', () => ({
  LoadingSpinner: ({ message }: { message?: string }) => (
    <div data-testid="loading-spinner">{message}</div>
  ),
}));

const mockUseRefreshStatus = useRefreshStatus as jest.MockedFunction<typeof useRefreshStatus>;

describe('RefreshStatusPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Loading state', () => {
    it('SHOULD show loading spinner WHEN data is loading', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: true,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
      expect(screen.getByText('Loading refresh status data...')).toBeInTheDocument();
    });

    it('SHOULD not render header, tabs, or table WHEN loading', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: true,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.queryByTestId('refresh-status-header')).not.toBeInTheDocument();
      expect(screen.queryByTestId('refresh-status-tabs')).not.toBeInTheDocument();
      expect(screen.queryByTestId('month-status-table')).not.toBeInTheDocument();
    });
  });

  describe('Error state', () => {
    it('SHOULD show error message WHEN there is an error', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { message: 'Failed to fetch refresh status data' },
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByText('Error: Failed to fetch refresh status data')).toBeInTheDocument();
    });

    it('SHOULD not render header, tabs, or table WHEN there is an error', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { message: 'Network error' },
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.queryByTestId('refresh-status-header')).not.toBeInTheDocument();
      expect(screen.queryByTestId('refresh-status-tabs')).not.toBeInTheDocument();
      expect(screen.queryByTestId('month-status-table')).not.toBeInTheDocument();
    });

    it('SHOULD not render loading spinner WHEN there is an error', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { message: 'Server error' },
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.queryByTestId('loading-spinner')).not.toBeInTheDocument();
    });
  });

  describe('No data state', () => {
    it('SHOULD show "No data available" WHEN data is null', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('SHOULD not render header, tabs, or table WHEN data is null', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.queryByTestId('refresh-status-header')).not.toBeInTheDocument();
      expect(screen.queryByTestId('refresh-status-tabs')).not.toBeInTheDocument();
      expect(screen.queryByTestId('month-status-table')).not.toBeInTheDocument();
    });
  });

  describe('Success state with data', () => {
    it('SHOULD render page title correctly', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('page-title')).toBeInTheDocument();
      expect(screen.getByText('Data Refresh Status')).toBeInTheDocument();
    });

    it('SHOULD render header with data', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('refresh-status-header')).toBeInTheDocument();
      expect(screen.getByText(/Header - Country: VN/)).toBeInTheDocument();
    });

    it('SHOULD render tabs with correct counts', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('refresh-status-tabs')).toBeInTheDocument();
      // mockRefreshStatusData has 4 items in each array
      expect(screen.getByTestId('counts')).toHaveTextContent('4,4,4');
    });

    it('SHOULD render table with conversion confirmed data by default', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('month-status-table')).toBeInTheDocument();
      expect(screen.getByTestId('active-tab')).toHaveTextContent('conversionConfirmed');
      expect(screen.getByText('Table - 4 items')).toBeInTheDocument();
    });

    it('SHOULD render page container', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('page-container')).toBeInTheDocument();
    });
  });

  describe('Tab switching', () => {
    it('SHOULD switch to conversionOccurred data WHEN conversionOccurred tab is clicked', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });
      render(<RefreshStatusPage />);

      // when
      fireEvent.click(screen.getByTestId('tab-conversionOccurred'));

      // then
      expect(screen.getByTestId('active-tab')).toHaveTextContent('conversionOccurred');
      // Verify the table is re-rendered with conversionOccurred data
      expect(screen.getByTestId('month-status-table')).toBeInTheDocument();
    });

    it('SHOULD switch to clickLog data WHEN clickLog tab is clicked', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });
      render(<RefreshStatusPage />);

      // when
      fireEvent.click(screen.getByTestId('tab-clickLog'));

      // then
      expect(screen.getByTestId('active-tab')).toHaveTextContent('clickLog');
    });

    it('SHOULD switch back to conversionConfirmed data WHEN conversionConfirmed tab is clicked', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });
      render(<RefreshStatusPage />);

      // First switch to clickLog
      fireEvent.click(screen.getByTestId('tab-clickLog'));
      expect(screen.getByTestId('active-tab')).toHaveTextContent('clickLog');

      // when
      fireEvent.click(screen.getByTestId('tab-conversionConfirmed'));

      // then
      expect(screen.getByTestId('active-tab')).toHaveTextContent('conversionConfirmed');
    });

    it('SHOULD display correct table data for each tab', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });
      render(<RefreshStatusPage />);

      // Initial state: conversionConfirmed (4 items)
      expect(screen.getByText('Table - 4 items')).toBeInTheDocument();

      // when switching to conversionOccurred
      fireEvent.click(screen.getByTestId('tab-conversionOccurred'));

      // then
      expect(screen.getByText('Table - 4 items')).toBeInTheDocument();

      // when switching to clickLog
      fireEvent.click(screen.getByTestId('tab-clickLog'));

      // then
      expect(screen.getByText('Table - 4 items')).toBeInTheDocument();
    });
  });

  describe('Layout and structure', () => {
    it('SHOULD render content wrapper with correct styles', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      const { container } = render(<RefreshStatusPage />);

      // then
      const contentWrapper = container.querySelector('.bg-white.shadow-sm');
      expect(contentWrapper).toBeInTheDocument();
    });

    it('SHOULD apply correct className to MonthStatusTable', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      const table = screen.getByTestId('month-status-table');
      expect(table).toHaveClass('mt-4');
    });
  });

  describe('Hook integration', () => {
    it('SHOULD call useRefreshStatus hook on mount', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(mockUseRefreshStatus).toHaveBeenCalledTimes(1);
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle empty arrays in data', () => {
      // given
      const emptyData = {
        ...mockRefreshStatusData,
        conversionConfirmed: [],
        conversionOccurred: [],
        clickLog: [],
      };
      mockUseRefreshStatus.mockReturnValue({
        data: emptyData,
        isLoading: false,
        isError: false,
        error: null,
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByTestId('counts')).toHaveTextContent('0,0,0');
      expect(screen.getByText('Table - 0 items')).toBeInTheDocument();
    });

    it('SHOULD handle undefined error message gracefully', () => {
      // given
      mockUseRefreshStatus.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { message: undefined as unknown as string },
        refetch: jest.fn(),
      });

      // when
      render(<RefreshStatusPage />);

      // then
      expect(screen.getByText(/Error:/)).toBeInTheDocument();
    });
  });
});
