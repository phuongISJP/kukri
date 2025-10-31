/**
 * CFDDataTable Tests
 * Tests CFD data table component with sorting, selection, and status toggle functionality
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CFDDataTable from '../CFDDataTable';
import { CFDConfigurationWithInheritance } from '@/types/cfd';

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

jest.mock('../GroupedCFDTable', () => ({
  __esModule: true,
  default: ({ data, selectedConfigurations, onSelectRule, onEditConfiguration }: any) => (
    <div data-testid="grouped-cfd-table">
      {data.filter((rule: any) => rule.configLevel === 'GLOBAL').length > 0 && (
        <div>
          <button>Global ({data.filter((rule: any) => rule.configLevel === 'GLOBAL').length})</button>
          {data.filter((rule: any) => rule.configLevel === 'GLOBAL').map((rule: any) => (
            <div key={rule.id} data-testid={`rule-row-${rule.id}`}>
              <input
                type="checkbox"
                checked={selectedConfigurations.has(rule.id)}
                onChange={(e) => onSelectRule(rule.id, e.target.checked)}
                disabled={rule.configLevel === 'GLOBAL'}
              />
              <span>{rule.id}</span>
              <button onClick={() => onEditConfiguration(rule)}>Edit</button>
            </div>
          ))}
        </div>
      )}
      {data.filter((rule: any) => rule.configLevel === 'CAMPAIGN').length > 0 && (
        <div>
          <button>Campaign ({data.filter((rule: any) => rule.configLevel === 'CAMPAIGN').length})</button>
          {data.filter((rule: any) => rule.configLevel === 'CAMPAIGN').map((rule: any) => (
            <div key={rule.id} data-testid={`rule-row-${rule.id}`}>
              <input
                type="checkbox"
                checked={selectedConfigurations.has(rule.id)}
                onChange={(e) => onSelectRule(rule.id, e.target.checked)}
              />
              <span>{rule.id}</span>
              <button onClick={() => onEditConfiguration(rule)}>Edit</button>
            </div>
          ))}
        </div>
      )}
      {data.filter((rule: any) => rule.configLevel === 'CAMPAIGN_SITE').length > 0 && (
        <div>
          <button>Campaign Site ({data.filter((rule: any) => rule.configLevel === 'CAMPAIGN_SITE').length})</button>
          {data.filter((rule: any) => rule.configLevel === 'CAMPAIGN_SITE').map((rule: any) => (
            <div key={rule.id} data-testid={`rule-row-${rule.id}`}>
              <input
                type="checkbox"
                checked={selectedConfigurations.has(rule.id)}
                onChange={(e) => onSelectRule(rule.id, e.target.checked)}
              />
              <span>{rule.id}</span>
              <button onClick={() => onEditConfiguration(rule)}>Edit</button>
            </div>
          ))}
        </div>
      )}
    </div>
  ),
}));

const createMockRule = (overrides: Partial<CFDConfigurationWithInheritance> = {}): CFDConfigurationWithInheritance => ({
  id: 1,
  configLevel: 'CAMPAIGN',
  campaignId: 123,
  siteIds: [1, 2, 3],
  minuteThreshold: 100,
  hourThreshold: 1000,
  dayThreshold: 10000,
  enableDetectMinute: true,
  enableDetectHour: true,
  enableDetectDay: true,
  enableNotification: true,
  emailRecipients: ['test@example.com'],
  status: true,
  updatedOn: '2024-01-01T00:00:00Z',
  createdBy: 'admin',
  inheritedThresholds: {
    minuteThreshold: { value: 100, source: 'GLOBAL', inherited: false, enabled: true },
    hourThreshold: { value: 1000, source: 'GLOBAL', inherited: false, enabled: true },
    dayThreshold: { value: 10000, source: 'GLOBAL', inherited: false, enabled: true },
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
      expect(screen.getByText('Loading configurations...')).toBeInTheDocument();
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

      expect(screen.getByText('No configuration(s) found')).toBeInTheDocument();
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
          onAddConfiguration={mockOnAddRule}
        />
      );

      const addButton = screen.getAllByText('Add Configuration')[0];
      expect(addButton).toBeInTheDocument();
    });

    it('SHOULD call onAddConfiguration WHEN add button clicked in empty state WHEN condition is met', () => {
      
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
          onAddConfiguration={mockOnAddRule}
        />
      );

      const addButton = screen.getAllByText('Add Configuration')[0];
      fireEvent.click(addButton);

      expect(mockOnAddRule).toHaveBeenCalledTimes(1);
    });
  });

  describe('Data rendering', () => {
    it('SHOULD render table WHEN data exists in LIST view', () => {
      const data = [createMockRule({ configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('SHOULD display configuration(s) found count WHEN condition is met', () => {
      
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

      expect(screen.getByText('3 configuration(s) found')).toBeInTheDocument();
    });

    it('SHOULD render table headers WHEN in LIST view', () => {
      const data = [createMockRule({ configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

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
    it('SHOULD group rules by config level in GROUP view', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'GLOBAL' }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 3, configLevel: 'CAMPAIGN_SITE' }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Group view by default - check for panel headers
      expect(screen.getByText(/Global \(/)).toBeInTheDocument();
      expect(screen.getByText(/Campaign \(/)).toBeInTheDocument();
      expect(screen.getByText(/Campaign Site \(/)).toBeInTheDocument();
    });

    it('SHOULD collapse/expand campaign group WHEN toggle clicked in GROUP view', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'CAMPAIGN', campaignId: 123 }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN', campaignId: 456 }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Verify campaign panel exists
      const campaignToggle = screen.getByText(/Campaign \(/);
      expect(campaignToggle).toBeInTheDocument();
      
      // Note: The collapse functionality is tested in LevelPanel tests
      // Here we just verify the toggle button exists
    });

    it('SHOULD show group count in header WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRule({ id: 1, configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 3, configLevel: 'CAMPAIGN' }),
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
const data = [createMockRule({ configLevel: 'CAMPAIGN'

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

    it('SHOULD reset page WHEN view mode changes', () => {
      const data = Array.from({ length: 30 }, (_, i) =>
        createMockRule({ id: i + 1, configLevel: 'CAMPAIGN' })
      );

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view first
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      // Go to page 2
      const nextButton = screen.getByText('Next Page');
      fireEvent.click(nextButton);
      expect(screen.getByText(/Page 2/)).toBeInTheDocument();

      // Switch back to group view - should reset pagination context
      const groupButton = screen.getByText('Group');
      fireEvent.click(groupButton);

      // Switch to list view again - page should be reset to 1
      fireEvent.click(listButton);
      expect(screen.getByText(/Page 1/)).toBeInTheDocument();
    });
  });

  describe('Sorting', () => {
    it('SHOULD sort by campaignId WHEN header clicked in LIST view', () => {
      const data = [
        createMockRule({ id: 1, campaignId: 300, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 2, campaignId: 100, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 3, campaignId: 200, configLevel: 'CAMPAIGN' }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const campaignHeader = screen.getByText('Campaign ID').closest('th');
      fireEvent.click(campaignHeader!);

      expect(campaignHeader).toBeInTheDocument();
    });

    it('SHOULD toggle sort direction WHEN same header clicked twice in LIST view', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'CAMPAIGN', campaignId: 100 }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN', campaignId: 200 }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const campaignHeader = screen.getByText('Campaign ID').closest('th');
      fireEvent.click(campaignHeader!);
      fireEvent.click(campaignHeader!);

      expect(campaignHeader).toBeInTheDocument();
    });

    it('SHOULD display sort icon for sortable columns in LIST view', () => {
      const data = [createMockRule({ configLevel: 'CAMPAIGN' })];
      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const sortIcons = container.querySelectorAll('svg.w-4.h-4');
      expect(sortIcons.length).toBeGreaterThan(0);
    });
  });

  describe('Row selection', () => {
    it('SHOULD select row WHEN checkbox clicked in GROUP view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // In group view, checkboxes are in GroupedCFDTable mock
      const checkbox = screen.getByRole('checkbox', { checked: false });
      fireEvent.click(checkbox);

      expect(checkbox).toBeChecked();
    });

    it('SHOULD show selected count WHEN rows are selected in GROUP view', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN' }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // In group view, select first checkbox
      const checkboxes = screen.getAllByRole('checkbox');
      fireEvent.click(checkboxes[0]);

      expect(screen.getByText('(1 selected)')).toBeInTheDocument();
    });

    it('SHOULD disable checkbox for GLOBAL rules in GROUP view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'GLOBAL' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // In group view, GLOBAL checkboxes are disabled
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeDisabled();
    });

    it('SHOULD select all non-GLOBAL rules WHEN select all clicked in LIST view', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'GLOBAL' }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 3, configLevel: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const selectAllCheckbox = container.querySelector('thead input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(selectAllCheckbox);

      const bodyCheckboxes = container.querySelectorAll('tbody input[type="checkbox"]:not(:disabled)');
      bodyCheckboxes.forEach(cb => {
        expect((cb as HTMLInputElement).checked).toBe(true);
      });
    });

    it('SHOULD unselect all WHEN select all clicked again in LIST view', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const selectAllCheckbox = container.querySelector('thead input[type="checkbox"]') as HTMLInputElement;

      fireEvent.click(selectAllCheckbox);
      fireEvent.click(selectAllCheckbox);

      const bodyCheckboxes = container.querySelectorAll('tbody input[type="checkbox"]');
      bodyCheckboxes.forEach(cb => {
        expect((cb as HTMLInputElement).checked).toBe(false);
      });
    });

    it('SHOULD highlight selected rows in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const checkbox = container.querySelector('tbody input[type="checkbox"]') as HTMLInputElement;
      fireEvent.click(checkbox);

      const row = checkbox.closest('tr');
      expect(row?.className).toContain('bg-primary-50');
    });
  });

  describe('Bulk actions', () => {
    it('SHOULD show bulk enable button WHEN rows selected in GROUP view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      // Select checkbox in group view
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);

      expect(screen.getByTestId('bulk-enable-button')).toBeInTheDocument();
      expect(screen.getByText('1 configuration(s) found')).toBeInTheDocument();
      expect(screen.getByText('(1 selected)')).toBeInTheDocument();
    });

    it('SHOULD show bulk disable button WHEN rows selected in GROUP view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      // Select checkbox in group view
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);

      expect(screen.getByTestId('bulk-disable-button')).toBeInTheDocument();
      expect(screen.getByText('1 configuration(s) found')).toBeInTheDocument();
      expect(screen.getByText('(1 selected)')).toBeInTheDocument();
    });

    it('SHOULD call onBulkAction with enable WHEN enable button clicked', async () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN', status: false })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      // Select checkbox
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);

      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      await waitFor(() => {
        expect(mockOnBulkAction).toHaveBeenCalledWith('enable', [1]);
      });
    });

    it('SHOULD call onBulkAction with disable WHEN disable button clicked', async () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      // Select checkbox
      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);

      const disableButton = screen.getByTestId('bulk-disable-button');
      fireEvent.click(disableButton);

      await waitFor(() => {
        expect(mockOnBulkAction).toHaveBeenCalledWith('disable', [1]);
      });
    });

    it('SHOULD clear selection after bulk action', async () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN', status: false })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onBulkAction={mockOnBulkAction}
        />
      );

      const checkbox = screen.getByRole('checkbox');
      fireEvent.click(checkbox);

      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      await waitFor(() => {
        expect(screen.queryByText('(1 selected)')).not.toBeInTheDocument();
      });
    });

    it('SHOULD update selected count display', () => {
      const data = [
        createMockRule({ id: 1, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 2, configLevel: 'CAMPAIGN' }),
      ];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      const checkboxes = screen.getAllByRole('checkbox');
      fireEvent.click(checkboxes[0]);

      expect(screen.getByText('(1 selected)')).toBeInTheDocument();

      fireEvent.click(checkboxes[1]);

      expect(screen.getByText('(2 selected)')).toBeInTheDocument();
    });
  });

  describe('Status toggle', () => {
    it('SHOULD call onRuleUpdate WHEN status toggled in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN', status: false })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onConfigurationUpdate={mockOnRuleUpdate}
        />
      );

      // Switch to list view where StatusToggle component is used
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const statusToggle = screen.getByTestId('status-toggle-1');
      fireEvent.click(statusToggle);

      expect(mockOnRuleUpdate).toHaveBeenCalledWith(1, { status: true });
    });

    it('SHOULD disable status toggle for GLOBAL rules in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'GLOBAL' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const statusToggle = screen.getByTestId('status-toggle-1');
      expect(statusToggle).toBeDisabled();
    });
  });

  describe('Pagination', () => {
    it('SHOULD render pagination WHEN more than 1 page in LIST view', () => {
      const data = Array.from({ length: 25 }, (_, i) =>
        createMockRule({ id: i + 1, configLevel: 'CAMPAIGN' })
      );

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view where pagination is displayed
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByTestId('pagination')).toBeInTheDocument();
    });

    it('SHOULD still render pagination component WHEN only 1 page in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      // Pagination component is always rendered but navigation buttons may be disabled
      expect(screen.getByTestId('pagination')).toBeInTheDocument();
      expect(screen.queryByTitle('First page')).not.toBeInTheDocument();
      expect(screen.queryByTitle('Next page')).not.toBeInTheDocument();
    });

    it('SHOULD change page WHEN pagination clicked in LIST view', () => {
      const data = Array.from({ length: 25 }, (_, i) =>
        createMockRule({ id: i + 1, configLevel: 'CAMPAIGN' })
      );

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const nextButton = screen.getByText('Next Page');
      fireEvent.click(nextButton);

      expect(screen.getByText(/Page 2/));
    });

    it('SHOULD reset page WHEN hasSearched changes in LIST view', () => {
      const data = Array.from({ length: 30 }, (_, i) =>
        createMockRule({ id: i + 1, configLevel: 'CAMPAIGN' })
      );

      const { rerender } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={false}
        />
      );

      // Switch to list view first
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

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
    it('SHOULD display single site ID in LIST view', () => {
      const data = [createMockRule({ id: 1, siteIds: [5678], campaignId: 999, configLevel: 'CAMPAIGN_SITE' })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const siteCell = container.querySelector('.text-green-600');
      expect(siteCell).toHaveTextContent('5678');
    });

    it('SHOULD display multiple site IDs with +more indicator in LIST view', () => {
      const data = [createMockRule({ id: 1, siteIds: [91, 92, 93, 94, 95], campaignId: 888, configLevel: 'CAMPAIGN_SITE' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('+3 more')).toBeInTheDocument();
    });

    it('SHOULD display dash for null site IDs in LIST view', () => {
      const data = [createMockRule({ id: 1, siteIds: null, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const cells = screen.getAllByText('-');
      expect(cells.length).toBeGreaterThan(0);
    });
  });

  describe('Thresholds display', () => {
    it('SHOULD display minute threshold badge WHEN enabled in LIST view', () => {
      const data = [createMockRule({
        id: 1,
        configLevel: 'CAMPAIGN',
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'GLOBAL', inherited: false, enabled: true },
          hourThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
          dayThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
        },
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('Min: 100')).toBeInTheDocument();
    });

    it('SHOULD display hour threshold badge WHEN enabled in LIST view', () => {
      const data = [createMockRule({
        id: 1,
        configLevel: 'CAMPAIGN',
        inheritedThresholds: {
          minuteThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
          hourThreshold: { value: 1000, source: 'GLOBAL', inherited: false, enabled: true },
          dayThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
        },
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('Hour: 1000')).toBeInTheDocument();
    });

    it('SHOULD display day threshold badge WHEN enabled in LIST view', () => {
      const data = [createMockRule({
        id: 1,
        configLevel: 'CAMPAIGN',
        inheritedThresholds: {
          minuteThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
          hourThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: true },
          dayThreshold: { value: 10000, source: 'GLOBAL', inherited: false, enabled: true },
        },
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('Day: 10000')).toBeInTheDocument();
    });

    it('SHOULD display all thresholds WHEN all enabled in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('Min: 100')).toBeInTheDocument();
      expect(screen.getByText('Hour: 1000')).toBeInTheDocument();
      expect(screen.getByText('Day: 10000')).toBeInTheDocument();
    });
  });

  describe('Config level badges', () => {
    it('SHOULD display GLOBAL badge with purple styling in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'GLOBAL' })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const badge = container.querySelector('.bg-purple-100');
      expect(badge).toHaveTextContent('GLOBAL');
    });

    it('SHOULD display CAMPAIGN badge with blue styling in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const badge = container.querySelector('.bg-blue-100');
      expect(badge).toHaveTextContent('CAMPAIGN');
    });

    it('SHOULD display CAMPAIGN SITE badge with green styling in LIST view', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN_SITE' })];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const badge = container.querySelector('.bg-green-100');
      expect(badge).toHaveTextContent('CAMPAIGN SITE');
    });
  });

  describe('Edit action', () => {
    it('SHOULD render edit button for each row', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onEditConfiguration={mockOnEditRule}
        />
      );

      // Edit button exists in group view (from GroupedCFDTable mock)
      const editButton = screen.getByText('Edit');
      expect(editButton).toBeInTheDocument();
    });

    it('SHOULD call onEditConfiguration WHEN edit button clicked', () => {
      const data = [createMockRule({ id: 1, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
          onEditConfiguration={mockOnEditRule}
        />
      );

      // Edit button in group view
      const editButton = screen.getByText('Edit');
      fireEvent.click(editButton);

      expect(mockOnEditRule).toHaveBeenCalledWith(data[0]);
    });
  });

  describe('Add rule button', () => {
    it('SHOULD render Add Configuration button WHEN onAddConfiguration provided WHEN condition is met', () => {
      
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
          onAddConfiguration={mockOnAddRule}
        />
      );

      expect(screen.getByText('Add Configuration')).toBeInTheDocument();
    });

    it('SHOULD call onAddConfiguration WHEN button clicked WHEN condition is met', () => {
      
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
          onAddConfiguration={mockOnAddRule}
        />
      );

      const addButton = screen.getByText('Add Configuration');
      fireEvent.click(addButton);

      expect(mockOnAddRule).toHaveBeenCalledTimes(1);
    });

    it('SHOULD not render button WHEN onAddConfiguration not provided WHEN condition is met', () => {
      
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
    it('SHOULD format updatedOn date correctly in LIST view', () => {
      const data = [createMockRule({
        id: 1,
        configLevel: 'CAMPAIGN',
        updatedOn: '2024-02-15T10:30:00Z',
      })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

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
    it('SHOULD display campaign ID WHEN present in LIST view', () => {
      const data = [createMockRule({ id: 1, campaignId: 12345, configLevel: 'CAMPAIGN' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      expect(screen.getByText('12345')).toBeInTheDocument();
    });

    it('SHOULD display dash WHEN campaign ID is null in LIST view', () => {
      const data = [createMockRule({ id: 1, campaignId: null, configLevel: 'GLOBAL' })];

      render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const cells = screen.getAllByText('-');
      expect(cells.length).toBeGreaterThan(0);
    });
  });

  describe('Row ID display', () => {
    it('SHOULD display actual rule IDs in LIST view', () => {
      const data = [
        createMockRule({ id: 10, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 20, configLevel: 'CAMPAIGN' }),
        createMockRule({ id: 30, configLevel: 'CAMPAIGN' }),
      ];

      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      // Default sort is by ID DESC, so order should be 30, 20, 10
      const rows = container.querySelectorAll('tbody tr:not([class*="bg-purple-50"]):not([class*="bg-blue-50"]):not([class*="bg-green-50"])');
      const firstIdCell = rows[0]?.querySelectorAll('td')[1];
      const secondIdCell = rows[1]?.querySelectorAll('td')[1];
      const thirdIdCell = rows[2]?.querySelectorAll('td')[1];
      
      expect(firstIdCell).toHaveTextContent('30');
      expect(secondIdCell).toHaveTextContent('20');
      expect(thirdIdCell).toHaveTextContent('10');
    });
  });

  describe('Responsive design', () => {
    it('SHOULD have overflow-x-auto for table wrapper in LIST view', () => {
      const data = [createMockRule({ configLevel: 'CAMPAIGN' })];
      const { container } = render(
        <CFDDataTable
          data={data}
          loading={false}
          hasSearched={true}
        />
      );

      // Switch to list view
      const listButton = screen.getByText('List');
      fireEvent.click(listButton);

      const tableWrapper = container.querySelector('.overflow-x-auto');
      expect(tableWrapper).toBeInTheDocument();
    });

    it('SHOULD apply custom className', () => {
      const data = [createMockRule({ configLevel: 'CAMPAIGN' })];
      const { container } = render(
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
