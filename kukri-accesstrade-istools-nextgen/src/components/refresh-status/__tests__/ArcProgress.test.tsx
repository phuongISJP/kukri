/**
 * ArcProgress Tests
 *
 * Tests for the SVG arc progress indicator component.
 * Features tested:
 * - Percentage value rendering (0, 50, 100)
 * - Subtitle display and truncation
 * - Custom className application
 * - SVG structure and elements
 * - Edge cases (negative values, values > 100)
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { ArcProgress } from '../ArcProgress';
import {
  mockSummaryAllDone,
  mockSummaryAllPending,
  mockSummaryMixed,
  edgeCaseData,
} from './fixtures/refresh-status.fixture';

describe('ArcProgress', () => {
  describe('Percentage value rendering', () => {
    it('SHOULD render 0% correctly WHEN value is 0', () => {
      // given
      const value = mockSummaryAllPending.percentage; // 0

      // when
      render(<ArcProgress value={value} />);

      // then
      expect(screen.getByText('0%')).toBeInTheDocument();
    });

    it('SHOULD render 50% correctly WHEN value is 50', () => {
      // given
      const value = mockSummaryMixed.percentage; // 50

      // when
      render(<ArcProgress value={value} />);

      // then
      expect(screen.getByText('50%')).toBeInTheDocument();
    });

    it('SHOULD render 100% correctly WHEN value is 100', () => {
      // given
      const value = mockSummaryAllDone.percentage; // 100

      // when
      render(<ArcProgress value={value} />);

      // then
      expect(screen.getByText('100%')).toBeInTheDocument();
    });

    it('SHOULD render intermediate percentage correctly WHEN value is between 0 and 100', () => {
      // given
      const value = 58; // from mockRefreshStatusData.summary.percentage

      // when
      render(<ArcProgress value={value} />);

      // then
      expect(screen.getByText('58%')).toBeInTheDocument();
    });
  });

  describe('Subtitle rendering', () => {
    it('SHOULD render subtitle WHEN subtitle is provided', () => {
      // given
      const subtitle = 'Click Log';

      // when
      render(<ArcProgress value={50} subtitle={subtitle} />);

      // then
      expect(screen.getByText('Click Log')).toBeInTheDocument();
    });

    it('SHOULD render default subtitle "Done Items" WHEN subtitle is undefined', () => {
      // given / when
      render(<ArcProgress value={50} />);

      // then
      expect(screen.getByText('Done Items')).toBeInTheDocument();
    });

    it('SHOULD render default subtitle "Done Items" WHEN subtitle is null', () => {
      // given / when
      render(<ArcProgress value={50} subtitle={null as unknown as string} />);

      // then
      expect(screen.getByText('Done Items')).toBeInTheDocument();
    });

    it('SHOULD render default subtitle "Done Items" WHEN subtitle is empty string', () => {
      // given / when
      render(<ArcProgress value={50} subtitle="" />);

      // then
      expect(screen.getByText('Done Items')).toBeInTheDocument();
    });
  });

  describe('Subtitle truncation', () => {
    it('SHOULD NOT truncate subtitle WHEN length is exactly 14 characters', () => {
      // given
      const subtitle = '12345678901234'; // exactly 14 characters

      // when
      render(<ArcProgress value={50} subtitle={subtitle} />);

      // then
      expect(screen.getByText('12345678901234')).toBeInTheDocument();
    });

    it('SHOULD truncate subtitle WHEN length is greater than 14 characters', () => {
      // given
      const subtitle = '123456789012345'; // 15 characters

      // when
      render(<ArcProgress value={50} subtitle={subtitle} />);

      // then
      // Should truncate to first 12 characters + "..."
      expect(screen.getByText('123456789012...')).toBeInTheDocument();
    });

    it('SHOULD truncate long subtitle correctly WHEN subtitle is very long', () => {
      // given
      const subtitle = 'This is a very long subtitle that should be truncated';

      // when
      render(<ArcProgress value={50} subtitle={subtitle} />);

      // then
      // First 12 characters + "..."
      expect(screen.getByText('This is a ve...')).toBeInTheDocument();
    });

    it('SHOULD NOT truncate short subtitle WHEN length is less than 14 characters', () => {
      // given
      const subtitle = 'Short'; // 5 characters

      // when
      render(<ArcProgress value={50} subtitle={subtitle} />);

      // then
      expect(screen.getByText('Short')).toBeInTheDocument();
    });
  });

  describe('Custom className', () => {
    it('SHOULD apply custom className to SVG element WHEN className is provided', () => {
      // given
      const customClass = 'custom-arc-class';

      // when
      const { container } = render(
        <ArcProgress value={50} className={customClass} />
      );

      // then
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass(customClass);
    });

    it('SHOULD merge custom className with default classes WHEN className is provided', () => {
      // given
      const customClass = 'my-custom-class';

      // when
      const { container } = render(
        <ArcProgress value={50} className={customClass} />
      );

      // then
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('w-full');
      expect(svg).toHaveClass('h-full');
      expect(svg).toHaveClass('my-custom-class');
    });

    it('SHOULD render correctly without className WHEN className is undefined', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveClass('w-full');
      expect(svg).toHaveClass('h-full');
    });
  });

  describe('SVG structure', () => {
    it('SHOULD render SVG element with correct viewBox', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveAttribute('viewBox', '0 0 220 140');
    });

    it('SHOULD render defs element with diagonal pattern', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const defs = container.querySelector('defs');
      expect(defs).toBeInTheDocument();

      const pattern = container.querySelector('pattern#diagonal');
      expect(pattern).toBeInTheDocument();
      expect(pattern).toHaveAttribute('patternUnits', 'userSpaceOnUse');
      expect(pattern).toHaveAttribute('width', '6');
      expect(pattern).toHaveAttribute('height', '6');
    });

    it('SHOULD render background arc path element', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const paths = container.querySelectorAll('path');
      expect(paths.length).toBeGreaterThanOrEqual(2);

      // Background path uses the diagonal pattern
      const backgroundPath = paths[0];
      expect(backgroundPath).toHaveAttribute('stroke', 'url(#diagonal)');
      expect(backgroundPath).toHaveAttribute('fill', 'none');
      expect(backgroundPath).toHaveAttribute('stroke-linecap', 'round');
    });

    it('SHOULD render progress arc path element', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const paths = container.querySelectorAll('path');
      expect(paths.length).toBeGreaterThanOrEqual(2);

      // Progress path has green stroke
      const progressPath = paths[1];
      expect(progressPath).toHaveAttribute('stroke', '#1f7a4f');
      expect(progressPath).toHaveAttribute('fill', 'none');
      expect(progressPath).toHaveAttribute('stroke-linecap', 'round');
    });

    it('SHOULD render text elements for percentage and subtitle', () => {
      // given / when
      const { container } = render(
        <ArcProgress value={75} subtitle="Test Subtitle" />
      );

      // then
      const textElements = container.querySelectorAll('text');
      expect(textElements.length).toBe(2);

      // First text is percentage
      expect(textElements[0]).toHaveAttribute('x', '110');
      expect(textElements[0]).toHaveAttribute('y', '95');
      expect(textElements[0]).toHaveAttribute('text-anchor', 'middle');
      expect(textElements[0]).toHaveTextContent('75%');

      // Second text is subtitle
      expect(textElements[1]).toHaveAttribute('x', '110');
      expect(textElements[1]).toHaveAttribute('y', '115');
      expect(textElements[1]).toHaveAttribute('text-anchor', 'middle');
      expect(textElements[1]).toHaveTextContent('Test Subtitle');
    });
  });

  describe('Arc progress calculation', () => {
    it('SHOULD have zero progress offset WHEN value is 100', () => {
      // given
      const value = 100;

      // when
      const { container } = render(<ArcProgress value={value} />);

      // then
      const progressPath = container.querySelectorAll('path')[1];
      // At 100%, stroke-dashoffset should be 0 (full arc visible)
      // circumference = Math.PI * 90 = ~282.74
      // offset = circumference - (100/100 * circumference) = 0
      expect(progressPath).toHaveAttribute('stroke-dashoffset', '0');
    });

    it('SHOULD have full circumference offset WHEN value is 0', () => {
      // given
      const value = 0;

      // when
      const { container } = render(<ArcProgress value={value} />);

      // then
      const progressPath = container.querySelectorAll('path')[1];
      // At 0%, stroke-dashoffset equals circumference (no arc visible)
      const circumference = Math.PI * 90;
      expect(progressPath).toHaveAttribute(
        'stroke-dashoffset',
        String(circumference)
      );
    });

    it('SHOULD have correct offset WHEN value is 50', () => {
      // given
      const value = 50;

      // when
      const { container } = render(<ArcProgress value={value} />);

      // then
      const progressPath = container.querySelectorAll('path')[1];
      const circumference = Math.PI * 90;
      const expectedOffset = circumference - 0.5 * circumference;
      expect(progressPath).toHaveAttribute(
        'stroke-dashoffset',
        String(expectedOffset)
      );
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle negative values WHEN value is negative', () => {
      // given
      const value = -10;

      // when
      const { container } = render(<ArcProgress value={value} />);

      // then
      // Should still render, displaying the negative value
      expect(screen.getByText('-10%')).toBeInTheDocument();

      // The SVG should still render
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('SHOULD handle values greater than 100 WHEN value exceeds 100', () => {
      // given
      const value = 150;

      // when
      const { container } = render(<ArcProgress value={value} />);

      // then
      // Should still render, displaying the value
      expect(screen.getByText('150%')).toBeInTheDocument();

      // The SVG should still render
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('SHOULD handle decimal values WHEN value has decimals', () => {
      // given
      const value = 33.33;

      // when
      render(<ArcProgress value={value} />);

      // then
      expect(screen.getByText('33.33%')).toBeInTheDocument();
    });

    it('SHOULD handle 0% from edge case fixture data', () => {
      // given
      const { summary } = edgeCaseData.zeroPercent;

      // when
      render(<ArcProgress value={summary.percentage} />);

      // then
      expect(screen.getByText('0%')).toBeInTheDocument();
    });

    it('SHOULD handle 100% from edge case fixture data', () => {
      // given
      const { summary } = edgeCaseData.hundredPercent;

      // when
      render(<ArcProgress value={summary.percentage} />);

      // then
      expect(screen.getByText('100%')).toBeInTheDocument();
    });
  });

  describe('Accessibility and styling', () => {
    it('SHOULD have correct text styling for percentage', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const percentageText = container.querySelectorAll('text')[0];
      expect(percentageText).toHaveClass('fill-foreground');
      expect(percentageText).toHaveClass('text-3xl');
      expect(percentageText).toHaveClass('font-bold');
    });

    it('SHOULD have correct text styling for subtitle', () => {
      // given / when
      const { container } = render(
        <ArcProgress value={50} subtitle="Test" />
      );

      // then
      const subtitleText = container.querySelectorAll('text')[1];
      expect(subtitleText).toHaveClass('fill-muted-foreground');
      expect(subtitleText).toHaveClass('text-xs');
    });

    it('SHOULD render with correct stroke width', () => {
      // given / when
      const { container } = render(<ArcProgress value={50} />);

      // then
      const paths = container.querySelectorAll('path');
      paths.forEach((path) => {
        expect(path).toHaveAttribute('stroke-width', '22');
      });
    });
  });
});
