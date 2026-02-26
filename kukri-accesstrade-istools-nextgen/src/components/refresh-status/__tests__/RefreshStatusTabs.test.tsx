/**
 * RefreshStatusTabs Tests
 * Tests tab navigation component for switching between data type views
 */

import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import RefreshStatusTabs from '../RefreshStatusTabs';

describe('RefreshStatusTabs', () => {
  const mockOnTabChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('SHOULD render all four tabs WHEN component mounts', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      expect(screen.getByText('All')).toBeInTheDocument();
      expect(screen.getByText('Confirmed')).toBeInTheDocument();
      expect(screen.getByText('Occurred')).toBeInTheDocument();
      expect(screen.getByText('Click')).toBeInTheDocument();
    });

    it('SHOULD render four button elements WHEN component mounts', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(4);
    });
  });

  describe('Active tab styling', () => {
    it('SHOULD show correct active styling for conversionConfirmed tab WHEN it is active', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const activeButton = screen.getByText('Confirmed').closest('button');
      expect(activeButton?.className).toContain('bg-black/80');
      expect(activeButton?.className).toContain('text-white');
    });

    it('SHOULD show correct active styling for conversionOccurred tab WHEN it is active', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionOccurred"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const activeButton = screen.getByText('Occurred').closest('button');
      expect(activeButton?.className).toContain('bg-black/80');
      expect(activeButton?.className).toContain('text-white');
    });

    it('SHOULD show correct active styling for clickLog tab WHEN it is active', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="clickLog"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const activeButton = screen.getByText('Click').closest('button');
      expect(activeButton?.className).toContain('bg-black/80');
      expect(activeButton?.className).toContain('text-white');
    });

    it('SHOULD show inactive styling for non-active tabs WHEN another tab is active', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const inactiveButton1 = screen.getByText('Occurred').closest('button');
      const inactiveButton2 = screen.getByText('Click').closest('button');

      expect(inactiveButton1?.className).toContain('bg-gray-100');
      expect(inactiveButton1?.className).toContain('text-gray-700');
      expect(inactiveButton2?.className).toContain('bg-gray-100');
      expect(inactiveButton2?.className).toContain('text-gray-700');
    });
  });

  describe('Tab interactions', () => {
    it('SHOULD call onTabChange with conversionConfirmed WHEN Conversion Confirmed tab is clicked', () => {
      // given
      render(
        <RefreshStatusTabs
          activeTab="clickLog"
          onTabChange={mockOnTabChange}
        />
      );

      // when
      const conversionConfirmedButton = screen.getByText('Confirmed').closest('button')!;
      fireEvent.click(conversionConfirmedButton);

      // then
      expect(mockOnTabChange).toHaveBeenCalledTimes(1);
      expect(mockOnTabChange).toHaveBeenCalledWith('conversionConfirmed');
    });

    it('SHOULD call onTabChange with conversionOccurred WHEN Conversion Occurred tab is clicked', () => {
      // given
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // when
      const conversionOccurredButton = screen.getByText('Occurred').closest('button')!;
      fireEvent.click(conversionOccurredButton);

      // then
      expect(mockOnTabChange).toHaveBeenCalledTimes(1);
      expect(mockOnTabChange).toHaveBeenCalledWith('conversionOccurred');
    });

    it('SHOULD call onTabChange with clickLog WHEN Click Log tab is clicked', () => {
      // given
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // when
      const clickLogButton = screen.getByText('Click').closest('button')!;
      fireEvent.click(clickLogButton);

      // then
      expect(mockOnTabChange).toHaveBeenCalledTimes(1);
      expect(mockOnTabChange).toHaveBeenCalledWith('clickLog');
    });

    it('SHOULD call onTabChange even when clicking the already active tab', () => {
      // given
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // when
      const activeButton = screen.getByText('Confirmed').closest('button')!;
      fireEvent.click(activeButton);

      // then
      expect(mockOnTabChange).toHaveBeenCalledTimes(1);
      expect(mockOnTabChange).toHaveBeenCalledWith('conversionConfirmed');
    });
  });

  describe('Count badges', () => {
    it('SHOULD display count badges WHEN counts are provided', () => {
      // given
      const counts = {
        conversionConfirmed: 5,
        conversionOccurred: 10,
        clickLog: 3,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('10')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('SHOULD display zero count WHEN count is 0', () => {
      // given
      const counts = {
        conversionConfirmed: 0,
        conversionOccurred: 0,
        clickLog: 0,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      const zeroBadges = screen.getAllByText('0');
      expect(zeroBadges).toHaveLength(3);
    });

    it('SHOULD show 99+ for counts greater than 99', () => {
      // given
      const counts = {
        conversionConfirmed: 100,
        conversionOccurred: 150,
        clickLog: 999,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      const maxBadges = screen.getAllByText('99+');
      expect(maxBadges).toHaveLength(3);
    });

    it('SHOULD show exact count for counts equal to 99', () => {
      // given
      const counts = {
        conversionConfirmed: 99,
        conversionOccurred: 50,
        clickLog: 1,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      expect(screen.getByText('99')).toBeInTheDocument();
      expect(screen.getByText('50')).toBeInTheDocument();
      expect(screen.getByText('1')).toBeInTheDocument();
    });

    it('SHOULD hide badges WHEN counts are not provided', () => {
      // given
      // No counts provided

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const badges = container.querySelectorAll('.rounded-full.ml-2');
      expect(badges).toHaveLength(0);
    });

    it('SHOULD hide badge for specific tab WHEN that count is undefined', () => {
      // given
      const counts = {
        conversionConfirmed: 5,
        // conversionOccurred is undefined
        clickLog: 3,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
      expect(screen.queryByText('10')).not.toBeInTheDocument();
    });

    it('SHOULD apply active badge styling for active tab badge', () => {
      // given
      const counts = {
        conversionConfirmed: 5,
        conversionOccurred: 10,
        clickLog: 3,
      };

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      const activeBadge = container.querySelector('.bg-white\\/20.text-white');
      expect(activeBadge).toBeInTheDocument();
      expect(activeBadge).toHaveTextContent('5');
    });

    it('SHOULD apply inactive badge styling for inactive tab badges', () => {
      // given
      const counts = {
        conversionConfirmed: 5,
        conversionOccurred: 10,
        clickLog: 3,
      };

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      const inactiveBadges = container.querySelectorAll('.bg-gray-300.text-gray-800');
      expect(inactiveBadges).toHaveLength(2);
    });
  });

  describe('Custom className', () => {
    it('SHOULD apply custom className WHEN provided', () => {
      // given
      const customClass = 'custom-tabs-class';

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          className={customClass}
        />
      );

      // then
      const tabsContainer = container.firstChild as HTMLElement;
      expect(tabsContainer).toHaveClass(customClass);
    });

    it('SHOULD merge custom className with default classes', () => {
      // given
      const customClass = 'my-custom-class';

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          className={customClass}
        />
      );

      // then
      const tabsContainer = container.firstChild as HTMLElement;
      expect(tabsContainer).toHaveClass('my-custom-class');
      expect(tabsContainer.className).toContain('flex');
      expect(tabsContainer.className).toContain('gap-4');
      expect(tabsContainer.className).toContain('items-center');
    });

    it('SHOULD work without custom className', () => {
      // given
      // No className provided

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const tabsContainer = container.firstChild as HTMLElement;
      expect(tabsContainer.className).toContain('flex');
      expect(tabsContainer.className).toContain('gap-4');
    });
  });

  describe('Tab switching updates active state', () => {
    it('SHOULD update active state styling WHEN switching from conversionConfirmed to clickLog', () => {
      // given
      const { rerender } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // Verify initial state
      const conversionConfirmedButton = screen.getByText('Confirmed').closest('button');
      expect(conversionConfirmedButton?.className).toContain('bg-black/80');

      // when
      rerender(
        <RefreshStatusTabs
          activeTab="clickLog"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const clickLogButton = screen.getByText('Click').closest('button');
      expect(clickLogButton?.className).toContain('bg-black/80');
      expect(clickLogButton?.className).toContain('text-white');

      const updatedConversionConfirmedButton = screen.getByText('Confirmed').closest('button');
      expect(updatedConversionConfirmedButton?.className).toContain('bg-gray-100');
      expect(updatedConversionConfirmedButton?.className).toContain('text-gray-700');
    });

    it('SHOULD update badge styling WHEN active tab changes', () => {
      // given
      const counts = {
        conversionConfirmed: 5,
        conversionOccurred: 10,
        clickLog: 3,
      };

      const { container, rerender } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // Verify initial badge styling
      let activeBadge = container.querySelector('.bg-white\\/20.text-white');
      expect(activeBadge).toHaveTextContent('5');

      // when
      rerender(
        <RefreshStatusTabs
          activeTab="conversionOccurred"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      activeBadge = container.querySelector('.bg-white\\/20.text-white');
      expect(activeBadge).toHaveTextContent('10');
    });
  });

  describe('Button base styles', () => {
    it('SHOULD apply correct base styles to all buttons', () => {
      // given
      // No setup required

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
        />
      );

      // then
      const buttons = screen.getAllByRole('button');
      buttons.forEach((button) => {
        expect(button.className).toContain('p-2');
        expect(button.className).toContain('px-3');
        expect(button.className).toContain('font-medium');
        expect(button.className).toContain('text-sm');
        expect(button.className).toContain('rounded-lg');
        expect(button.className).toContain('transition-colors');
      });
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle partial counts object', () => {
      // given
      const counts = {
        conversionConfirmed: 5,
        // conversionOccurred and clickLog are undefined
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      expect(screen.getByText('5')).toBeInTheDocument();
      // No other badges should be rendered
      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(4);
    });

    it('SHOULD handle empty counts object', () => {
      // given
      const counts = {};

      // when
      const { container } = render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      const badges = container.querySelectorAll('.rounded-full.ml-2');
      expect(badges).toHaveLength(0);
    });

    it('SHOULD handle boundary count of exactly 99', () => {
      // given
      const counts = {
        conversionConfirmed: 99,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      expect(screen.getByText('99')).toBeInTheDocument();
      expect(screen.queryByText('99+')).not.toBeInTheDocument();
    });

    it('SHOULD handle boundary count of exactly 100', () => {
      // given
      const counts = {
        conversionConfirmed: 100,
      };

      // when
      render(
        <RefreshStatusTabs
          activeTab="conversionConfirmed"
          onTabChange={mockOnTabChange}
          counts={counts}
        />
      );

      // then
      expect(screen.getByText('99+')).toBeInTheDocument();
      expect(screen.queryByText('100')).not.toBeInTheDocument();
    });
  });
});
