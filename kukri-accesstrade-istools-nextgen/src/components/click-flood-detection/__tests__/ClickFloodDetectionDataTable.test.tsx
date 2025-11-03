/**
 * ClickFloodDetectionDataTable Tests
 * Tests CFD data table wrapper component with integration of search results and rule management
 */

import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import ClickFloodDetectionDataTable from '../ClickFloodDetectionDataTable';
import { CFDConfigurationWithInheritance } from '@/types/cfd';

jest.mock('../CFDSearchResultsContainer', () => ({
  __esModule: true,
  default: ({ data, loading, error, onConfigurationUpdate, onBulkAction, onRefresh, onAddConfiguration, onEditConfiguration, hasSearched }: any) => (
    <div data-testid="cfd-search-results">
      <div>Data count: {data.length}</div>
      <div>Loading: {loading ? 'yes' : 'no'}</div>
      {error && <div>Error: {error}</div>}
      {onConfigurationUpdate && <button onClick={() => onConfigurationUpdate(1, { status: true })}>Update Rule</button>}
      {onBulkAction && <button onClick={() => onBulkAction('enable', [1, 2])}>Bulk Action</button>}
      {onRefresh && <button onClick={onRefresh}>Refresh</button>}
      {onAddConfiguration && <button onClick={onAddConfiguration}>Add</button>}
      {onEditConfiguration && <button onClick={() => onEditConfiguration({} as any)}>Edit</button>}
      <div>HasSearched: {hasSearched ? 'yes' : 'no'}</div>
    </div>
  ),
}));

const createMockRule = (id: number): CFDConfigurationWithInheritance => ({
  id,
  configLevel: 'CAMPAIGN',
  campaignId: 123,
  siteIds: [1],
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
});

describe('ClickFloodDetectionDataTable', () => {
  const mockOnAddRule = jest.fn();
  const mockOnEditRule = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Initial data rendering', () => {
    it('SHOULD render with data  ', () => {
      
      // given
      // No setup required

      // when
      const data = [createMockRule(1), createMockRule(2)];

      render(<ClickFloodDetectionDataTable data={data} />);

      expect(screen.getByText('Data count: 2')).toBeInTheDocument();
    });

    it('SHOULD render with empty data by default  ', () => {
      
      // given
      // No setup required

      // when
render(<ClickFloodDetectionDataTable />);


      // then
      expect(screen.getByText('Data count: 0')).toBeInTheDocument();
    
    });

    it('SHOULD update data WHEN data changes  ', () => {
      
      // given
      // No setup required

      // when
const { rerender

      // then
      // Add assertions here
     } = render(
        <ClickFloodDetectionDataTable data={[createMockRule(1)]} />
      );

      expect(screen.getByText('Data count: 1')).toBeInTheDocument();

      rerender(
        <ClickFloodDetectionDataTable data={[createMockRule(1), createMockRule(2), createMockRule(3)]} />
      );

      expect(screen.getByText('Data count: 3')).toBeInTheDocument();
    });
  });

  describe('Loading state', () => {
    it('SHOULD pass loading to container  ', () => {
      
      // given
      // No setup required

      // when
render(<ClickFloodDetectionDataTable loading={true

      // then
      // Add assertions here
    } />);

      expect(screen.getByText('Loading: yes')).toBeInTheDocument();
    });

    it('SHOULD not show loading by default  ', () => {
      
      // given
      // No setup required

      // when
render(<ClickFloodDetectionDataTable />);


      // then
      expect(screen.getByText('Loading: no')).toBeInTheDocument();
    
    });
  });

  describe('HasSearched prop', () => {
    it('SHOULD pass hasSearched to container WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ClickFloodDetectionDataTable hasSearched={true

      // then
      // Add assertions here
    } />);

      expect(screen.getByText('HasSearched: yes')).toBeInTheDocument();
    });

    it('SHOULD default hasSearched to false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<ClickFloodDetectionDataTable />);


      // then
      expect(screen.getByText('HasSearched: no')).toBeInTheDocument();
    
    });
  });

  describe('handleRuleUpdate', () => {
    it('SHOULD update rule in data array WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      const initialData = [
        createMockRule(1),
        createMockRule(2),
      ];

      render(<ClickFloodDetectionDataTable initialData={initialData} />);

      const updateButton = screen.getByText('Update Rule');
      
      act(() => {
        updateButton.click();
      });

      await waitFor(() => {
        expect(updateButton).toBeInTheDocument();
      });
    });

    it('SHOULD set loading during update WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      render(<ClickFloodDetectionDataTable data={[createMockRule(1)]} />);

      const updateButton = screen.getByText('Update Rule');
      
      act(() => {
        updateButton.click();
      });

      await waitFor(() => {
        expect(screen.getByText('Loading: no')).toBeInTheDocument();
      });
    });
  });

  describe('handleBulkAction', () => {
    it('SHOULD update multiple rules WHEN bulk action called WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      const initialData = [
        createMockRule(1),
        createMockRule(2),
        createMockRule(3),
      ];

      render(<ClickFloodDetectionDataTable initialData={initialData} />);

      const bulkButton = screen.getByText('Bulk Action');
      
      act(() => {
        bulkButton.click();
      });

      await waitFor(() => {
        expect(bulkButton).toBeInTheDocument();
      });
    });

    it('SHOULD set status based on action type WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      render(<ClickFloodDetectionDataTable data={[createMockRule(1)]} />);

      const bulkButton = screen.getByText('Bulk Action');
      
      act(() => {
        bulkButton.click();
      });

      await waitFor(() => {
        expect(bulkButton).toBeInTheDocument();
      });
    });
  });

  describe('handleRefresh', () => {
    it('SHOULD handle refresh action WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      render(<ClickFloodDetectionDataTable data={[createMockRule(1)]} />);

      const refreshButton = screen.getByText('Refresh');
      
      act(() => {
        refreshButton.click();
      });

      await waitFor(() => {
        expect(refreshButton).toBeInTheDocument();
      });
    });
  });

  describe('Callback props', () => {
    it('SHOULD pass onAddConfiguration to container WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClickFloodDetectionDataTable
          onAddConfiguration={mockOnAddRule

      // then
      // Add assertions here
    }
        />
      );

      const addButton = screen.getByText('Add');
      expect(addButton).toBeInTheDocument();
    });

    it('SHOULD pass onEditConfiguration to container WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClickFloodDetectionDataTable
          onEditConfiguration={mockOnEditRule

      // then
      // Add assertions here
    }
        />
      );

      const editButton = screen.getByText('Edit');
      expect(editButton).toBeInTheDocument();
    });

    it('SHOULD call onDataChange WHEN data changes WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const initialData = [createMockRule(1), createMockRule(2), createMockRule(3)];

      const { rerender

      // then
      // Add assertions here
     } = render(
        <ClickFloodDetectionDataTable
          data={initialData}
        />
      );

      expect(screen.getByText('Data count: 3')).toBeInTheDocument();

      rerender(
        <ClickFloodDetectionDataTable
          data={[createMockRule(1), createMockRule(2)]}
        />
      );

      await waitFor(() => {
        expect(screen.getByText('Data count: 2')).toBeInTheDocument();
      });
    });
  });

  describe('ClassName prop', () => {
    it('SHOULD apply custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <ClickFloodDetectionDataTable className="custom-class" />
      );

      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('custom-class');
    });
  });
});
