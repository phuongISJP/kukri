/**
 * RefreshStatusHeader Tests
 *
 * Tests for the header component that displays:
 * - 4 summary cards (Total, Done, In Progress, Pending)
 * - ArcProgress component for overall completion percentage
 * - Current processing info (type and month)
 * - Last updated timestamp with date formatting
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import RefreshStatusHeader from '../RefreshStatusHeader';
import {
  mockRefreshStatusData,
  mockRefreshStatusDataIdle,
  mockRefreshStatusDataAllDone,
  mockRefreshStatusDataAllPending,
  mockRefreshStatusDataEmpty,
  edgeCaseData,
  PROCESSING_TYPE,
} from './fixtures/refresh-status.fixture';
import { RefreshStatusData } from '@/types/refresh-status';

// Mock the ArcProgress component to isolate unit tests
jest.mock('../ArcProgress', () => ({
  ArcProgress: ({ value }: { value: number }) => (
    <div data-testid="arc-progress" data-value={value}>
      ArcProgress: {value}%
    </div>
  ),
}));

// Mock the icon components for isolated unit testing
jest.mock('../../ui/icons/icon-hourglass-top', () => ({
  __esModule: true,
  default: ({ className }: { className?: string }) => (
    <svg data-testid="icon-hourglass-top" className={className} />
  ),
}));

jest.mock('../../ui/icons/icon-rotate-clockwise', () => ({
  __esModule: true,
  default: ({ className }: { className?: string }) => (
    <svg data-testid="icon-rotate-clockwise" className={className} />
  ),
}));

jest.mock('../../ui/icons/icon-check', () => ({
  __esModule: true,
  default: ({ className }: { className?: string }) => (
    <svg data-testid="icon-check" className={className} />
  ),
}));

jest.mock('../../ui/icons/icon-plus', () => ({
  __esModule: true,
  default: ({ className }: { className?: string }) => (
    <svg data-testid="icon-plus" className={className} />
  ),
}));

describe('RefreshStatusHeader', () => {
  describe('Summary cards rendering', () => {
    it('SHOULD render all 4 summary cards WHEN data is provided', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText('Total')).toBeInTheDocument();
      expect(screen.getByText('Done')).toBeInTheDocument();
      expect(screen.getByText('In Progress')).toBeInTheDocument();
      expect(screen.getByText('Pending')).toBeInTheDocument();
    });

    it('SHOULD display correct values for Total, Done, In Progress, Pending WHEN data has mixed statuses', () => {
      // given
      const data = mockRefreshStatusData;
      // summary: { total: 12, done: 7, inProgress: 3, pending: 2, percentage: 58 }

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText('12')).toBeInTheDocument(); // Total
      expect(screen.getByText('7')).toBeInTheDocument(); // Done
      expect(screen.getByText('3')).toBeInTheDocument(); // In Progress
      expect(screen.getByText('2')).toBeInTheDocument(); // Pending
    });

    it('SHOULD display zero values WHEN data summary is all zeros', () => {
      // given
      const data = mockRefreshStatusDataEmpty;
      // summary: { total: 0, done: 0, inProgress: 0, pending: 0, percentage: 0 }

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const zeroElements = screen.getAllByText('0');
      expect(zeroElements.length).toBe(4); // All 4 cards should show 0
    });

    it('SHOULD display all done values WHEN data shows 100% completion', () => {
      // given
      const data = mockRefreshStatusDataAllDone;
      // summary: { total: 12, done: 12, inProgress: 0, pending: 0, percentage: 100 }

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      // Both Total and Done should show 12, so we use getAllByText
      const twelveElements = screen.getAllByText('12');
      expect(twelveElements.length).toBe(2); // Total and Done should be 12
      const zeroElements = screen.getAllByText('0');
      expect(zeroElements.length).toBe(2); // In Progress and Pending should be 0
    });

    it('SHOULD display all pending values WHEN data shows 0% completion', () => {
      // given
      const data = mockRefreshStatusDataAllPending;
      // summary: { total: 12, done: 0, inProgress: 0, pending: 12, percentage: 0 }

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const twelveElements = screen.getAllByText('12');
      expect(twelveElements.length).toBe(2); // Total and Pending should be 12
    });
  });

  describe('Icons rendering', () => {
    it('SHOULD render correct icon for Total card (Plus icon)', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByTestId('icon-plus')).toBeInTheDocument();
    });

    it('SHOULD render correct icon for Done card (Check icon)', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByTestId('icon-check')).toBeInTheDocument();
    });

    it('SHOULD render correct icon for In Progress card (Rotate Clockwise icon)', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByTestId('icon-rotate-clockwise')).toBeInTheDocument();
    });

    it('SHOULD render correct icon for Pending card (Hourglass Top icon)', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByTestId('icon-hourglass-top')).toBeInTheDocument();
    });

    it('SHOULD render all 4 icons WHEN data is provided', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByTestId('icon-plus')).toBeInTheDocument();
      expect(screen.getByTestId('icon-check')).toBeInTheDocument();
      expect(screen.getByTestId('icon-rotate-clockwise')).toBeInTheDocument();
      expect(screen.getByTestId('icon-hourglass-top')).toBeInTheDocument();
    });
  });

  describe('ArcProgress rendering', () => {
    it('SHOULD render ArcProgress with correct percentage WHEN data has mixed statuses', () => {
      // given
      const data = mockRefreshStatusData;
      // summary.percentage: 58

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const arcProgress = screen.getByTestId('arc-progress');
      expect(arcProgress).toBeInTheDocument();
      expect(arcProgress).toHaveAttribute('data-value', '58');
    });

    it('SHOULD render ArcProgress with 100% WHEN all items are done', () => {
      // given
      const data = mockRefreshStatusDataAllDone;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const arcProgress = screen.getByTestId('arc-progress');
      expect(arcProgress).toHaveAttribute('data-value', '100');
    });

    it('SHOULD render ArcProgress with 0% WHEN no items are done', () => {
      // given
      const data = mockRefreshStatusDataAllPending;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const arcProgress = screen.getByTestId('arc-progress');
      expect(arcProgress).toHaveAttribute('data-value', '0');
    });

    it('SHOULD render Progress title WHEN component is rendered', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText('Progress')).toBeInTheDocument();
    });
  });

  describe('Current processing info rendering', () => {
    it('SHOULD display current processing type and month WHEN processing is active', () => {
      // given
      const data = mockRefreshStatusData;
      // currentProcessing: { month: '2025/10', type: PROCESSING_TYPE.CLICK_LOG }
      // PROCESSING_TYPE.CLICK_LOG = "Click Log"

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(
        screen.getByText(/Current Processing:.*Click Log.*2025\/10/i)
      ).toBeInTheDocument();
    });

    it('SHOULD handle null currentProcessing gracefully WHEN no processing is in progress', () => {
      // given
      const data = mockRefreshStatusDataIdle;
      // currentProcessing: null

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      // The text should render without crashing, showing undefined for type and month
      expect(screen.getByText(/Current Processing:/)).toBeInTheDocument();
    });

    it('SHOULD display conversion_confirmed type WHEN processing that type', () => {
      // given
      const data: RefreshStatusData = {
        ...mockRefreshStatusData,
        currentProcessing: {
          month: '2025/11',
          type: PROCESSING_TYPE.CONVERSION_CONFIRMED,
        },
      };

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(
        screen.getByText(/Conversion Confirmed.*2025\/11/i)
      ).toBeInTheDocument();
    });

    it('SHOULD display conversion_occurred type WHEN processing that type', () => {
      // given
      const data: RefreshStatusData = {
        ...mockRefreshStatusData,
        currentProcessing: {
          month: '2025/12',
          type: PROCESSING_TYPE.CONVERSION_OCCURRED,
        },
      };

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(
        screen.getByText(/Conversion Occurred.*2025\/12/i)
      ).toBeInTheDocument();
    });
  });

  describe('Last updated timestamp formatting', () => {
    it('SHOULD format lastUpdated date correctly WHEN valid date string is provided', () => {
      // given
      const data = mockRefreshStatusData;
      // lastUpdated: '2026-01-28T10:30:00Z'
      // Expected format: "Jan 28, 2026" (based on Intl.DateTimeFormat with "en-US", month: "short", day: "numeric", year: "numeric")

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText(/Last Updated:.*Jan 28, 2026/)).toBeInTheDocument();
    });

    it('SHOULD display "--" WHEN lastUpdated is undefined', () => {
      // given
      const data: RefreshStatusData = {
        ...mockRefreshStatusData,
        lastUpdated: undefined as unknown as string,
      };

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText(/Last Updated:.*--/)).toBeInTheDocument();
    });

    it('SHOULD display "--" WHEN lastUpdated is empty string', () => {
      // given
      const data: RefreshStatusData = {
        ...mockRefreshStatusData,
        lastUpdated: '',
      };

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText(/Last Updated:.*--/)).toBeInTheDocument();
    });

    it('SHOULD handle stale date from edge case fixture', () => {
      // given
      const data = edgeCaseData.staleData;
      // lastUpdated: '2020-01-01T00:00:00Z'

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText(/Last Updated:.*Jan 1, 2020/)).toBeInTheDocument();
    });

    it('SHOULD handle future date from edge case fixture', () => {
      // given
      const data = edgeCaseData.futureData;
      // lastUpdated: '2030-12-31T23:59:59Z'
      // Note: Due to timezone conversion, this may display as Jan 1, 2031 in some locales

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      // The date should be formatted - accept either Dec 31, 2030 or Jan 1, 2031 due to timezone
      const lastUpdatedElement = screen.getByText(/Last Updated:/);
      expect(lastUpdatedElement).toBeInTheDocument();
      // Verify it contains either the expected date (varies by timezone)
      expect(lastUpdatedElement.textContent).toMatch(/Last Updated:.*20(30|31)/);
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle single month data WHEN only one month is present', () => {
      // given
      const data = edgeCaseData.singleMonth;
      // summary: { total: 3, done: 1, inProgress: 1, pending: 1, percentage: 33 }

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText('3')).toBeInTheDocument(); // Total
      const oneElements = screen.getAllByText('1');
      expect(oneElements.length).toBe(3); // Done, In Progress, Pending
    });

    it('SHOULD handle large dataset WHEN many months are present', () => {
      // given
      const data = edgeCaseData.largeDataset;
      // summary: { total: 72, done: 48, inProgress: 8, pending: 16, percentage: 67 }

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText('72')).toBeInTheDocument(); // Total
      expect(screen.getByText('48')).toBeInTheDocument(); // Done
      expect(screen.getByText('8')).toBeInTheDocument(); // In Progress
      expect(screen.getByText('16')).toBeInTheDocument(); // Pending

      const arcProgress = screen.getByTestId('arc-progress');
      expect(arcProgress).toHaveAttribute('data-value', '67');
    });

    it('SHOULD handle 0% progress edge case', () => {
      // given
      const data = edgeCaseData.zeroPercent;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const arcProgress = screen.getByTestId('arc-progress');
      expect(arcProgress).toHaveAttribute('data-value', '0');
    });

    it('SHOULD handle 100% progress edge case', () => {
      // given
      const data = edgeCaseData.hundredPercent;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const arcProgress = screen.getByTestId('arc-progress');
      expect(arcProgress).toHaveAttribute('data-value', '100');
    });

    it('SHOULD handle empty arrays in data', () => {
      // given
      const data = edgeCaseData.emptyArrays;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      const zeroElements = screen.getAllByText('0');
      expect(zeroElements.length).toBe(4); // All summary values should be 0
    });
  });

  describe('Layout and structure', () => {
    it('SHOULD render status section with grid layout WHEN component mounts', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      const { container } = render(<RefreshStatusHeader data={data} />);

      // then
      // Check for grid layout class on status section
      const gridElement = container.querySelector('.grid');
      expect(gridElement).toBeInTheDocument();
      expect(gridElement).toHaveClass('grid-cols-2');
    });

    it('SHOULD render progress section WHEN component mounts', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      render(<RefreshStatusHeader data={data} />);

      // then
      expect(screen.getByText('Progress')).toBeInTheDocument();
      expect(screen.getByTestId('arc-progress')).toBeInTheDocument();
    });

    it('SHOULD have responsive flex container WHEN rendered', () => {
      // given
      const data = mockRefreshStatusData;

      // when
      const { container } = render(<RefreshStatusHeader data={data} />);

      // then
      const flexContainer = container.firstChild;
      expect(flexContainer).toHaveClass('flex');
      expect(flexContainer).toHaveClass('flex-col');
      expect(flexContainer).toHaveClass('xl:flex-row');
    });
  });
});
