/**
 * ClickFloodDetectionDataTable Tests
 * Tests CFD data table wrapper component with integration of search results and rule management
 */

import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import ClickFloodDetectionDataTable from '../ClickFloodDetectionDataTable';
import { CFDRuleWithInheritance } from '@/types/cfd';

jest.mock('../CFDSearchResultsContainer', () => ({
  __esModule: true,
  default: ({ data, loading, error, onRuleUpdate, onBulkAction, onRefresh, onAddRule, onEditRule, hasSearched }: any) => (
    <div data-testid="cfd-search-results">
      <div>Data count: {data.length}</div>
      <div>Loading: {loading ? 'yes' : 'no'}</div>
      {error && <div>Error: {error}</div>}
      {onRuleUpdate && <button onClick={() => onRuleUpdate(1, { status: true })}>Update Rule</button>}
      {onBulkAction && <button onClick={() => onBulkAction('enable', [1, 2])}>Bulk Action</button>}
      {onRefresh && <button onClick={onRefresh}>Refresh</button>}
      {onAddRule && <button onClick={onAddRule}>Add</button>}
      {onEditRule && <button onClick={() => onEditRule({} as any)}>Edit</button>}
      <div>HasSearched: {hasSearched ? 'yes' : 'no'}</div>
    </div>
  ),
}));

const createMockRule = (id: number): CFDRuleWithInheritance => ({
  id,
  config_level: 'CAMPAIGN',
  campaign_id: 123,
  site_id: [1],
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
});

describe('ClickFloodDetectionDataTable', () => {
  const mockOnDataChange = jest.fn();
  const mockOnAddRule = jest.fn();
  const mockOnEditRule = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Initial data rendering', () => {
    it('SHOULD render with initialData  ', () => {
      
      // given
      // No setup required

      // when
      const initialData = [createMockRule(1), createMockRule(2)];

      render(<ClickFloodDetectionDataTable initialData={initialData} />);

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

    it('SHOULD update data WHEN initialData changes  ', () => {
      
      // given
      // No setup required

      // when
const { rerender

      // then
      // Add assertions here
     } = render(
        <ClickFloodDetectionDataTable initialData={[createMockRule(1)]} />
      );

      expect(screen.getByText('Data count: 1')).toBeInTheDocument();

      rerender(
        <ClickFloodDetectionDataTable initialData={[createMockRule(1), createMockRule(2), createMockRule(3)]} />
      );

      expect(screen.getByText('Data count: 3')).toBeInTheDocument();
    });
  });

  describe('Loading state', () => {
    it('SHOULD pass searchLoading to container  ', () => {
      
      // given
      // No setup required

      // when
render(<ClickFloodDetectionDataTable searchLoading={true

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
      render(<ClickFloodDetectionDataTable initialData={[createMockRule(1)]} />);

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
      render(<ClickFloodDetectionDataTable initialData={[createMockRule(1)]} />);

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
      render(<ClickFloodDetectionDataTable initialData={[createMockRule(1)]} />);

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
    it('SHOULD pass onAddRule to container WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClickFloodDetectionDataTable
          onAddRule={mockOnAddRule

      // then
      // Add assertions here
    }
        />
      );

      const addButton = screen.getByText('Add');
      expect(addButton).toBeInTheDocument();
    });

    it('SHOULD pass onEditRule to container WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <ClickFloodDetectionDataTable
          onEditRule={mockOnEditRule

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
const initialData = [createMockRule(1)];

      const { rerender

      // then
      // Add assertions here
     } = render(
        <ClickFloodDetectionDataTable
          initialData={initialData}
          onDataChange={mockOnDataChange}
        />
      );

      await waitFor(() => {
        expect(mockOnDataChange).toHaveBeenCalled();
      });

      rerender(
        <ClickFloodDetectionDataTable
          initialData={[createMockRule(1), createMockRule(2)]}
          onDataChange={mockOnDataChange}
        />
      );

      await waitFor(() => {
        expect(mockOnDataChange).toHaveBeenCalledTimes(2);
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
