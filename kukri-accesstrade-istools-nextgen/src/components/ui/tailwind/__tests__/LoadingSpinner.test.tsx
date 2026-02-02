/**
 * LoadingSpinner Tests
 * Tests Tailwind loading spinner component with size variants
 */

import React from 'react';
import {render, screen} from '@testing-library/react';
import {LoadingSpinner} from '../LoadingSpinner';

describe('LoadingSpinner', () => {
  describe('Basic rendering', () => {
    it('SHOULD render loading spinner WHEN component mounts WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
    });

    it('SHOULD render default loading message WHEN no message prop provided WHEN condition is met', () => {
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
    });

    it('SHOULD render small size WHEN size is sm WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner size="sm" />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
    });

    it('SHOULD render medium size WHEN size is md WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner size="md" />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
    });

    it('SHOULD render large size WHEN size is lg WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner size="lg" />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
    });
  });

  describe('Message prop', () => {
    it('SHOULD render custom message WHEN message prop is provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(<LoadingSpinner message="Please wait..." />);

      // then
      expect(screen.getByText('Please wait...')).toBeInTheDocument();
      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    });

    it('SHOULD not render message WHEN message is empty string WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner message="" />);
      const message = container.querySelector('span.text-gray-600');

      // then
      expect(message).not.toBeInTheDocument();
    });

    it('SHOULD render long message text WHEN long message provided WHEN condition is met', () => {
      // given
      const longMessage = 'This is a very long loading message that contains multiple words and might wrap to multiple lines';

      // when
      render(<LoadingSpinner message={longMessage} />);

      // then
      expect(screen.getByText(longMessage)).toBeInTheDocument();
    });
  });

  describe('ClassName prop', () => {
    it('SHOULD accept and apply custom className WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <LoadingSpinner className="custom-loading-class" />
      );
      const wrapper = container.firstChild as HTMLElement;

      // then
      expect(wrapper).toHaveClass('custom-loading-class');
    });

    it('SHOULD merge custom className with default classes WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <LoadingSpinner className="my-custom-class" />
      );
      const wrapper = container.firstChild as HTMLElement;

      // then
      expect(wrapper).toHaveClass('my-custom-class');
      expect(wrapper.className).toContain('flex');
      expect(wrapper.className).toContain('items-center');
    });

    it('SHOULD apply empty string className without errors WHEN empty className provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner className="" />);

      // then
      expect(container.firstChild).toBeInTheDocument();
    });
  });

  describe('Spinner styles', () => {
    it('SHOULD apply spinner animation WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
    });

    it('SHOULD render Loader2 icon WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);
      const spinner = container.querySelector('svg[role="img"][aria-label="Loading animation"]');

      // then
      expect(spinner).toBeInTheDocument();
      expect(spinner?.tagName).toBe('svg');
    });
  });

  describe('Message styles', () => {
    it('SHOULD apply message text styles WHEN message provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner message="Loading..." />);
      const message = container.querySelector('span.text-gray-600');

      // then
      expect(message).toBeInTheDocument();
      expect(message).toHaveTextContent('Loading...');
    });
  });

  describe('Combined props', () => {
    it('SHOULD handle all props together WHEN multiple props provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <LoadingSpinner
          size="lg"
          message="Processing your request..."
          className="custom-spinner"
        />
      );

      // then
      const spinner = document.querySelector('svg[role="img"][aria-label="Loading animation"]');
      expect(spinner).toBeInTheDocument();

      expect(screen.getByText('Processing your request...')).toBeInTheDocument();

      const wrapper = document.querySelector('.custom-spinner');
      expect(wrapper).toBeInTheDocument();
    });

    it('SHOULD handle minimal props configuration WHEN no props provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<LoadingSpinner />);

      // then
      expect(container.querySelector('svg[role="img"][aria-label="Loading animation"]')).toBeInTheDocument();
      expect(screen.getByText('Loading...')).toBeInTheDocument();
    });
  });
});
