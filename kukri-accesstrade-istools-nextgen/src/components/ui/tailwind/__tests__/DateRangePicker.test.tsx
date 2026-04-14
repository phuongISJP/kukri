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
        expect(screen.getByText('Quick Ranges')).toBeVisible();
      });
    });

    it('SHOULD close popup WHEN clicking outside', async () => {
      // given
      const { container } = render(<DateRangePicker {...defaultProps} />);
      const button = screen.getByRole('button');
      
      await userEvent.click(button);
      await waitFor(() => {
        expect(screen.getByText('Quick Ranges')).toBeVisible();
      });

      // when
      fireEvent.mouseDown(container);

      // then
      await waitFor(() => {
        expect(screen.queryByText('Quick Ranges')).not.toBeInTheDocument();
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
      await waitFor(() => expect(screen.getByText('Quick Ranges')).toBeVisible());

      // when
      // Find calendar day buttons by looking for buttons with only numeric content
      // Get current date to understand the calendar grid
      const currentDate = dayjs();
      const currentDay = currentDate.date();
      
      // Find buttons that are day numbers (1-31, excluding navigation and other buttons)
      const allButtons = screen.getAllByRole('button');
      const calendarDayButtons = allButtons.filter(btn => {
        const text = btn.textContent?.trim();
        // Day buttons contain only digits (1-31) and are not disabled
        return text && /^\d{1,2}$/.test(text) && !btn.hasAttribute('disabled');
      });

      if (calendarDayButtons.length > 0) {
        // Click first available day
        await userEvent.click(calendarDayButtons[0]);
        
        // Click another day (at least 5 days later if available)
        if (calendarDayButtons.length > 5) {
          await userEvent.click(calendarDayButtons[5]);
        } else if (calendarDayButtons.length > 1) {
          await userEvent.click(calendarDayButtons[calendarDayButtons.length - 1]);
        }
      }

      // then
      // After selecting end date, onChange should be called
      await waitFor(() => {
        expect(mockOnChange).toHaveBeenCalled();
      }, { timeout: 1000 });
    });
  });

  describe('Clear Functionality', () => {
    it('SHOULD allow selecting Custom Range mode for manual date selection', async () => {
      // given
      const value: DateRange = [dayjs('2026-03-01'), dayjs('2026-03-31')];
      render(<DateRangePicker {...defaultProps} value={value} />);
      
      // when
      await userEvent.click(screen.getByRole('button'));
      await waitFor(() => expect(screen.getByText('Custom Range')).toBeVisible());
      await userEvent.click(screen.getByText('Custom Range'));

      // then
      // Custom Range keeps popup open for manual selection (unlike predefined ranges which close)
      await waitFor(() => {
        expect(screen.getByText('Quick Ranges')).toBeVisible();
      });
    });
  });

  describe('Disabled State', () => {
    it('SHOULD display placeholder text correctly', () => {
      // given & when
      render(<DateRangePicker {...defaultProps} />);

      // then
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('Select date range');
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
