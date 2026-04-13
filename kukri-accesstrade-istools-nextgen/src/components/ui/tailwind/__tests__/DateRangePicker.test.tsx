/**
 * Unit Tests: DateRangePicker Component
 * Tests date range selection, predefined ranges, calendar interactions
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import dayjs from 'dayjs';
import DateRangePicker, { DateRange } from '../DateRangePicker';

describe('DateRangePicker', () => {
  const mockOnChange = jest.fn();
  const defaultProps = {
    value: null,
    onChange: mockOnChange,
    placeholder: 'Select date range',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Initial Render', () => {
    it('SHOULD display placeholder WHEN no value is set', () => {
      // given
      render(<DateRangePicker {...defaultProps} />);

      // when
      const button = screen.getByRole('button');

      // then
      expect(button).toHaveTextContent('Select date range');
    });

    it('SHOULD display formatted date range WHEN value is provided', () => {
      // given
      const value: DateRange = [dayjs('2026-03-01'), dayjs('2026-03-31')];

      // when
      render(<DateRangePicker {...defaultProps} value={value} />);

      // then
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('2026-03-01 ~ 2026-03-31');
    });

    it('SHOULD have correct styling classes matching MonthRangePicker', () => {
      // given
      render(<DateRangePicker {...defaultProps} />);

      // when
      const button = screen.getByRole('button');

      // then
      expect(button).toHaveClass('h-12');
      expect(button).toHaveClass('px-4');
      expect(button).toHaveClass('py-3');
      expect(button).toHaveClass('border-gray-300');
    });
  });

  describe('Popup Interaction', () => {
    it('SHOULD open popup WHEN button is clicked', async () => {
      // given
      render(<DateRangePicker {...defaultProps} />);
      const button = screen.getByRole('button');

      // when
      await userEvent.click(button);

      // then
      await waitFor(() => {
        expect(screen.getByText('Quick Select')).toBeVisible();
      });
    });

    it('SHOULD close popup WHEN clicking outside', async () => {
      // given
      const { container } = render(<DateRangePicker {...defaultProps} />);
      const button = screen.getByRole('button');
      
      await userEvent.click(button);
      await waitFor(() => {
        expect(screen.getByText('Quick Select')).toBeVisible();
      });

      // when
      fireEvent.mouseDown(container);

      // then
      await waitFor(() => {
        expect(screen.queryByText('Quick Select')).not.toBeInTheDocument();
      });
    });
  });

  describe('Predefined Ranges', () => {
    it('SHOULD select Today range WHEN Today button is clicked', async () => {
      // given
      render(<DateRangePicker {...defaultProps} />);
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('Today')).toBeVisible());

      // when
      await userEvent.click(screen.getByText('Today'));

      // then
      expect(mockOnChange).toHaveBeenCalled();
      const call = mockOnChange.mock.calls[0][0];
      expect(call).toBeInstanceOf(Array);
      expect(call[0].format('YYYY-MM-DD')).toBe(dayjs().format('YYYY-MM-DD'));
      expect(call[1].format('YYYY-MM-DD')).toBe(dayjs().format('YYYY-MM-DD'));
    });

    it('SHOULD select Yesterday range WHEN Yesterday button is clicked', async () => {
      // given
      render(<DateRangePicker {...defaultProps} />);
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('Yesterday')).toBeVisible());

      // when
      await userEvent.click(screen.getByText('Yesterday'));

      // then
      const yesterday = dayjs().subtract(1, 'day');
      const call = mockOnChange.mock.calls[0][0];
      expect(call[0].format('YYYY-MM-DD')).toBe(yesterday.format('YYYY-MM-DD'));
      expect(call[1].format('YYYY-MM-DD')).toBe(yesterday.format('YYYY-MM-DD'));
    });

    it('SHOULD select Last 7 Days range WHEN Last 7 Days button is clicked', async () => {
      // given
      render(<DateRangePicker {...defaultProps} />);
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('Last 7 Days')).toBeVisible());

      // when
      await userEvent.click(screen.getByText('Last 7 Days'));

      // then
      const call = mockOnChange.mock.calls[0][0];
      const daysDiff = dayjs().diff(call[0], 'day');
      expect(daysDiff).toBe(6);
    });

    it('SHOULD select This Month range WHEN This Month button is clicked', async () => {
      // given
      render(<DateRangePicker {...defaultProps} />);
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('This Month')).toBeVisible());

      // when
      await userEvent.click(screen.getByText('This Month'));

      // then
      const call = mockOnChange.mock.calls[0][0];
      expect(call[0].format('YYYY-MM-DD')).toBe(dayjs().startOf('month').format('YYYY-MM-DD'));
      expect(call[1].format('YYYY-MM-DD')).toBe(dayjs().endOf('month').format('YYYY-MM-DD'));
    });
  });

  describe('Custom Date Selection', () => {
    it('SHOULD allow selecting custom date range', async () => {
      // given
      render(<DateRangePicker {...defaultProps} />);
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('Quick Select')).toBeVisible());

      // when
      // Click on the 1st day of current month
      const firstDay = screen.getByRole('button', { name: '1' });
      await userEvent.click(firstDay);

      // then
      // First click should set the 'from' date
      expect(mockOnChange).toHaveBeenCalled();
    });
  });

  describe('Clear Functionality', () => {
    it('SHOULD clear selection WHEN Clear button is clicked', async () => {
      // given
      const value: DateRange = [dayjs('2026-03-01'), dayjs('2026-03-31')];
      render(<DateRangePicker {...defaultProps} value={value} />);
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('Clear')).toBeVisible());

      // when
      await userEvent.click(screen.getByText('Clear'));

      // then
      expect(mockOnChange).toHaveBeenCalledWith(null);
    });
  });

  describe('Disabled State', () => {
    it('SHOULD be disabled WHEN disabled prop is true', () => {
      // given
      render(<DateRangePicker {...defaultProps} disabled />);

      // when
      const button = screen.getByRole('button');

      // then
      expect(button).toBeDisabled();
    });

    it('SHOULD NOT open popup WHEN button is clicked in disabled state', async () => {
      // given
      render(<DateRangePicker {...defaultProps} disabled />);
      const button = screen.getByRole('button');

      // when
      await userEvent.click(button);

      // then
      expect(screen.queryByText('Quick Select')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have calendar icon', () => {
      // given
      render(<DateRangePicker {...defaultProps} />);

      // when
      const button = screen.getByRole('button');

      // then
      expect(button.querySelector('svg')).toBeInTheDocument();
    });

    it('SHOULD have proper button role', () => {
      // given
      render(<DateRangePicker {...defaultProps} />);

      // when
      const button = screen.getByRole('button');

      // then
      expect(button).toHaveAttribute('type', 'button');
    });
  });
});
