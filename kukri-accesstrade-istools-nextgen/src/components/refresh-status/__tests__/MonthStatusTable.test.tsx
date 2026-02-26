/**
 * MonthStatusTable Tests
 * Testing table component for displaying monthly refresh status data with StatusBadge
 */

import React from 'react';
import { render, screen, within } from '@testing-library/react';
import MonthStatusTable from '../MonthStatusTable';
import {
  REFRESH_STATUS,
  mockMonthStatusDone,
  mockMonthStatusInProgress,
  mockMonthStatusPending,
  mockRefreshStatusData,
  mockRefreshStatusDataLarge,
  mockRefreshStatusDataSingleMonth,
  generateMonthStatus,
  generateMonthStatusArray,
} from '../__tests__/fixtures/refresh-status.fixture';
import { MonthStatus } from '@/types/refresh-status';

describe('MonthStatusTable', () => {
  describe('Table structure and headers', () => {
    it('SHOULD render table with Month header WHEN data is provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const monthHeader = screen.getByRole('columnheader', { name: /month/i });
      expect(monthHeader).toBeInTheDocument();
    });

    it('SHOULD render table with Status header WHEN data is provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const statusHeader = screen.getByRole('columnheader', { name: /status/i });
      expect(statusHeader).toBeInTheDocument();
    });

    it('SHOULD render table element with proper structure WHEN data is provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();
      expect(table.querySelector('thead')).toBeInTheDocument();
      expect(table.querySelector('tbody')).toBeInTheDocument();
    });
  });

  describe('Row rendering', () => {
    it('SHOULD render correct number of rows WHEN data array has multiple items', () => {
      // given
      const data: MonthStatus[] = mockRefreshStatusData.conversionConfirmed;

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      // +1 for header row
      expect(rows).toHaveLength(data.length + 1);
    });

    it('SHOULD render single row WHEN data has one item', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      // 1 header row + 1 data row
      expect(rows).toHaveLength(2);
    });

    it('SHOULD render three rows WHEN data has three items', () => {
      // given
      const data: MonthStatus[] = [
        mockMonthStatusDone,
        mockMonthStatusInProgress,
        mockMonthStatusPending,
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      // 1 header row + 3 data rows
      expect(rows).toHaveLength(4);
    });
  });

  describe('Month display', () => {
    it('SHOULD display month correctly in each row WHEN data is provided', () => {
      // given
      const data: MonthStatus[] = [
        mockMonthStatusDone,
        mockMonthStatusInProgress,
        mockMonthStatusPending,
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      expect(screen.getByText('2026/01')).toBeInTheDocument();
      expect(screen.getByText('2025/12')).toBeInTheDocument();
      expect(screen.getByText('2025/11')).toBeInTheDocument();
    });

    it('SHOULD display month in the first column of each row', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      const dataRow = rows[1]; // Skip header row
      const cells = within(dataRow).getAllByRole('cell');
      expect(cells[0]).toHaveTextContent('2026/01');
    });

    it('SHOULD display different month formats correctly', () => {
      // given
      const data: MonthStatus[] = [
        generateMonthStatus('2024/01', REFRESH_STATUS.DONE),
        generateMonthStatus('2025/06', REFRESH_STATUS.PENDING),
        generateMonthStatus('2026/12', REFRESH_STATUS.IN_PROGRESS),
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      expect(screen.getByText('2024/01')).toBeInTheDocument();
      expect(screen.getByText('2025/06')).toBeInTheDocument();
      expect(screen.getByText('2026/12')).toBeInTheDocument();
    });
  });

  describe('StatusBadge rendering', () => {
    it('SHOULD render StatusBadge for done status WHEN item has done status', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const badge = screen.getByText(/Done/);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveClass('bg-green-100');
      expect(badge).toHaveClass('text-green-600');
    });

    it('SHOULD render StatusBadge for in-progress status WHEN item has in-progress status', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusInProgress];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const badge = screen.getByText(/In Progress/);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveClass('bg-blue-100');
      expect(badge).toHaveClass('text-blue-600');
    });

    it('SHOULD render StatusBadge for pending status WHEN item has pending status', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusPending];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveClass('bg-gray-100');
      expect(badge).toHaveClass('text-gray-600');
    });

    it('SHOULD render multiple StatusBadges with different statuses WHEN data has mixed statuses', () => {
      // given
      const data: MonthStatus[] = [
        mockMonthStatusDone,
        mockMonthStatusInProgress,
        mockMonthStatusPending,
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      expect(screen.getByText(/Done/)).toBeInTheDocument();
      expect(screen.getByText(/In Progress/)).toBeInTheDocument();
      expect(screen.getByText(/Pending/)).toBeInTheDocument();
    });

    it('SHOULD render StatusBadge in the second column of each row', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      const dataRow = rows[1]; // Skip header row
      const cells = within(dataRow).getAllByRole('cell');
      const statusBadge = within(cells[1]).getByText(/Done/);
      expect(statusBadge).toBeInTheDocument();
    });
  });

  describe('Empty state', () => {
    it('SHOULD show empty state message WHEN data is empty array', () => {
      // given
      const data: MonthStatus[] = [];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('SHOULD NOT render table WHEN data is empty', () => {
      // given
      const data: MonthStatus[] = [];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });

    it('SHOULD render paragraph element for empty state message', () => {
      // given
      const data: MonthStatus[] = [];

      // when
      const { container } = render(<MonthStatusTable data={data} />);

      // then
      const paragraph = container.querySelector('p');
      expect(paragraph).toBeInTheDocument();
      expect(paragraph).toHaveTextContent('No data available');
    });

    it('SHOULD apply correct styling to empty state message', () => {
      // given
      const data: MonthStatus[] = [];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const emptyMessage = screen.getByText('No data available');
      expect(emptyMessage).toHaveClass('text-gray-500');
      expect(emptyMessage).toHaveClass('text-center');
    });
  });

  describe('Custom className handling', () => {
    it('SHOULD apply custom className to container WHEN className is provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];
      const customClass = 'custom-table-class';

      // when
      const { container } = render(
        <MonthStatusTable data={data} className={customClass} />
      );

      // then
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass(customClass);
    });

    it('SHOULD merge custom className with default classes WHEN className is provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];
      const customClass = 'my-custom-class';

      // when
      const { container } = render(
        <MonthStatusTable data={data} className={customClass} />
      );

      // then
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass(customClass);
      expect(wrapper).toHaveClass('overflow-x-auto');
      expect(wrapper).toHaveClass('border');
      expect(wrapper).toHaveClass('rounded-lg');
    });

    it('SHOULD accept multiple custom classes WHEN multiple classes are provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];
      const customClasses = 'class-a class-b class-c';

      // when
      const { container } = render(
        <MonthStatusTable data={data} className={customClasses} />
      );

      // then
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass('class-a');
      expect(wrapper).toHaveClass('class-b');
      expect(wrapper).toHaveClass('class-c');
    });

    it('SHOULD render without custom className WHEN className is not provided', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      const { container } = render(<MonthStatusTable data={data} />);

      // then
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass('overflow-x-auto');
    });

    it('SHOULD handle undefined className WHEN className is explicitly undefined', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      const { container } = render(
        <MonthStatusTable data={data} className={undefined} />
      );

      // then
      const wrapper = container.firstChild;
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Single item data', () => {
    it('SHOULD render correctly with single item from fixture WHEN data has one entry', () => {
      // given
      const data: MonthStatus[] =
        mockRefreshStatusDataSingleMonth.conversionConfirmed;

      // when
      render(<MonthStatusTable data={data} />);

      // then
      expect(screen.getByText('2026/01')).toBeInTheDocument();
      expect(screen.getByText(/In Progress/)).toBeInTheDocument();
    });

    it('SHOULD render single row with all required elements', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();

      const rows = screen.getAllByRole('row');
      expect(rows).toHaveLength(2); // Header + 1 data row

      expect(screen.getByText('2026/01')).toBeInTheDocument();
      expect(screen.getByText(/Done/)).toBeInTheDocument();
    });
  });

  describe('Large dataset handling', () => {
    it('SHOULD render all rows for large dataset WHEN data has 24 months', () => {
      // given
      const data: MonthStatus[] = mockRefreshStatusDataLarge.conversionConfirmed;

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      // 1 header row + 24 data rows
      expect(rows).toHaveLength(25);
    });

    it('SHOULD render all months correctly for large dataset', () => {
      // given
      const data: MonthStatus[] = generateMonthStatusArray('2024/01', 24);

      // when
      render(<MonthStatusTable data={data} />);

      // then
      // Check first and last months
      expect(screen.getByText('2024/01')).toBeInTheDocument();
      expect(screen.getByText('2025/12')).toBeInTheDocument();
    });

    it('SHOULD render mixed statuses correctly for large dataset', () => {
      // given
      const data: MonthStatus[] = mockRefreshStatusDataLarge.conversionConfirmed;

      // when
      render(<MonthStatusTable data={data} />);

      // then
      // The fixture uses a repeating pattern of done, in-progress, pending
      const doneCount = screen.getAllByText(/Done/).length;
      const inProgressCount = screen.getAllByText(/In Progress/).length;
      const pendingCount = screen.getAllByText(/Pending/).length;

      expect(doneCount + inProgressCount + pendingCount).toBe(data.length);
    });

    it('SHOULD maintain proper table structure for 100 rows', () => {
      // given
      const data: MonthStatus[] = generateMonthStatusArray('2020/01', 100);

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();

      const rows = screen.getAllByRole('row');
      expect(rows).toHaveLength(101); // 1 header + 100 data rows
    });
  });

  describe('Table styling', () => {
    it('SHOULD apply correct border and overflow classes to container', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      const { container } = render(<MonthStatusTable data={data} />);

      // then
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper).toHaveClass('overflow-x-auto');
      expect(wrapper).toHaveClass('border');
      expect(wrapper).toHaveClass('border-gray-300');
      expect(wrapper).toHaveClass('rounded-lg');
      expect(wrapper).toHaveClass('overflow-hidden');
    });

    it('SHOULD apply correct classes to table element', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const table = screen.getByRole('table');
      expect(table).toHaveClass('min-w-full');
      expect(table).toHaveClass('divide-y');
      expect(table).toHaveClass('divide-gray-200');
    });

    it('SHOULD apply correct header cell styling', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const headers = screen.getAllByRole('columnheader');
      headers.forEach((header) => {
        expect(header).toHaveClass('px-6');
        expect(header).toHaveClass('py-4');
        expect(header).toHaveClass('text-left');
        expect(header).toHaveClass('text-xs');
        expect(header).toHaveClass('font-medium');
        expect(header).toHaveClass('text-gray-500');
        expect(header).toHaveClass('uppercase');
      });
    });

    it('SHOULD apply correct body cell styling', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const cells = screen.getAllByRole('cell');
      cells.forEach((cell) => {
        expect(cell).toHaveClass('px-6');
        expect(cell).toHaveClass('py-4');
        expect(cell).toHaveClass('whitespace-nowrap');
        expect(cell).toHaveClass('text-sm');
      });
    });
  });

  describe('Re-render behavior', () => {
    it('SHOULD update table WHEN data changes from empty to populated', () => {
      // given
      const { rerender } = render(<MonthStatusTable data={[]} />);
      expect(screen.getByText('No data available')).toBeInTheDocument();

      // when
      rerender(<MonthStatusTable data={[mockMonthStatusDone]} />);

      // then
      expect(screen.queryByText('No data available')).not.toBeInTheDocument();
      expect(screen.getByRole('table')).toBeInTheDocument();
      expect(screen.getByText('2026/01')).toBeInTheDocument();
    });

    it('SHOULD update table WHEN data changes from populated to empty', () => {
      // given
      const { rerender } = render(
        <MonthStatusTable data={[mockMonthStatusDone]} />
      );
      expect(screen.getByRole('table')).toBeInTheDocument();

      // when
      rerender(<MonthStatusTable data={[]} />);

      // then
      expect(screen.queryByRole('table')).not.toBeInTheDocument();
      expect(screen.getByText('No data available')).toBeInTheDocument();
    });

    it('SHOULD update rows WHEN data length changes', () => {
      // given
      const { rerender } = render(
        <MonthStatusTable data={[mockMonthStatusDone]} />
      );
      expect(screen.getAllByRole('row')).toHaveLength(2);

      // when
      rerender(
        <MonthStatusTable
          data={[mockMonthStatusDone, mockMonthStatusInProgress, mockMonthStatusPending]}
        />
      );

      // then
      expect(screen.getAllByRole('row')).toHaveLength(4);
    });

    it('SHOULD update className WHEN className prop changes', () => {
      // given
      const { container, rerender } = render(
        <MonthStatusTable data={[mockMonthStatusDone]} className="initial-class" />
      );
      expect(container.firstChild).toHaveClass('initial-class');

      // when
      rerender(
        <MonthStatusTable data={[mockMonthStatusDone]} className="updated-class" />
      );

      // then
      expect(container.firstChild).toHaveClass('updated-class');
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have accessible table structure with thead and tbody', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      const { container } = render(<MonthStatusTable data={data} />);

      // then
      expect(container.querySelector('thead')).toBeInTheDocument();
      expect(container.querySelector('tbody')).toBeInTheDocument();
    });

    it('SHOULD use th elements for header cells', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const columnHeaders = screen.getAllByRole('columnheader');
      expect(columnHeaders).toHaveLength(4);
    });

    it('SHOULD use td elements for data cells', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const cells = screen.getAllByRole('cell');
      expect(cells).toHaveLength(4); // Month + Status + Start time + End time
    });

    it('SHOULD have properly structured rows for screen readers', () => {
      // given
      const data: MonthStatus[] = [mockMonthStatusDone, mockMonthStatusPending];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      expect(rows).toHaveLength(3); // 1 header + 2 data rows

      // Header row should have columnheaders
      expect(within(rows[0]).getAllByRole('columnheader')).toHaveLength(4);

      // Data rows should have cells
      expect(within(rows[1]).getAllByRole('cell')).toHaveLength(4);
      expect(within(rows[2]).getAllByRole('cell')).toHaveLength(4);
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle all same status WHEN all items are done', () => {
      // given
      const data: MonthStatus[] = [
        generateMonthStatus('2026/01', REFRESH_STATUS.DONE),
        generateMonthStatus('2025/12', REFRESH_STATUS.DONE),
        generateMonthStatus('2025/11', REFRESH_STATUS.DONE),
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const doneBadges = screen.getAllByText(/Done/);
      expect(doneBadges).toHaveLength(3);
    });

    it('SHOULD handle all same status WHEN all items are pending', () => {
      // given
      const data: MonthStatus[] = [
        generateMonthStatus('2026/01', REFRESH_STATUS.PENDING),
        generateMonthStatus('2025/12', REFRESH_STATUS.PENDING),
        generateMonthStatus('2025/11', REFRESH_STATUS.PENDING),
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const pendingBadges = screen.getAllByText(/Pending/);
      expect(pendingBadges).toHaveLength(3);
    });

    it('SHOULD handle all same status WHEN all items are in-progress', () => {
      // given
      const data: MonthStatus[] = [
        generateMonthStatus('2026/01', REFRESH_STATUS.IN_PROGRESS),
        generateMonthStatus('2025/12', REFRESH_STATUS.IN_PROGRESS),
        generateMonthStatus('2025/11', REFRESH_STATUS.IN_PROGRESS),
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const inProgressBadges = screen.getAllByText(/In Progress/);
      expect(inProgressBadges).toHaveLength(3);
    });

    it('SHOULD preserve data order WHEN rendering rows', () => {
      // given
      const data: MonthStatus[] = [
        generateMonthStatus('2026/03', REFRESH_STATUS.DONE),
        generateMonthStatus('2026/01', REFRESH_STATUS.PENDING),
        generateMonthStatus('2026/02', REFRESH_STATUS.IN_PROGRESS),
      ];

      // when
      render(<MonthStatusTable data={data} />);

      // then
      const rows = screen.getAllByRole('row');
      const firstDataRow = rows[1];
      const secondDataRow = rows[2];
      const thirdDataRow = rows[3];

      expect(within(firstDataRow).getByText('2026/03')).toBeInTheDocument();
      expect(within(secondDataRow).getByText('2026/01')).toBeInTheDocument();
      expect(within(thirdDataRow).getByText('2026/02')).toBeInTheDocument();
    });
  });
});
