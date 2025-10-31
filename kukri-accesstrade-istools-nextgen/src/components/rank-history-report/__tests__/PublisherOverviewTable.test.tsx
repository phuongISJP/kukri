/**
 * PublisherOverviewTable Tests
 * Tests publisher overview table with sorting, search, and monthly records display
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import PublisherOverviewTable from '../PublisherOverviewTable';
import type { Publisher, MonthlyRecord } from '@/types/publisher';

describe('PublisherOverviewTable', () => {
  const mockOnPageChange = jest.fn();
  const mockOnExpandPublisher = jest.fn();
  const mockOnSelectPublisher = jest.fn();

  const mockPublishers: Publisher[] = [
    {
      id: '1001',
      name: 'Publisher 1001',
      status: 'ACTIVATED',
      sitesCount: 5,
      recentChanges: 2,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '1002',
      name: 'Publisher 1002',
      status: 'NOT_ACTIVATED',
      sitesCount: 3,
      recentChanges: 0,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '1003',
      name: 'Publisher 1003',
      status: 'DENIED',
      sitesCount: 1,
      recentChanges: 1,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
  ];

  const mockMonthlyRecords: Record<string, MonthlyRecord[]> = {
    '1001': [
      { 
        id: '1',
        publisherId: '1001',
        month: '2024-01', 
        siteId: 'site1',
        campaignId: 'campaign1',
        currentRank: 100,
        previousRank: null,
        updatedBy: null,
        updatedOn: null,
        changeType: 'NO_CHANGE',
        hasChange: false
      },
      { 
        id: '2',
        publisherId: '1001',
        month: '2024-02', 
        siteId: 'site1',
        campaignId: 'campaign1',
        currentRank: 95,
        previousRank: 100,
        updatedBy: null,
        updatedOn: null,
        changeType: 'PROMOTED',
        hasChange: true
      },
    ],
  };

  const mockPagination = {
    currentPage: 1,
    totalPages: 5,
    pageSize: 10,
    totalRecords: 50,
  };

  const defaultProps = {
    data: mockPublishers,
    loading: false,
    pagination: mockPagination,
    onPageChange: mockOnPageChange,
    onExpandPublisher: mockOnExpandPublisher,
    onSelectPublisher: mockOnSelectPublisher,
    selectedPublisherIds: [],
    expandedPublisherIds: [],
    monthlyRecords: mockMonthlyRecords,
    monthlyRecordsLoading: {},
    dateRange: { startDate: '2024-01-01', endDate: '2024-12-31' },
    hasSearchResults: true,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('SHOULD render table WHEN data is provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Publisher ID')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('Sites Count')).toBeInTheDocument();
      expect(screen.getByText('Recent Changes')).toBeInTheDocument();
    });

    it('SHOULD render all publishers WHEN data is provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('1001')).toBeInTheDocument();
      expect(screen.getByText('1002')).toBeInTheDocument();
      expect(screen.getByText('1003')).toBeInTheDocument();
    });

    it('SHOULD render pagination WHEN data is provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText(/Page/)).toBeInTheDocument();
      expect(screen.getByText(/publishers/)).toBeInTheDocument();
    });

    it('SHOULD display sites count with formatting WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);

      const siteCounts = screen.getAllByText('5');
      expect(siteCounts.length).toBeGreaterThan(0);
    });
  });

  describe('Loading states', () => {
    it('SHOULD show loading spinner WHEN loading and no data WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          data={[]}
          loading={true}
        />
      );
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('SHOULD show overlay WHEN loading with existing data WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <PublisherOverviewTable
          {...defaultProps}
          loading={true}
        />
      );
      const overlay = container.querySelector('.fixed.inset-0');
      expect(overlay).toBeInTheDocument();
    });

    it('SHOULD not show loading spinner WHEN not loading WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    });
  });

  describe('Empty states', () => {
    it('SHOULD show no search performed message WHEN no data and no search results WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          data={[]}
          hasSearchResults={false}
        />
      );
      expect(screen.getByText('No search performed')).toBeInTheDocument();
      expect(screen.getByText('Please use the search form above to find publishers')).toBeInTheDocument();
    });

    it('SHOULD show no publishers found message WHEN no data but has search results WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          data={[]}
          hasSearchResults={true}
        />
      );
      expect(screen.getByText('No publishers found')).toBeInTheDocument();
      expect(screen.getByText('Try adjusting your search filters or criteria')).toBeInTheDocument();
    });

    it('SHOULD not show empty state WHEN data exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.queryByText('No search performed yet')).not.toBeInTheDocument();
      expect(screen.queryByText('No publishers found')).not.toBeInTheDocument();
    });
  });

  describe('Select all functionality', () => {
    it('SHOULD have select all checkbox WHEN data exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes.length).toBeGreaterThan(1);
    });

    it('SHOULD check all checkboxes WHEN select all is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const checkboxes = screen.getAllByRole('checkbox');
      const selectAllCheckbox = checkboxes[0];
      
      fireEvent.click(selectAllCheckbox);
      
      expect(mockOnSelectPublisher).toHaveBeenCalledWith(['1001', '1002', '1003']);
    });

    it('SHOULD uncheck all checkboxes WHEN select all is clicked again WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          selectedPublisherIds={['1001', '1002', '1003']}
        />
      );
      const checkboxes = screen.getAllByRole('checkbox');
      const selectAllCheckbox = checkboxes[0];
      
      fireEvent.click(selectAllCheckbox);
      
      expect(mockOnSelectPublisher).toHaveBeenCalledWith([]);
    });

    it('SHOULD be checked WHEN all publishers are selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          selectedPublisherIds={['1001', '1002', '1003']}
        />
      );
      const checkboxes = screen.getAllByRole('checkbox');
      const selectAllCheckbox = checkboxes[0];
      expect(selectAllCheckbox).toBeChecked();
    });

    it('SHOULD be indeterminate WHEN some publishers are selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          selectedPublisherIds={['1001']}
        />
      );
      const checkboxes = screen.getAllByRole('checkbox');
      const selectAllCheckbox = checkboxes[0] as HTMLInputElement;
      expect(selectAllCheckbox.indeterminate).toBe(true);
    });

    it('SHOULD not be checked or indeterminate WHEN no publishers selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const checkboxes = screen.getAllByRole('checkbox');
      const selectAllCheckbox = checkboxes[0] as HTMLInputElement;
      expect(selectAllCheckbox).not.toBeChecked();
      expect(selectAllCheckbox.indeterminate).toBe(false);
    });
  });

  describe('Individual publisher selection', () => {
    it('SHOULD call onSelectPublisher WHEN publisher checkbox is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const checkboxes = screen.getAllByRole('checkbox');
      const firstPublisherCheckbox = checkboxes[1];
      
      fireEvent.click(firstPublisherCheckbox);
      
      expect(mockOnSelectPublisher).toHaveBeenCalledWith(['1001']);
    });

    it('SHOULD add to selection WHEN checkbox is checked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          selectedPublisherIds={['1001']}
        />
      );
      const checkboxes = screen.getAllByRole('checkbox');
      const secondPublisherCheckbox = checkboxes[2];
      
      fireEvent.click(secondPublisherCheckbox);
      
      expect(mockOnSelectPublisher).toHaveBeenCalledWith(['1001', '1002']);
    });

    it('SHOULD remove from selection WHEN checkbox is unchecked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          selectedPublisherIds={['1001', '1002']}
        />
      );
      const checkboxes = screen.getAllByRole('checkbox');
      const firstPublisherCheckbox = checkboxes[1];
      
      fireEvent.click(firstPublisherCheckbox);
      
      expect(mockOnSelectPublisher).toHaveBeenCalledWith(['1002']);
    });

    it('SHOULD highlight selected row WHEN publisher is selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <PublisherOverviewTable
          {...defaultProps}
          selectedPublisherIds={['1001']}
        />
      );
      const selectedRow = container.querySelector('tr.bg-blue-50');
      expect(selectedRow).toBeInTheDocument();
    });
  });

  describe('Expand/collapse functionality', () => {
    it('SHOULD have expand button for each publisher WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const expandButtons = screen.getAllByLabelText('Expand');
      expect(expandButtons.length).toBe(3);
    });

    it('SHOULD call onExpandPublisher WHEN expand button is clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const expandButtons = screen.getAllByLabelText('Expand');
      
      fireEvent.click(expandButtons[0]);
      
      expect(mockOnExpandPublisher).toHaveBeenCalledWith('1001');
    });

    it('SHOULD show chevron right icon WHEN publisher is collapsed WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<PublisherOverviewTable {...defaultProps} />);
      const chevronRight = container.querySelector('svg path[d*="M9 5l7 7-7 7"]');
      expect(chevronRight).toBeInTheDocument();
    });

    it('SHOULD show chevron down icon WHEN publisher is expanded WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <PublisherOverviewTable
          {...defaultProps}
          expandedPublisherIds={['1001']}
        />
      );
      const chevronDown = container.querySelector('svg path[d*="M19 9l-7 7-7-7"]');
      expect(chevronDown).toBeInTheDocument();
    });

    it('SHOULD change label to Collapse WHEN publisher is expanded WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          expandedPublisherIds={['1001']}
        />
      );
      expect(screen.getByLabelText('Collapse')).toBeInTheDocument();
    });

    it('SHOULD render MonthlyRecordsTable WHEN publisher is expanded WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          expandedPublisherIds={['1001']}
        />
      );


      const tables = screen.getAllByRole('table');
      expect(tables.length).toBeGreaterThan(1);
    });

    it('SHOULD not render MonthlyRecordsTable WHEN publisher is collapsed WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.queryByText('2024-01')).not.toBeInTheDocument();
    });
  });

  describe('Status badges', () => {
    it('SHOULD render status badge for each publisher WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);

      expect(screen.getByText('Status')).toBeInTheDocument();

      const rows = screen.getAllByRole('row');
      expect(rows.length).toBeGreaterThan(3);
    });
  });

  describe('Recent changes display', () => {
    it('SHOULD show "No recent changes" WHEN recentChanges is 0', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('No recent changes')).toBeInTheDocument();
    });

    it('SHOULD show "1 rank change" WHEN recentChanges is 1', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('1 rank change')).toBeInTheDocument();
    });

    it('SHOULD show "X rank changes" WHEN recentChanges > 1', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('2 rank changes')).toBeInTheDocument();
    });
  });

  describe('Pagination', () => {
    it('SHOULD call onPageChange WHEN page is changed WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const nextButton = screen.getByTitle('Next page');
      
      fireEvent.click(nextButton);
      
      await waitFor(() => {
        expect(mockOnPageChange).toHaveBeenCalledWith(2, 10);
      });
    });

    it('SHOULD display current page info WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText(/Page 1 of 5/)).toBeInTheDocument();
    });
  });

  describe('Monthly records loading', () => {
    it('SHOULD pass loading state to MonthlyRecordsTable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          expandedPublisherIds={['1001']}
          monthlyRecordsLoading={{ '1001': true }}
        />
      );

      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('SHOULD pass empty array WHEN no monthly records WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <PublisherOverviewTable
          {...defaultProps

      // then
      // Add assertions here
    }
          expandedPublisherIds={['1002']}
          monthlyRecords={{}}
        />
      );

      expect(screen.getByText(/No monthly records/)).toBeInTheDocument();
    });
  });

  describe('Responsive design', () => {
    it('SHOULD apply hover effect to rows WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<PublisherOverviewTable {...defaultProps} />);
      const row = container.querySelector('tr.hover\\:bg-gray-50');
      expect(row).toBeInTheDocument();
    });

    it('SHOULD have proper column widths WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<PublisherOverviewTable {...defaultProps} />);
      const selectAllHeader = container.querySelector('th.w-12');
      expect(selectAllHeader).toBeInTheDocument();
    });
  });

  describe('Date range', () => {
    it('SHOULD pass dateRange to MonthlyRecordsTable WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const customDateRange = { startDate: '2024-06-01', endDate: '2024-12-31'

      // then
      // Add assertions here
     };
      render(
        <PublisherOverviewTable
          {...defaultProps}
          dateRange={customDateRange}
          expandedPublisherIds={['1001']}
        />
      );


      const tables = screen.getAllByRole('table');
      expect(tables.length).toBeGreaterThan(1);
    });
  });

  describe('Table structure', () => {
    it('SHOULD have correct column headers WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Publisher ID')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('Sites Count')).toBeInTheDocument();
      expect(screen.getByText('Recent Changes')).toBeInTheDocument();
    });

    it('SHOULD have proper table styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<PublisherOverviewTable {...defaultProps} />);
      const table = container.querySelector('table.min-w-full');
      expect(table).toBeInTheDocument();
    });

    it('SHOULD have dividers between rows WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<PublisherOverviewTable {...defaultProps} />);
      const dividers = container.querySelectorAll('.divide-y');
      expect(dividers.length).toBeGreaterThan(0);
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have aria-label for expand buttons WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const expandButtons = screen.getAllByLabelText(/Expand|Collapse/);
      expect(expandButtons.length).toBeGreaterThan(0);
    });

    it('SHOULD have proper table role WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();
    });

    it('SHOULD have checkboxes with proper role WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<PublisherOverviewTable {...defaultProps

      // then
      // Add assertions here
    } />);
      const checkboxes = screen.getAllByRole('checkbox');
      expect(checkboxes.length).toBe(4);
    });
  });
});
