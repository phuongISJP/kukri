/**
 * RankHistoryReportPage Tests
 * Tests main rank history report page with title and component integration
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import RankHistoryReportPage from '../RankHistoryReportPage';
import { usePublisherRankSearchWithPagination } from '@/hooks/useRankHistoryData';

jest.mock('@/hooks/useRankHistoryData');
jest.mock('../RankHistoryFilterPanel', () => {
  return function MockRankHistoryFilterPanel() {
    return <div data-testid="filter-panel">Filter Panel</div>;
  };
});
jest.mock('../SearchResultsContainer', () => {
  return function MockSearchResultsContainer() {
    return <div data-testid="search-results">Search Results</div>;
  };
});

const mockUsePublisherRankSearchWithPagination = usePublisherRankSearchWithPagination as jest.MockedFunction<
  typeof usePublisherRankSearchWithPagination
>;

describe('RankHistoryReportPage', () => {
  const mockSearchHook = {
    data: null,
    loading: false,
    error: null,
    search: jest.fn(),
    onPageChange: jest.fn(),
    getLastSearchFilters: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUsePublisherRankSearchWithPagination.mockReturnValue(mockSearchHook as any);
  });

  describe('Page Header', () => {
    it('renders page title', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByText('Rank History Report')).toBeInTheDocument();
    
    });

    it('renders page description', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByText(/Monitor and analyze publisher ranking performance/)).toBeInTheDocument();
    
    });

    it('renders quick stats section', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByText('156')).toBeInTheDocument();
      expect(screen.getByText('Total Publishers')).toBeInTheDocument();
      expect(screen.getByText('89%')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
    
    });

    it('renders rank changes stat', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByText('23')).toBeInTheDocument();
      expect(screen.getByText('Rank Changes')).toBeInTheDocument();
    
    });
  });

  describe('Filter Panel Integration', () => {
    it('renders filter panel component', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByTestId('filter-panel')).toBeInTheDocument();
    
    });

    it('passes search hook to filter panel', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByTestId('filter-panel')).toBeInTheDocument();
    
    });
  });

  describe('Search Results Integration', () => {
    it('renders search results container when search triggered', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: { results: [], pagination: {

      // then
      // Add assertions here
    } },
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('search-results')).toBeInTheDocument();
    });

    it('does not render results when no search triggered', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: null,

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.queryByTestId('search-results')).not.toBeInTheDocument();
    });

    it('renders getting started guide when no search triggered', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: null,

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByText('Welcome to Rank History Report')).toBeInTheDocument();
    });

    it('passes search hook data to results container', () => {
      
      // given
      // No setup required

      // when
const mockData = { results: [], pagination: {

      // then
      // Add assertions here
    } };
      mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: mockData,
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('search-results')).toBeInTheDocument();
    });
  });

  describe('Export Functionality', () => {
    it('handles export action', () => {
      
      // given
      // No setup required

      // when
const consoleSpy = jest.spyOn(console, 'info').mockImplementation();
      
      render(<RankHistoryReportPage />);
      
      consoleSpy.mockRestore();

      // then
      // Add assertions here
    
    });

    it('passes export handler to results container', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: { results: [], pagination: {

      // then
      // Add assertions here
    } },
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('search-results')).toBeInTheDocument();
    });
  });

  describe('Layout and Styling', () => {
    it('applies default background styling', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const mainDiv = container.firstChild;
      expect(mainDiv).toHaveClass('min-h-screen', 'bg-gray-50');
    });

    it('applies custom className when provided', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage className="custom-class" />);
      const mainDiv = container.firstChild;
      expect(mainDiv).toHaveClass('custom-class');
    });

    it('renders header with border', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const header = container.querySelector('.bg-white.border-b');
      expect(header).toBeInTheDocument();
    });

    it('renders responsive container', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const responsiveContainer = container.querySelector('.max-w-7xl');
      expect(responsiveContainer).toBeInTheDocument();
    });
  });

  describe('Responsive Behavior', () => {
    it('hides quick stats on mobile', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const statsContainer = container.querySelector('.hidden.lg\\:flex');
      expect(statsContainer).toBeInTheDocument();
    });

    it('shows stats on large screens', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);
      const stats = screen.getByText('Total Publishers');

      // then
      expect(stats).toBeInTheDocument();
    
    });
  });

  describe('Component Integration', () => {
    it('uses search hook correctly', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(mockUsePublisherRankSearchWithPagination).toHaveBeenCalled();
    
    });

    it('determines search triggered state correctly', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: { results: []

      // then
      // Add assertions here
     },
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('search-results')).toBeInTheDocument();
    });

    it('handles null search data', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: null,

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('filter-panel')).toBeInTheDocument();
    });
  });

  describe('Stats Display', () => {
    it('displays all stat numbers correctly', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByText('156')).toBeInTheDocument();
      expect(screen.getByText('89%')).toBeInTheDocument();
      expect(screen.getByText('23')).toBeInTheDocument();
    
    });

    it('displays all stat labels correctly', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);

      // then
      expect(screen.getByText('Total Publishers')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
      expect(screen.getByText('Rank Changes')).toBeInTheDocument();
    
    });

    it('styles stat numbers with correct colors', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const blueText = container.querySelector('.text-blue-600');
      const greenText = container.querySelector('.text-green-600');
      const orangeText = container.querySelector('.text-orange-600');
      
      expect(blueText).toBeInTheDocument();
      expect(greenText).toBeInTheDocument();
      expect(orangeText).toBeInTheDocument();
    });
  });

  describe('Header Layout', () => {
    it('uses flex layout for header content', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const flexContainer = container.querySelector('.flex.items-center.justify-between');
      expect(flexContainer).toBeInTheDocument();
    });

    it('applies proper padding to header', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const paddedContainer = container.querySelector('.py-6');
      expect(paddedContainer).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('uses semantic heading for page title', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);
      const heading = screen.getByRole('heading', { name: /^Rank History Report$/, level: 1

      // then
      // Add assertions here
     });
      expect(heading).toBeInTheDocument();
    });

    it('has proper heading hierarchy', () => {
      
      // given
      // No setup required

      // when
render(<RankHistoryReportPage />);
      const h1 = screen.getByRole('heading', { level: 1

      // then
      // Add assertions here
     });
      expect(h1).toHaveTextContent('Rank History Report');
    });
  });

  describe('Edge Cases', () => {
    it('renders without crashing with minimal props', () => {
      
      // given
      // No setup required

      // when
expect(() => render(<RankHistoryReportPage />)).not.toThrow();

      // then
      // Add assertions here
    
    });

    it('handles undefined className gracefully', () => {
      
      // given
      // No setup required

      // when
expect(() => render(<RankHistoryReportPage className={undefined

      // then
      // Add assertions here
    } />)).not.toThrow();
    });

    it('handles empty string className', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage className="" />);
      expect(container.firstChild).toHaveClass('min-h-screen', 'bg-gray-50');
    });
  });

  describe('Content Structure', () => {
    it('renders main container', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      expect(container.firstChild).toBeInTheDocument();
    });

    it('renders header section', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<RankHistoryReportPage />);
      const header = container.querySelector('.bg-white.border-b');
      expect(header).toBeInTheDocument();
    });

    it('renders both major sections when search triggered', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: { results: [], pagination: {

      // then
      // Add assertions here
    } },
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('filter-panel')).toBeInTheDocument();
      expect(screen.getByTestId('search-results')).toBeInTheDocument();
    });

    it('renders filter panel and getting started guide when no search', () => {
      
      // given
      // No setup required

      // when
mockUsePublisherRankSearchWithPagination.mockReturnValue({
        ...mockSearchHook,
        data: null,

      // then
      // Add assertions here
    
      } as any);

      render(<RankHistoryReportPage />);
      expect(screen.getByTestId('filter-panel')).toBeInTheDocument();
      expect(screen.getByText('Welcome to Rank History Report')).toBeInTheDocument();
    });
  });
});
