/**
 * LoadingSpinner Tests
 * Tests loading spinner component with different sizes and loading states
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import LoadingSpinner from '../LoadingSpinner';

describe('LoadingSpinner (UI)', () => {
  describe('Basic rendering', () => {
    it('SHOULD render spinner element WHEN component mounts WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
    });

    it('SHOULD render default message WHEN no message prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(<LoadingSpinner />);

      // then
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('SHOULD render with flex container WHEN component mounts WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);
      const wrapper = container.firstChild as HTMLElement;

      // then
      expect(wrapper.className).toContain('flex');
      expect(wrapper.className).toContain('flex-col');
      expect(wrapper.className).toContain('items-center');
      expect(wrapper.className).toContain('justify-center');
    });
  });

  describe('Size prop', () => {
    it('SHOULD render medium size by default WHEN no size prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
      expect(spinner?.getAttribute('width')).toBe('24');
      expect(spinner?.getAttribute('height')).toBe('24');
    });

    it('SHOULD render small size WHEN size is sm WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner size="sm" />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
      expect(spinner?.getAttribute('width')).toBe('16');
      expect(spinner?.getAttribute('height')).toBe('16');
    });

    it('SHOULD render large size WHEN size is lg WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner size="lg" />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
      expect(spinner?.getAttribute('width')).toBe('32');
      expect(spinner?.getAttribute('height')).toBe('32');
    });
  });

  describe('Message prop', () => {
    it('SHOULD render custom message WHEN provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(<LoadingSpinner message="Please wait..." />);

      // then
      expect(screen.getByText('Please wait...')).toBeInTheDocument();
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    it('SHOULD not render message element WHEN message is empty string WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner message="" />);
      const message = container.querySelector('p');

      // then
      expect(message).not.toBeInTheDocument();
    });
  });

  describe('ClassName prop', () => {
    it('SHOULD apply custom className WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner className="custom-class" />);
      const wrapper = container.firstChild as HTMLElement;

      // then
      expect(wrapper).toHaveClass('custom-class');
    });

    it('SHOULD merge custom className with defaults WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner className="my-spinner" />);
      const wrapper = container.firstChild as HTMLElement;

      // then
      expect(wrapper).toHaveClass('my-spinner');
      expect(wrapper.className).toContain('flex');
    });
  });
});
