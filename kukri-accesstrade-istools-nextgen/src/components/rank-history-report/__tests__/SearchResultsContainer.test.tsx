/**
 * SearchResultsContainer Tests
 * Tests search results container with empty states, loading states, and CSV export functionality
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SearchResultsContainer from '../SearchResultsContainer';
import * as useRankHistoryDataHook from '@/hooks/useRankHistoryData';
import * as csvExportModule from '@/utils/csvExport';

jest.mock('@/hooks/useRankHistoryData');
jest.mock('@/utils/csvExport');

const mockUseRankHistoryData = useRankHistoryDataHook.useRankHistoryData as jest.MockedFunction<
  typeof useRankHistoryDataHook.useRankHistoryData
>;
const mockExportToCSV = csvExportModule.exportToCSV as jest.MockedFunction<typeof csvExportModule.exportToCSV>;

describe('SearchResultsContainer', () => {
  const mockOnExport = jest.fn();
  const mockOnPageChange = jest.fn();
  const mockOnExpandPublisher = jest.fn();
  const mockOnSelectPublisher = jest.fn();

  const mockHookData = {
    publishers: [
      { id: '1001', status: 'active', sitesCount: 5, recentChanges: 2 },
      { id: '1002', status: 'inactive', sitesCount: 3, recentChanges: 0 },
    ],
    loading: false,
    error: null,
    pagination: {
      currentPage: 1,
      totalPages: 5,
      pageSize: 10,
      totalRecords: 50,
    },
    selectedPublisherIds: [],
    expandedPublisherIds: [],
    monthlyRecords: {},
    monthlyRecordsLoading: {},
    dateRange: { startDate: '2024-01-01', endDate: '2024-12-31' },
    hasSearchResults: true,
    onPageChange: mockOnPageChange,
    onExpandPublisher: mockOnExpandPublisher,
    onSelectPublisher: mockOnSelectPublisher,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseRankHistoryData.mockReturnValue(mockHookData as any);
    mockExportToCSV.mockResolvedValue();
  });

  describe('Basic rendering', () => {
    it('SHOULD render container WHEN component mounts WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('50 publishers found')).toBeInTheDocument();
    });

    it('SHOULD display loading state WHEN loading is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        loading: true,

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });

    it('SHOULD display ready state WHEN no search results WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        hasSearchResults: false,

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      expect(screen.getByText('Ready to search')).toBeInTheDocument();
    });

    it('SHOULD display no results message WHEN totalRecords is 0 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        pagination: { ...mockHookData.pagination, totalRecords: 0

      // then
      // Add assertions here
     },
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      expect(screen.getByText('No results found for current search criteria')).toBeInTheDocument();
    });

    it('SHOULD render PublisherOverviewTable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Publisher ID')).toBeInTheDocument();
    });
  });

  describe('Selected publishers display', () => {
    it('SHOULD show selected count WHEN publishers are selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        selectedPublisherIds: ['1001', '1002'],

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      expect(screen.getByText(/\(2 selected\)/)).toBeInTheDocument();
    });

    it('SHOULD not show selected count WHEN no publishers selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      expect(screen.queryByText(/selected\)/)).not.toBeInTheDocument();
    });

    it('SHOULD display badge on export button WHEN publishers selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        selectedPublisherIds: ['1001', '1002', '1003'],

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const badges = screen.getAllByText('3');
      expect(badges.length).toBeGreaterThan(0);
    });
  });

  describe('Export functionality', () => {
    it('SHOULD enable export button WHEN has search results WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).not.toBeDisabled();
    });

    it('SHOULD disable export button WHEN no search results WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        hasSearchResults: false,

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toBeDisabled();
    });

    it('SHOULD disable export button WHEN loading WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        loading: true,

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toBeDisabled();
    });

    it('SHOULD disable export button WHEN totalRecords is 0 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        pagination: { ...mockHookData.pagination, totalRecords: 0

      // then
      // Add assertions here
     },
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toBeDisabled();
    });

    it('SHOULD call exportToCSV WHEN export button clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      
      const exportButton = screen.getByText(/Export CSV/);
      fireEvent.click(exportButton);

      await waitFor(() => {
        expect(mockExportToCSV).toHaveBeenCalledWith(
          expect.objectContaining({
            publishers: mockHookData.publishers,
            monthlyRecords: mockHookData.monthlyRecords,
          }),
          { format: 'csv', includeFilters: true }
        );
      });
    });

    it('SHOULD call onExport callback WHEN export succeeds WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      
      const exportButton = screen.getByText(/Export CSV/);
      fireEvent.click(exportButton);

      await waitFor(() => {
        expect(mockOnExport).toHaveBeenCalledWith({ format: 'csv', includeFilters: true });
      });
    });

    it('SHOULD export only selected publishers WHEN publishers are selected WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        selectedPublisherIds: ['1001'],

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      
      const exportButton = screen.getByText(/Export CSV/);
      fireEvent.click(exportButton);

      await waitFor(() => {
        expect(mockExportToCSV).toHaveBeenCalledWith(
          expect.objectContaining({
            publishers: [{ id: '1001', status: 'active', sitesCount: 5, recentChanges: 2 }],
          }),
          expect.any(Object)
        );
      });
    });

    it('SHOULD show alert WHEN export fails WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
      mockExportToCSV.mockRejectedValue(new Error('Export failed'));

      render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      
      const exportButton = screen.getByText(/Export CSV/);
      fireEvent.click(exportButton);

      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith('Export failed. Please try again.');
      });

      alertSpy.mockRestore();
    });

    it('SHOULD not call onExport callback WHEN export fails WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
      mockExportToCSV.mockRejectedValue(new Error('Export failed'));

      render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      
      const exportButton = screen.getByText(/Export CSV/);
      fireEvent.click(exportButton);

      await waitFor(() => {
        expect(mockOnExport).not.toHaveBeenCalled();
      });

      alertSpy.mockRestore();
    });

    it('SHOULD include dateRange in export filters WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      
      const exportButton = screen.getByText(/Export CSV/);
      fireEvent.click(exportButton);

      await waitFor(() => {
        expect(mockExportToCSV).toHaveBeenCalledWith(
          expect.objectContaining({
            filters: expect.objectContaining({
              dateRange: { startDate: '2024-01-01', endDate: '2024-12-31' },
            }),
          }),
          expect.any(Object)
        );
      });
    });
  });

  describe('Error handling', () => {
    it('SHOULD display error message WHEN error exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        error: 'Failed to fetch data',

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      expect(screen.getByText('Search Error')).toBeInTheDocument();
      expect(screen.getByText('Failed to fetch data')).toBeInTheDocument();
    });

    it('SHOULD not display error message WHEN error is null WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      expect(screen.queryByText('Search Error')).not.toBeInTheDocument();
    });

    it('SHOULD render error icon WHEN error exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        error: 'Network error',

      // then
      // Add assertions here
    
      } as any);

      const { container } = render(<SearchResultsContainer onExport={mockOnExport} />);
      const errorIcon = container.querySelector('svg');
      expect(errorIcon).toBeInTheDocument();
    });
  });

  describe('Page change handling', () => {
    it('SHOULD call dataOnPageChange WHEN searchHook has no onPageChange WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      
      const nextButton = screen.getByTitle('Next page');
      fireEvent.click(nextButton);

      await waitFor(() => {
        expect(mockOnPageChange).toHaveBeenCalledWith(2, 10);
      });
    });

    it('SHOULD call searchHook onPageChange WHEN available WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const mockSearchHookPageChange = jest.fn().mockResolvedValue(undefined);
      const searchHook = {
        ...mockHookData,
        onPageChange: mockSearchHookPageChange,

      // then
      // Add assertions here
    
      };

      render(<SearchResultsContainer searchHook={searchHook as any} onExport={mockOnExport} />);
      
      const nextButton = screen.getByTitle('Next page');
      fireEvent.click(nextButton);

      await waitFor(() => {
        expect(mockSearchHookPageChange).toHaveBeenCalledWith(2, 10);
        expect(mockOnPageChange).not.toHaveBeenCalled();
      });
    });

    it('SHOULD handle page change error gracefully WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const mockSearchHookPageChange = jest.fn().mockRejectedValue(new Error('Page change failed'));
      const searchHook = {
        ...mockHookData,
        onPageChange: mockSearchHookPageChange,

      // then
      // Add assertions here
    
      };

      render(<SearchResultsContainer searchHook={searchHook as any} onExport={mockOnExport} />);
      
      const nextButton = screen.getByTitle('Next page');
      fireEvent.click(nextButton);

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          '❌ Failed to change page:',
          expect.any(Error)
        );
      });

      consoleSpy.mockRestore();
    });
  });

  describe('Custom className', () => {
    it('SHOULD apply custom className WHEN provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <SearchResultsContainer className="custom-class" onExport={mockOnExport} />
      );
      const mainDiv = container.firstChild;
      expect(mainDiv).toHaveClass('custom-class');
    });

    it('SHOULD include default space-y-4 class WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<SearchResultsContainer onExport={mockOnExport} />);
      const mainDiv = container.firstChild;
      expect(mainDiv).toHaveClass('space-y-4');
    });
  });

  describe('Tooltip text', () => {
    it('SHOULD show export tooltip WHEN button is enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toHaveAttribute(
        'title',
        'Export 50 publishers with all monthly records to CSV'
      );
    });

    it('SHOULD show selected count in tooltip WHEN publishers selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        selectedPublisherIds: ['1001', '1002'],

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toHaveAttribute(
        'title',
        'Export 2 publishers with all monthly records to CSV'
      );
    });

    it('SHOULD show waiting message WHEN loading WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        loading: true,

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toHaveAttribute('title', 'Please wait while searching...');
    });

    it('SHOULD show search first message WHEN no search performed WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        hasSearchResults: false,

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toHaveAttribute('title', 'Please perform a search first');
    });

    it('SHOULD show no results message WHEN totalRecords is 0 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        pagination: { ...mockHookData.pagination, totalRecords: 0

      // then
      // Add assertions here
     },
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const exportButton = screen.getByText(/Export CSV/);
      expect(exportButton).toHaveAttribute('title', 'No results to export');
    });
  });

  describe('Publisher table integration', () => {
    it('SHOULD pass publishers to table WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('1001')).toBeInTheDocument();
      expect(screen.getByText('1002')).toBeInTheDocument();
    });

    it('SHOULD pass loading state to table WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        loading: true,
        publishers: [],

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);

      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('SHOULD pass pagination to table WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<SearchResultsContainer onExport={mockOnExport

      // then
      // Add assertions here
    } />);

      expect(screen.getByText(/of 50 publishers/)).toBeInTheDocument();
    });

    it('SHOULD pass selected publisher IDs to table WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseRankHistoryData.mockReturnValue({
        ...mockHookData,
        selectedPublisherIds: ['1001'],

      // then
      // Add assertions here
    
      } as any);

      render(<SearchResultsContainer onExport={mockOnExport} />);
      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes.some(cb => cb.getAttribute('checked') !== null)).toBe(true);
    });
  });
});
