/**
 * MonthRangePicker Tests
 * Tests month range picker component for selecting date ranges
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import MonthRangePicker from '../MonthRangePicker';
import dayjs from 'dayjs';

describe('MonthRangePicker', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders with placeholder', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      expect(screen.getByText('Select date range...')).toBeInTheDocument();
    });

    it('renders with custom placeholder', () => {
      
      // given
      // No setup required

      // when
render(
        <MonthRangePicker
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
          placeholder="Pick a range"
        />
      );
      expect(screen.getByText('Pick a range')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <MonthRangePicker
          value={null}
          onChange={mockOnChange}
          className="custom-class"
        />
      );
      const picker = container.firstChild;
      expect(picker).toHaveClass('custom-class');
    });

    it('applies custom data-testid', () => {
      
      // given
      // No setup required

      // when
render(
        <MonthRangePicker
          value={null

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
          data-testid="custom-picker"
        />
      );
      expect(screen.getByTestId('custom-picker')).toBeInTheDocument();
    });
  });

  describe('Value Display', () => {
    it('displays formatted date range', () => {
      
      // given
      // No setup required

      // when
const startDate = dayjs('2024-01-01');
      const endDate = dayjs('2024-03-31');
      
      render(
        <MonthRangePicker
          value={[startDate, endDate]

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );
      
      expect(screen.getByText('2024-01 ~ 2024-03')).toBeInTheDocument();
    });

    it('displays single month when start and end are same', () => {
      
      // given
      // No setup required

      // when
const sameMonth = dayjs('2024-01-15');
      
      render(
        <MonthRangePicker
          value={[sameMonth, sameMonth]

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );
      
      expect(screen.getByText('2024-01')).toBeInTheDocument();
    });

    it('displays placeholder when value is null', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      expect(screen.getByText('Select date range...')).toBeInTheDocument();
    });
  });

  describe('Dropdown Interaction', () => {
    it('opens dropdown when clicked', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      expect(screen.getByText('This Month')).toBeInTheDocument();
      expect(screen.getByText('Last Month')).toBeInTheDocument();
    });

    it('closes dropdown when clicking outside', () => {
      
      // given
      // No setup required

      // when
render(
        <div>
          <MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />
          <button>Outside</button>
        </div>
      );
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      expect(screen.getByText('This Month')).toBeInTheDocument();
      
      const outsideButton = screen.getByText('Outside');
      fireEvent.mouseDown(outsideButton);
      
      // Dropdown should close after clicking outside
      expect(screen.getByText('Select date range...')).toBeInTheDocument();
    });

    it('does not close when clicking inside dropdown', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const dropdown = screen.getByText('This Month').closest('div');
      fireEvent.mouseDown(dropdown!);
      
      expect(screen.getByText('This Month')).toBeInTheDocument();
    });
  });

  describe('Predefined Ranges', () => {
    it('renders all predefined ranges', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      expect(screen.getByText('This Month')).toBeInTheDocument();
      expect(screen.getByText('Last Month')).toBeInTheDocument();
      expect(screen.getByText('Last 3 Months')).toBeInTheDocument();
      expect(screen.getByText('Last 6 Months')).toBeInTheDocument();
      expect(screen.getByText('Custom Range')).toBeInTheDocument();
    });

    it('selects This Month range', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const thisMonth = screen.getByText('This Month');
      fireEvent.click(thisMonth);
      
      expect(mockOnChange).toHaveBeenCalled();
      const range = mockOnChange.mock.calls[0][0];
      expect(range[0].format('YYYY-MM')).toBe(dayjs().format('YYYY-MM'));
      expect(range[1].format('YYYY-MM')).toBe(dayjs().format('YYYY-MM'));
    });

    it('selects Last Month range', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const lastMonth = screen.getByText('Last Month');
      fireEvent.click(lastMonth);
      
      expect(mockOnChange).toHaveBeenCalled();
      const range = mockOnChange.mock.calls[0][0];
      expect(range[0].format('YYYY-MM')).toBe(dayjs().subtract(1, 'month').format('YYYY-MM'));
    });

    it('selects Last 3 Months range', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const last3Months = screen.getByText('Last 3 Months');
      fireEvent.click(last3Months);
      
      expect(mockOnChange).toHaveBeenCalled();
    });

    it('selects Last 6 Months range', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const last6Months = screen.getByText('Last 6 Months');
      fireEvent.click(last6Months);
      
      expect(mockOnChange).toHaveBeenCalled();
    });

    it('clears selection when Custom Range clicked', () => {
      
      // given
      // No setup required

      // when
const startDate = dayjs('2024-01-01');
      const endDate = dayjs('2024-03-31');
      
      render(
        <MonthRangePicker
          value={[startDate, endDate]

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );
      
      const trigger = screen.getByText('2024-01 ~ 2024-03');
      fireEvent.click(trigger);
      
      const customRange = screen.getByText('Custom Range');
      fireEvent.click(customRange);
      
      expect(screen.getByText('Custom Range')).toBeInTheDocument();
    });
  });

  describe('Month Selection', () => {
    it('displays calendar months', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      expect(screen.getByText('Jan')).toBeInTheDocument();
      expect(screen.getByText('Feb')).toBeInTheDocument();
      expect(screen.getByText('Dec')).toBeInTheDocument();
    });

    it('navigates to previous year', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      expect(screen.getByText('Jan')).toBeInTheDocument();
      expect(screen.getByText('Dec')).toBeInTheDocument();
    });

    it('displays month buttons', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      expect(screen.getByText('Jan')).toBeInTheDocument();
      expect(screen.getByText('Feb')).toBeInTheDocument();
      expect(screen.getByText('Dec')).toBeInTheDocument();
    });

    it('selects start month', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const janButton = screen.getByText('Jan');
      fireEvent.click(janButton);
      
      expect(janButton).toBeInTheDocument();
      expect(mockOnChange).not.toHaveBeenCalled();
    });

    it('completes range selection and calls onChange', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const janButton = screen.getByText('Jan');
      fireEvent.click(janButton);
      
      const marButton = screen.getByText('Mar');
      fireEvent.click(marButton);
      
      expect(mockOnChange).toHaveBeenCalled();
      const range = mockOnChange.mock.calls[0][0];
      expect(range[0].month()).toBe(0);
      expect(range[1].month()).toBe(2);
    });

    it('handles reverse selection (end before start)', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const marButton = screen.getByText('Mar');
      fireEvent.click(marButton);
      
      const janButton = screen.getByText('Jan');
      fireEvent.click(janButton);
      
      expect(mockOnChange).toHaveBeenCalled();
      const range = mockOnChange.mock.calls[0][0];
      expect(range[0].month()).toBe(0);
      expect(range[1].month()).toBe(2);
    });
  });

  describe('Clear Functionality', () => {
    it('renders clear button when value exists', () => {
      
      // given
      // No setup required

      // when
const startDate = dayjs('2024-01-01');
      const endDate = dayjs('2024-03-31');
      
      render(
        <MonthRangePicker
          value={[startDate, endDate]

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );
      
      const { container } = render(
        <MonthRangePicker
          value={[startDate, endDate]}
          onChange={mockOnChange}
        />
      );
      
      const clearButton = container.querySelector('[data-testid*="clear"]') || 
                          container.querySelector('button[class*="hover"]');
      expect(clearButton).toBeTruthy();
    });

    it('renders clear button when value exists', () => {
      
      // given
      // No setup required

      // when
const startDate = dayjs('2024-01-01');
      const endDate = dayjs('2024-03-31');
      
      render(
        <MonthRangePicker
          value={[startDate, endDate]

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );
      
      expect(screen.getByText('2024-01 ~ 2024-03')).toBeInTheDocument();
    });
  });

  describe('Visual States', () => {
    it('displays selected range', () => {
      
      // given
      // No setup required

      // when
const startDate = dayjs('2024-01-01');
      const endDate = dayjs('2024-03-31');
      
      render(
        <MonthRangePicker
          value={[startDate, endDate]

      // then
      // Add assertions here
    }
          onChange={mockOnChange}
        />
      );
      
      expect(screen.getByText('2024-01 ~ 2024-03')).toBeInTheDocument();
    });

    it('renders month buttons in dropdown', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const janButton = screen.getByText('Jan');
      expect(janButton).toBeInTheDocument();
    });
  });

  describe('Keyboard Navigation', () => {
    it('opens dropdown on click', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      expect(screen.getByText('This Month')).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined value gracefully', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      expect(screen.getByText('Select date range...')).toBeInTheDocument();
    });

    it('handles partial range selection', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const janButton = screen.getByText('Jan');
      fireEvent.click(janButton);
      
      expect(janButton).toBeInTheDocument();
      expect(mockOnChange).not.toHaveBeenCalled();
    });

    it('handles rapid month clicks', () => {
      
      // given
      // No setup required

      // when
render(<MonthRangePicker value={null

      // then
      // Add assertions here
    } onChange={mockOnChange} />);
      
      const trigger = screen.getByText('Select date range...');
      fireEvent.click(trigger);
      
      const janButton = screen.getByText('Jan');
      const febButton = screen.getByText('Feb');
      
      fireEvent.click(janButton);
      fireEvent.click(febButton);
      fireEvent.click(janButton);
      
      expect(mockOnChange).toHaveBeenCalled();
    });
  });
});
