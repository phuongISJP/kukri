/**
 * MonthlyRecordsTable Tests
 * Tests monthly records table component for displaying publisher rank history data
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import MonthlyRecordsTable from '../MonthlyRecordsTable';
import { MonthlyRecord } from '@/types/publisher';

jest.mock('../ChangeIndicator', () => ({
  RankComparison: ({ currentRank, previousRank, changeType, size }: {
    currentRank: number | null;
    previousRank: number | null;
    changeType: string;
    size: string;
  }) => (
    <div data-testid="rank-comparison">
      {changeType} - {currentRank} vs {previousRank} ({size})
    </div>
  ),
}));

const mockDateRange = {
  startDate: '2024-01',
  endDate: '2024-03',
};

const createMockRecord = (overrides: Partial<MonthlyRecord> = {}): MonthlyRecord => ({
  id: '1',
  publisherId: 'PUB001',
  month: '2024-02',
  siteId: 'SITE001',
  campaignId: 'CAMP001',
  currentRank: 5,
  previousRank: 10,
  updatedBy: 'admin@example.com',
  updatedOn: '2024-02-15T10:00:00Z',
  changeType: 'PROMOTED',
  hasChange: true,
  ...overrides,
});

describe('MonthlyRecordsTable', () => {
  describe('Loading state', () => {
    it('SHOULD render loading spinner WHEN loading is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <MonthlyRecordsTable
          data={[]}
          loading={true}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );


      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');
      expect(spinner).toBeInTheDocument();
    });

    it('SHOULD not render table WHEN loading is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <MonthlyRecordsTable
          data={[]

      // then
      // Add assertions here
    }
          loading={true}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });
  });

  describe('Empty state', () => {
    it('SHOULD render empty state WHEN data is empty WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <MonthlyRecordsTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('No monthly records found')).toBeInTheDocument();
    });

    it('SHOULD display date range in empty state WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <MonthlyRecordsTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText(/Date range:/)).toBeInTheDocument();
      expect(screen.getByText(/Jan 2024/)).toBeInTheDocument();
      expect(screen.getByText(/Mar 2024/)).toBeInTheDocument();
    });

    it('SHOULD not render table WHEN data is empty WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <MonthlyRecordsTable
          data={[]

      // then
      // Add assertions here
    }
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });
  });

  describe('Data rendering', () => {
    it('SHOULD render table WHEN data is provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord()];

      render(
        <MonthlyRecordsTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('SHOULD display record count WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRecord({ id: '1'

      // then
      // Add assertions here
     }),
        createMockRecord({ id: '2' }),
        createMockRecord({ id: '3' }),
      ];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('Monthly Records (3 entries)')).toBeInTheDocument();
    });

    it('SHOULD render all table headers WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord()];

      render(
        <MonthlyRecordsTable
          data={data

      // then
      // Add assertions here
    }
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('Month')).toBeInTheDocument();
      expect(screen.getByText('Site ID')).toBeInTheDocument();
      expect(screen.getByText('Campaign ID')).toBeInTheDocument();
      expect(screen.getByText('Current Rank')).toBeInTheDocument();
      expect(screen.getByText('Previous Rank')).toBeInTheDocument();
      expect(screen.getByText('Change Type')).toBeInTheDocument();
      expect(screen.getByText('Updated By')).toBeInTheDocument();
      expect(screen.getByText('Updated On')).toBeInTheDocument();
    });

    it('SHOULD display site ID in green font WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ siteId: 'SITE123'

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const siteIdCell = container.querySelector('.text-green-700');
      expect(siteIdCell).toHaveTextContent('SITE123');
    });

    it('SHOULD display campaign ID in orange font WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ campaignId: 'CAMP456'

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const campaignIdCell = container.querySelector('.text-orange-500');
      expect(campaignIdCell).toHaveTextContent('CAMP456');
    });
  });

  describe('Rank display', () => {
    it('SHOULD display current rank WHEN present WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ currentRank: 3

      // then
      // Add assertions here
     })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('#3')).toBeInTheDocument();
    });

    it('SHOULD display dash WHEN current rank is null WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ currentRank: null

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const rankCells = container.querySelectorAll('.text-gray-400');
      const hasNullRank = Array.from(rankCells).some(cell => cell.textContent === '-');
      expect(hasNullRank).toBe(true);
    });

    it('SHOULD display previous rank WHEN present WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ previousRank: 7

      // then
      // Add assertions here
     })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('#7')).toBeInTheDocument();
    });

    it('SHOULD display dash WHEN previous rank is null WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ previousRank: null

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const rankCells = container.querySelectorAll('.text-gray-400');
      const hasNullRank = Array.from(rankCells).some(cell => cell.textContent === '-');
      expect(hasNullRank).toBe(true);
    });
  });

  describe('RankComparison integration', () => {
    it('SHOULD render RankComparison with correct props WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({
        currentRank: 5,
        previousRank: 10,
        changeType: 'PROMOTED',

      // then
      // Add assertions here
    
      })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const rankComparison = screen.getByTestId('rank-comparison');
      expect(rankComparison).toHaveTextContent('PROMOTED - 5 vs 10 (sm)');
    });
  });

  describe('Updated by display', () => {
    it('SHOULD display updated by WHEN present WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ updatedBy: 'admin@example.com'

      // then
      // Add assertions here
     })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('admin@example.com')).toBeInTheDocument();
    });

    it('SHOULD truncate long email addresses WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ updatedBy: 'verylongemailaddress@example.com'

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const truncatedText = container.querySelector('.cursor-help');
      expect(truncatedText).toHaveTextContent('verylongemailaddress');
      expect(truncatedText).toHaveAttribute('title', 'verylongemailaddress@example.com');
    });

    it('SHOULD display dash WHEN updatedBy is null WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ updatedBy: null

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const emptyCell = Array.from(container.querySelectorAll('.text-gray-400'))
        .find(el => el.textContent === '-' && el.closest('td'));
      expect(emptyCell).toBeInTheDocument();
    });
  });

  describe('Updated on display', () => {
    it('SHOULD display formatted date WHEN updatedOn is present WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ updatedOn: '2024-02-15T10:30:00Z'

      // then
      // Add assertions here
     })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText(/Feb 15, 2024/)).toBeInTheDocument();
    });

    it('SHOULD display inherited indicator WHEN hasChange is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({
        updatedOn: '2024-02-15T10:30:00Z',
        hasChange: false,

      // then
      // Add assertions here
    
      })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('(inherited)')).toBeInTheDocument();
    });

    it('SHOULD not display inherited indicator WHEN hasChange is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({
        updatedOn: '2024-02-15T10:30:00Z',
        hasChange: true,

      // then
      // Add assertions here
    
      })];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.queryByText('(inherited)')).not.toBeInTheDocument();
    });

    it('SHOULD display dash WHEN updatedOn is null WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [createMockRecord({ updatedOn: null

      // then
      // Add assertions here
     })];
      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const emptyCell = Array.from(container.querySelectorAll('.text-gray-400'))
        .find(el => el.textContent === '-' && el.closest('td'));
      expect(emptyCell).toBeInTheDocument();
    });
  });

  describe('Data grouping', () => {
    it('SHOULD group records by month WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRecord({ id: '1', month: '2024-02'

      // then
      // Add assertions here
     }),
        createMockRecord({ id: '2', month: '2024-02' }),
        createMockRecord({ id: '3', month: '2024-01' }),
      ];

      render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      expect(screen.getByText('Feb 2024 (2 records)')).toBeInTheDocument();
      expect(screen.getByText('Jan 2024 (1 records)')).toBeInTheDocument();
    });

    it('SHOULD sort groups by month descending WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRecord({ id: '1', month: '2024-01'

      // then
      // Add assertions here
     }),
        createMockRecord({ id: '2', month: '2024-03' }),
        createMockRecord({ id: '3', month: '2024-02' }),
      ];

      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const groupHeaders = container.querySelectorAll('.bg-blue-50');
      expect(groupHeaders[0]).toHaveTextContent('Mar 2024');
      expect(groupHeaders[1]).toHaveTextContent('Feb 2024');
      expect(groupHeaders[2]).toHaveTextContent('Jan 2024');
    });

    it('SHOULD sort records within group by siteId WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const data = [
        createMockRecord({ id: '1', month: '2024-02', siteId: 'SITE003'

      // then
      // Add assertions here
     }),
        createMockRecord({ id: '2', month: '2024-02', siteId: 'SITE001' }),
        createMockRecord({ id: '3', month: '2024-02', siteId: 'SITE002' }),
      ];

      const { container } = render(
        <MonthlyRecordsTable
          data={data}
          loading={false}
          publisherId="test-publisher"
          dateRange={mockDateRange}
        />
      );

      const siteIdCells = container.querySelectorAll('.text-green-700');
      expect(siteIdCells[0]).toHaveTextContent('SITE001');
      expect(siteIdCells[1]).toHaveTextContent('SITE002');
      expect(siteIdCells[2]).toHaveTextContent('SITE003');
    });
  });
});
