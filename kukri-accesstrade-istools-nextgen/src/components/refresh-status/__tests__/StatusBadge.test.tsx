/**
 * StatusBadge Tests
 * Testing status badge component for displaying refresh status with icons and colors
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../StatusBadge';
import { REFRESH_STATUS } from '../__tests__/fixtures/refresh-status.fixture';

describe('StatusBadge', () => {
  describe('Rendering for each status', () => {
    it('SHOULD render correctly with pending status WHEN status is pending', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge).toBeInTheDocument();
    });

    it('SHOULD render correctly with in-progress status WHEN status is in-progress', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.IN_PROGRESS} />);

      // then
      const badge = screen.getByText(/In Progress/);
      expect(badge).toBeInTheDocument();
    });

    it('SHOULD render correctly with done status WHEN status is done', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const badge = screen.getByText(/Done/);
      expect(badge).toBeInTheDocument();
    });
  });

  describe('Emoji/icon display for each status', () => {
    it('SHOULD display hourglass emoji WHEN status is pending', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge.textContent).toContain('\u23F3'); // Hourglass emoji
    });

    it('SHOULD display refresh emoji WHEN status is in-progress', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.IN_PROGRESS} />);

      // then
      const badge = screen.getByText(/In Progress/);
      expect(badge.textContent).toContain('\uD83D\uDD04'); // Refresh/arrows emoji
    });

    it('SHOULD display checkmark emoji WHEN status is done', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const badge = screen.getByText(/Done/);
      expect(badge.textContent).toContain('\u2705'); // Checkmark emoji
    });
  });

  describe('Color classes for each status', () => {
    it('SHOULD apply gray color classes WHEN status is pending', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge).toHaveClass('bg-gray-100');
      expect(badge).toHaveClass('text-gray-600');
    });

    it('SHOULD apply blue color classes WHEN status is in-progress', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.IN_PROGRESS} />);

      // then
      const badge = screen.getByText(/In Progress/);
      expect(badge).toHaveClass('bg-blue-100');
      expect(badge).toHaveClass('text-blue-600');
    });

    it('SHOULD apply green color classes WHEN status is done', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const badge = screen.getByText(/Done/);
      expect(badge).toHaveClass('bg-green-100');
      expect(badge).toHaveClass('text-green-600');
    });

    it('SHOULD apply base styling classes for all statuses', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge).toHaveClass('px-3');
      expect(badge).toHaveClass('py-1.5');
      expect(badge).toHaveClass('rounded');
    });
  });

  describe('Custom className handling', () => {
    it('SHOULD merge custom className with default classes WHEN className is provided', () => {
      // given
      const customClass = 'custom-class';

      // when
      render(
        <StatusBadge status={REFRESH_STATUS.DONE} className={customClass} />
      );

      // then
      const badge = screen.getByText(/Done/);
      expect(badge).toHaveClass(customClass);
      expect(badge).toHaveClass('bg-green-100');
      expect(badge).toHaveClass('text-green-600');
    });

    it('SHOULD accept multiple custom classes WHEN multiple classes are provided', () => {
      // given
      const customClasses = 'custom-class-1 custom-class-2 font-bold';

      // when
      render(
        <StatusBadge status={REFRESH_STATUS.PENDING} className={customClasses} />
      );

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge).toHaveClass('custom-class-1');
      expect(badge).toHaveClass('custom-class-2');
      expect(badge).toHaveClass('font-bold');
    });

    it('SHOULD render without custom className WHEN className is not provided', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.IN_PROGRESS} />);

      // then
      const badge = screen.getByText(/In Progress/);
      expect(badge).toBeInTheDocument();
      // Should still have base classes
      expect(badge).toHaveClass('bg-blue-100');
    });

    it('SHOULD handle undefined className WHEN className is explicitly undefined', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} className={undefined} />);

      // then
      const badge = screen.getByText(/Done/);
      expect(badge).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('SHOULD render as a span element for inline display', () => {
      // when
      const { container } = render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const spanElement = container.querySelector('span');
      expect(spanElement).toBeInTheDocument();
    });

    it('SHOULD have visible text content for screen readers WHEN status is pending', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      const badge = screen.getByText(/Pending/);
      expect(badge).toBeVisible();
    });

    it('SHOULD have visible text content for screen readers WHEN status is in-progress', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.IN_PROGRESS} />);

      // then
      const badge = screen.getByText(/In Progress/);
      expect(badge).toBeVisible();
    });

    it('SHOULD have visible text content for screen readers WHEN status is done', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const badge = screen.getByText(/Done/);
      expect(badge).toBeVisible();
    });

    it('SHOULD include both icon and label in text content for accessibility', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const badge = screen.getByText(/Done/);
      // The text content should include both the emoji icon and the label
      expect(badge.textContent).toMatch(/\s*Done/);
    });
  });

  describe('Content structure', () => {
    it('SHOULD display icon followed by label WHEN rendered', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      const badge = screen.getByText(/Pending/);
      const content = badge.textContent || '';

      // Icon should come before label (icon is at position 0, label follows)
      const iconPosition = content.indexOf('\u23F3');
      const labelPosition = content.indexOf('Pending');
      expect(iconPosition).toBeLessThan(labelPosition);
    });

    it('SHOULD have space between icon and label', () => {
      // when
      render(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then
      const badge = screen.getByText(/Done/);
      const content = badge.textContent || '';

      // Content should be "icon space label"
      expect(content).toMatch(/\u2705\s+Done/);
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle rapid re-renders with different statuses', () => {
      // given
      const { rerender } = render(<StatusBadge status={REFRESH_STATUS.PENDING} />);
      expect(screen.getByText(/Pending/)).toBeInTheDocument();

      // when - rapid status changes
      rerender(<StatusBadge status={REFRESH_STATUS.IN_PROGRESS} />);
      expect(screen.getByText(/In Progress/)).toBeInTheDocument();

      rerender(<StatusBadge status={REFRESH_STATUS.DONE} />);
      expect(screen.getByText(/Done/)).toBeInTheDocument();

      rerender(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // then
      expect(screen.getByText(/Pending/)).toBeInTheDocument();
    });

    it('SHOULD maintain correct styling after re-render', () => {
      // given
      const { rerender } = render(<StatusBadge status={REFRESH_STATUS.PENDING} />);

      // when
      rerender(<StatusBadge status={REFRESH_STATUS.DONE} />);

      // then - should have updated color classes
      const badge = screen.getByText(/Done/);
      expect(badge).toHaveClass('bg-green-100');
      expect(badge).toHaveClass('text-green-600');
      expect(badge).not.toHaveClass('bg-gray-100');
    });
  });
});
