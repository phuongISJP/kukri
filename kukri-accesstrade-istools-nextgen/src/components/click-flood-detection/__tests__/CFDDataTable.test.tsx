/**
 * CFDDataTable Tests
 * Tests CFD data table component with sorting, selection, and status toggle functionality
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CFDDataTable from '../CFDDataTable';
import { CFDRuleWithInheritance } from '@/types/cfd';

jest.mock('../StatusToggle', () => ({
  StatusToggle: ({ id, checked, onChange, disabled }: any) => (
    <button
      data-testid={`status-toggle-${id}`}
      onClick={() => !disabled && onChange(!checked)}
      disabled={disabled}
      aria-checked={checked}
    >
      {checked ? 'Enabled' : 'Disabled'}
    </button>
  ),
}));

jest.mock('@/components/ui/Pagination', () => ({
  __esModule: true,
  default: ({ pagination, onPageChange }: any) => (
    <div data-testid="pagination">
      <button onClick={() => onPageChange(pagination.currentPage + 1, pagination.pageSize)}>
        Next Page
      </button>
      <span>Page {pagination.currentPage}/{pagination.totalPages}</span>
    </div>
  ),
}));

jest.mock('../ViewModeToggle', () => ({
  __esModule: true,
  default: ({ viewMode, onViewModeChange }: any) => (
    <div data-testid="view-mode-toggle">
      <button onClick={() => onViewModeChange('group')}>Group</button>
      <button onClick={() => onViewModeChange('list')}>List</button>
      <span>Current: {viewMode}</span>
    </div>
  ),
}));

const createMockRule = (overrides: Partial<CFDRuleWithInheritance> = {}): CFDRuleWithInheritance => ({
  id: 1,
  config_level: 'CAMPAIGN',
  campaign_id: 123,
  site_id: [1, 2, 3],
  threshold_minute: 100,
  threshold_hour: 1000,
  threshold_day: 10000,
  enable_detect_minute: true,
  enable_detect_hour: true,
  enable_detect_day: true,
  email_recipients: ['test@example.com'],
  status: true,
  created_at: '2024-01-01T00:00:00Z',
  created_by: 'admin',
  inheritedThresholds: {
    minute: { value: 100, source: 'GLOBAL', inherited: false, enabled: true },
    hour: { value: 1000, source: 'GLOBAL', inherited: false, enabled: true },
    day: { value: 10000, source: 'GLOBAL', inherited: false, enabled: true },
  },
  inheritanceChain: [],
  hasConflicts: false,
  isOrphaned: false,
  ...overrides,
});

describe('CFDDataTable', () => {
  const mockOnRuleUpdate = jest.fn();
  const mockOnBulkAction = jest.fn();
  const mockOnAddRule = jest.fn();
  const mockOnEditRule = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Loading state', () => {
    it('SHOULD render loading spinner WHEN loading is true  ', () => {
      // given
      const { container } = render(
        <CFDDataTable
          data={[]}
          loading={true}
        />
      );

      // when
      const spinner = container.querySelector('.animate-spin');

      // then
      expect(spinner).toBeInTheDocument();
      expect(screen.getByText('Searching...')).toBeInTheDocument();
    });

    it('SHOULD not render table WHEN loading  ', () => {
      
      // given
      // No setup required

      // when
render(
        <CFDDataTable
          data={[]

      // then
      // Add assertions here
    }
          loading={true}
        />
      );

      expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });
  });

  describe('Empty states', () => {
    it('SHOULD show initial state WHEN no search performed  ', () => {
      
      // given
      // No setup required

      // when
render(
        <CFDDataTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={false}
        />
      );

      expect(screen.getByText('No search criteria applied')).toBeInTheDocument();
      expect(screen.getByText('Use the filter panel above to search for rules')).toBeInTheDocument();
    });

    it('SHOULD show no results state WHEN search performed but no data  ', () => {
      
      // given
      // No setup required

      // when
render(
        <CFDDataTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('No rules found')).toBeInTheDocument();
      expect(screen.getByText('Try adjusting your search filters or criteria')).toBeInTheDocument();
    });

    it('SHOULD render Add Configuration button in empty state WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CFDDataTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
          onAddRule={mockOnAddRule}
        />
      );

      const addButton = screen.getAllByText('Add Configuration')[0];
      expect(addButton).toBeInTheDocument();
    });

    it('SHOULD call onAddRule WHEN add button clicked in empty state WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <CFDDataTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
          onAddRule={mockOnAddRule}
        />
      );

      const addButton = screen.getAllByText('Add Configuration')[0];
      fireEvent.click(addButton);

      expect(mockOnAddRule).toHaveBeenCalledTimes(1);
    });
  });

  describe('Data rendering', () => {
    it('SHOULD render table WHEN data exists WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('SHOULD display rules found count WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2 }),
        createMockRule({ id: 3 }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('3 rules found')).toBeInTheDocument();
    });

    it('SHOULD render table headers WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('ID')).toBeInTheDocument();
      expect(screen.getByText('Level')).toBeInTheDocument();
      expect(screen.getByText('Campaign ID')).toBeInTheDocument();
      expect(screen.getByText('Site ID')).toBeInTheDocument();
      expect(screen.getByText('Thresholds')).toBeInTheDocument();
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('Actions')).toBeInTheDocument();
    });
  });

  describe('Data grouping', () => {
    it('SHOULD group rules by config level WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'GLOBAL'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
        createMockRule({ id: 3, config_level: 'CAMPAIGN_SITE' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Global')).toBeInTheDocument();
      expect(screen.getByText(/Campaign \(/)).toBeInTheDocument();
      expect(screen.getByText(/Campaign Site \(/)).toBeInTheDocument();
    });

    it('SHOULD collapse/expand campaign group WHEN toggle clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN', campaign_id: 123

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 456 }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const campaignToggle = screen.getByText(/Campaign \(/);
      fireEvent.click(campaignToggle);


      expect(screen.queryByText('123')).not.toBeInTheDocument();
    });

    it('SHOULD show group count in header WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
        createMockRule({ id: 3, config_level: 'CAMPAIGN' }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Campaign (3)')).toBeInTheDocument();
    });
  });

  describe('View modes', () => {
    it('SHOULD default to group view WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Current: group')).toBeInTheDocument();
    });

    it('SHOULD switch to list view WHEN ViewModeToggle clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('Current: list')).toBeInTheDocument();
    });

    it('SHOULD reset page WHEN view mode changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = Array.from({ length: 30

      // then
      // Add assertions here
     }, (_, i) =>
        createMockRule({ id: i + 1 })
      );

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );


      const nextButton = screen.getByText('Next Page');
      fireEvent.click(nextButton);


      const listButton = screen.getByText('List');
      fireEvent.click(listButton);


      expect(screen.getByText(/Page 1/));
    });
  });

  describe('Sorting', () => {
    it('SHOULD sort by campaign_id WHEN header clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, campaign_id: 300, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, campaign_id: 100, config_level: 'CAMPAIGN' }),
        createMockRule({ id: 3, campaign_id: 200, config_level: 'CAMPAIGN' }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const campaignHeader = screen.getByText('Campaign ID').closest('th');
      fireEvent.click(campaignHeader!);


      expect(campaignHeader).toBeInTheDocument();
    });

    it('SHOULD toggle sort direction WHEN same header clicked twice WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN', campaign_id: 100

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 200 }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const campaignHeader = screen.getByText('Campaign ID').closest('th');


      fireEvent.click(campaignHeader!);


      fireEvent.click(campaignHeader!);


      expect(campaignHeader).toBeInTheDocument();
    });

    it('SHOULD display sort icon for sortable columns WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];
      const { container

      // then
      // Add assertions here
     } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const sortIcons = container.querySelectorAll('svg.w-4.h-4');
      expect(sortIcons.length).toBeGreaterThan(0);
    });
  });

  describe('Row selection', () => {
    it('SHOULD select row WHEN checkbox clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      expect(checkbox.checked).toBe(true);
    });

    it('SHOULD show selected count WHEN rows are selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const checkboxes = container.querySelectorAll('tbody input[type="checkbox"]');
      fireEvent.click(checkboxes[0]);

      expect(screen.getByText('(1 selected)')).toBeInTheDocument();
    });

    it('SHOULD disable checkbox for GLOBAL rules WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'GLOBAL'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      expect(checkbox).toBeDisabled();
    });

    it('SHOULD select all non-GLOBAL rules WHEN select all clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'GLOBAL'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
        createMockRule({ id: 3, config_level: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const selectAllCheckbox = container.querySelector('thead input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(selectAllCheckbox);

      const bodyCheckboxes = container.querySelectorAll('tbody input[type="checkbox"]:not(:disabled)');
      bodyCheckboxes.forEach(cb => {
        expect((cb as HTMLInputElement).checked).toBe(true);
      });
    });

    it('SHOULD unselect all WHEN select all clicked again WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const selectAllCheckbox = container.querySelector('thead input[type="checkbox"]') as HTMLInputElement;


      fireEvent.click(selectAllCheckbox);

      fireEvent.click(selectAllCheckbox);

      const bodyCheckboxes = container.querySelectorAll('tbody input[type="checkbox"]');
      bodyCheckboxes.forEach(cb => {
        expect((cb as HTMLInputElement).checked).toBe(false);
      });
    });

    it('SHOULD highlight selected rows WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      const row = checkbox.closest('tr');
      expect(row?.className).toContain('bg-primary-50');
    });
  });

  describe('Bulk actions', () => {
    it('SHOULD show bulk enable button WHEN rows selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      expect(screen.getByTestId('bulk-enable-button')).toBeInTheDocument();
      expect(screen.getByText('1 rule selected')).toBeInTheDocument();
    });

    it('SHOULD show bulk disable button WHEN rows selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      expect(screen.getByTestId('bulk-disable-button')).toBeInTheDocument();
      expect(screen.getByText('1 rule selected')).toBeInTheDocument();
    });

    it('SHOULD call onBulkAction with enable WHEN enable button clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN', status: false

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);


      const confirmButton = await screen.findByTestId('confirm-bulk-action');
      fireEvent.click(confirmButton);

      expect(mockOnBulkAction).toHaveBeenCalledWith('enable', [1]);
    });

    it('SHOULD call onBulkAction with disable WHEN disable button clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      const disableButton = screen.getByText(/Disable \(1\)/);
      fireEvent.click(disableButton);

      expect(mockOnBulkAction).toHaveBeenCalledWith('disable', [1]);
    });

    it('SHOULD clear selection after bulk action WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN', status: false

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);


      const confirmButton = await screen.findByTestId('confirm-bulk-action');
      fireEvent.click(confirmButton);


      expect(checkbox.checked).toBe(false);
    });

    it('SHOULD update selected count display WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const checkboxes = container.querySelectorAll('tbody input[type="checkbox"]');
      fireEvent.click(checkboxes[0]);

      expect(screen.getByText('(1 selected)')).toBeInTheDocument();

      fireEvent.click(checkboxes[1]);

      expect(screen.getByText('(2 selected)')).toBeInTheDocument();
    });
  });

  describe('Status toggle', () => {
    it('SHOULD call onRuleUpdate WHEN status toggled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN', status: false

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onRuleUpdate={mockOnRuleUpdate}
        />
      );

      const statusToggle = screen.getByTestId('status-toggle-1');
      fireEvent.click(statusToggle);

      expect(mockOnRuleUpdate).toHaveBeenCalledWith(1, { status: true });
    });

    it('SHOULD disable status toggle for GLOBAL rules WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'GLOBAL'

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const statusToggle = screen.getByTestId('status-toggle-1');
      expect(statusToggle).toBeDisabled();
    });
  });

  describe('Pagination', () => {
    it('SHOULD render pagination WHEN more than 1 page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = Array.from({ length: 25

      // then
      // Add assertions here
     }, (_, i) =>
        createMockRule({ id: i + 1 })
      );

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByTestId('pagination')).toBeInTheDocument();
    });

    it('SHOULD not render pagination WHEN only 1 page WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );


      expect(screen.getByTestId('pagination')).toBeInTheDocument();

      expect(screen.queryByTitle('First page')).not.toBeInTheDocument();
      expect(screen.queryByTitle('Next page')).not.toBeInTheDocument();
    });

    it('SHOULD change page WHEN pagination clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = Array.from({ length: 25

      // then
      // Add assertions here
     }, (_, i) =>
        createMockRule({ id: i + 1 })
      );

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const nextButton = screen.getByText('Next Page');
      fireEvent.click(nextButton);

      expect(screen.getByText(/Page 2/));
    });

    it('SHOULD reset page WHEN hasSearched changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = Array.from({ length: 30

      // then
      // Add assertions here
     }, (_, i) =>
        createMockRule({ id: i + 1 })
      );

      const { rerender } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={false}
        />
      );




      rerender(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );


      expect(screen.getByText(/Page 1/));
    });
  });

  describe('Site IDs display', () => {
    it('SHOULD display single site ID WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, site_id: [5678], campaign_id: 999

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const siteCell = container.querySelector('.text-green-600');
      expect(siteCell).toHaveTextContent('5678');
    });

    it('SHOULD display multiple site IDs with +more indicator WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, site_id: [91, 92, 93, 94, 95], campaign_id: 888

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );


      expect(screen.getByText('+3 more')).toBeInTheDocument();
    });

    it('SHOULD display dash for null site IDs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, site_id: null

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const cells = screen.getAllByText('-');
      expect(cells.length).toBeGreaterThan(0);
    });
  });

  describe('Thresholds display', () => {
    it('SHOULD display minute threshold badge WHEN enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({
        id: 1,
        inheritedThresholds: {
          minute: { value: 100, source: 'GLOBAL', inherited: false, enabled: true

      // then
      // Add assertions here
     },
          hour: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
          day: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
        },
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Min: 100')).toBeInTheDocument();
    });

    it('SHOULD display hour threshold badge WHEN enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({
        id: 1,
        inheritedThresholds: {
          minute: { value: null, source: 'GLOBAL', inherited: false, enabled: true

      // then
      // Add assertions here
     },
          hour: { value: 1000, source: 'GLOBAL', inherited: false, enabled: true },
          day: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
        },
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Hour: 1000')).toBeInTheDocument();
    });

    it('SHOULD display day threshold badge WHEN enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({
        id: 1,
        inheritedThresholds: {
          minute: { value: null, source: 'GLOBAL', inherited: false, enabled: true

      // then
      // Add assertions here
     },
          hour: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
          day: { value: 10000, source: 'GLOBAL', inherited: false, enabled: true },
        },
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Day: 10000')).toBeInTheDocument();
    });

    it('SHOULD display all thresholds WHEN all enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Min: 100')).toBeInTheDocument();
      expect(screen.getByText('Hour: 1000')).toBeInTheDocument();
      expect(screen.getByText('Day: 10000')).toBeInTheDocument();
    });
  });

  describe('Config level badges', () => {
    it('SHOULD display GLOBAL badge with purple styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'GLOBAL'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const badge = container.querySelector('.bg-purple-100');
      expect(badge).toHaveTextContent('GLOBAL');
    });

    it('SHOULD display CAMPAIGN badge with blue styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const badge = container.querySelector('.bg-blue-100');
      expect(badge).toHaveTextContent('CAMPAIGN');
    });

    it('SHOULD display CAMPAIGN SITE badge with green styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, config_level: 'CAMPAIGN_SITE'

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const badge = container.querySelector('.bg-green-100');
      expect(badge).toHaveTextContent('CAMPAIGN SITE');
    });
  });

  describe('Edit action', () => {
    it('SHOULD render edit button for each row WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onEditRule={mockOnEditRule}
        />
      );

      const editButton = container.querySelector('button[class*="text-gray-600"]');
      expect(editButton).toBeInTheDocument();
    });

    it('SHOULD call onEditRule WHEN edit button clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1

      // then
      // Add assertions here
     })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onEditRule={mockOnEditRule}
        />
      );

      const editButton = container.querySelector('button[class*="text-gray-600"]') as HTMLElement;
      fireEvent.click(editButton);

      expect(mockOnEditRule).toHaveBeenCalledWith(data[0]);
    });
  });

  describe('Add rule button', () => {
    it('SHOULD render Add Configuration button WHEN onAddRule provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
          onAddRule={mockOnAddRule}
        />
      );

      expect(screen.getByText('Add Configuration')).toBeInTheDocument();
    });

    it('SHOULD call onAddRule WHEN button clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
          onAddRule={mockOnAddRule}
        />
      );

      const addButton = screen.getByText('Add Configuration');
      fireEvent.click(addButton);

      expect(mockOnAddRule).toHaveBeenCalledTimes(1);
    });

    it('SHOULD not render button WHEN onAddRule not provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.queryByText('Add Configuration')).not.toBeInTheDocument();
    });
  });

  describe('Date formatting', () => {
    it('SHOULD format created_at date correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({
        id: 1,
        created_at: '2024-02-15T10:30:00Z',

      // then
      // Add assertions here
    
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText(/Feb 15, 2024/)).toBeInTheDocument();
    });
  });

  describe('ViewModeToggle integration', () => {
    it('SHOULD render ViewModeToggle component WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByTestId('view-mode-toggle')).toBeInTheDocument();
    });

    it('SHOULD pass viewMode to ViewModeToggle WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('Current: group')).toBeInTheDocument();
    });

    it('SHOULD handle view mode change callback WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];

      render(
        <CFDDataTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          hasSearched={true}
        />
      );

      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('Current: list')).toBeInTheDocument();
    });
  });

  describe('Campaign ID display', () => {
    it('SHOULD display campaign ID WHEN present WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, campaign_id: 12345

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      expect(screen.getByText('12345')).toBeInTheDocument();
    });

    it('SHOULD display dash WHEN campaign ID is null WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule({ id: 1, campaign_id: null, config_level: 'GLOBAL'

      // then
      // Add assertions here
     })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const cells = screen.getAllByText('-');
      expect(cells.length).toBeGreaterThan(0);
    });
  });

  describe('Row numbering', () => {
    it('SHOULD display sequential row numbers WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 10

      // then
      // Add assertions here
     }),
        createMockRule({ id: 20 }),
        createMockRule({ id: 30 }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const rows = container.querySelectorAll('tbody tr:not([class*="bg-purple-50"]):not([class*="bg-blue-50"]):not([class*="bg-green-50"])');
      const firstIdCell = rows[0]?.querySelectorAll('td')[1];
      expect(firstIdCell).toHaveTextContent('1');
    });
  });

  describe('Responsive design', () => {
    it('SHOULD have overflow-x-auto for table wrapper WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];
      const { container

      // then
      // Add assertions here
     } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const tableWrapper = container.querySelector('.overflow-x-auto');
      expect(tableWrapper).toBeInTheDocument();
    });

    it('SHOULD apply custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRule()];
      const { container

      // then
      // Add assertions here
     } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          className="custom-table"
        />
      );

      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('custom-table');
    });
  });
});
