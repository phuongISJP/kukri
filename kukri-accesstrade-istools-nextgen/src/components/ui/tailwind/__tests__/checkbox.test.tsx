/**
 * Checkbox Tests
 * Tests checkbox component with checked states and event handling
 */

import React, {createRef} from 'react';
import {fireEvent, render} from '@testing-library/react';
import {Checkbox} from '../../checkbox';

describe('Checkbox', () => {
  describe('Basic rendering', () => {
    it('SHOULD render checkbox component WHEN component mounts WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toBeInTheDocument();
    });

    it('SHOULD render with unchecked state by default WHEN no checked prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toHaveAttribute('data-state', 'unchecked');
    });

    it('SHOULD render with checked state WHEN checked prop is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox checked />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toHaveAttribute('data-state', 'checked');
    });
  });

  describe('User interactions', () => {
    it('SHOULD call onCheckedChange WHEN checkbox is clicked WHEN condition is met', () => {
      // given
      const handleChange = jest.fn();

      // when
      const { container } = render(
        <Checkbox onCheckedChange={handleChange} />
      );
      const checkbox = container.querySelector('button[role="checkbox"]') as HTMLElement;
      fireEvent.click(checkbox);

      // then
      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('SHOULD toggle state WHEN clicked multiple times WHEN condition is met', () => {
      // given
      const handleChange = jest.fn();

      // when
      const { container } = render(
        <Checkbox onCheckedChange={handleChange} />
      );
      const checkbox = container.querySelector('button[role="checkbox"]') as HTMLElement;
      fireEvent.click(checkbox);

      // then
      expect(handleChange).toHaveBeenLastCalledWith(true);

      // when (second click)
      fireEvent.click(checkbox);

      // then
      expect(handleChange).toHaveBeenLastCalledWith(false);
    });
  });

  describe('Disabled state', () => {
    it('SHOULD apply disabled styles WHEN disabled prop is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox disabled />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toBeDisabled();
      expect(checkbox?.className).toContain('disabled:cursor-not-allowed');
      expect(checkbox?.className).toContain('disabled:opacity-50');
    });

    it('SHOULD not call onCheckedChange WHEN disabled and clicked WHEN condition is met', () => {
      // given
      const handleChange = jest.fn();

      // when
      const { container } = render(
        <Checkbox disabled onCheckedChange={handleChange} />
      );
      const checkbox = container.querySelector('button[role="checkbox"]') as HTMLElement;
      fireEvent.click(checkbox);

      // then
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Custom className', () => {
    it('SHOULD accept and apply custom className WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <Checkbox className="custom-checkbox-class" />
      );
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toHaveClass('custom-checkbox-class');
    });

    it('SHOULD merge custom className with default classes WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <Checkbox className="custom-class" />
      );
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toHaveClass('custom-class');
      expect(checkbox?.className).toContain('h-4');
      expect(checkbox?.className).toContain('w-4');
    });
  });

  describe('Ref forwarding', () => {
    it('SHOULD forward ref correctly WHEN ref is provided WHEN condition is met', () => {
      // given
      const ref = createRef<HTMLButtonElement>();

      // when
      render(<Checkbox ref={ref} />);

      // then
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current?.getAttribute('role')).toBe('checkbox');
    });

    it('SHOULD allow ref access to DOM methods WHEN ref is provided WHEN condition is met', () => {
      // given
      const ref = createRef<HTMLButtonElement>();

      // when
      render(<Checkbox ref={ref} />);

      // then
      expect(ref.current?.click).toBeDefined();
      expect(ref.current?.focus).toBeDefined();
    });
  });

  describe('Display name', () => {
    it('SHOULD have correct displayName WHEN checking component properties WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const displayName = Checkbox.displayName;

      // then
      expect(displayName).toBe('Checkbox');
    });
  });

  describe('Checkbox indicator', () => {
    it('SHOULD render check icon WHEN checked WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox checked />);
      const indicator = container.querySelector('svg');

      // then
      expect(indicator).toBeInTheDocument();
    });

    it('SHOULD render indicator element in checked state WHEN checked prop is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox checked />);
      const indicator = container.querySelector('[class*="flex items-center justify-center"]');

      // then
      expect(indicator).toBeInTheDocument();
    });
  });

  describe('Styles and classes', () => {
    it('SHOULD apply base checkbox styles WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox?.className).toContain('h-4');
      expect(checkbox?.className).toContain('w-4');
      expect(checkbox?.className).toContain('shrink-0');
      expect(checkbox?.className).toContain('rounded-sm');
      expect(checkbox?.className).toContain('border');
      expect(checkbox?.className).toContain('border-primary');
    });

    it('SHOULD apply focus styles WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox?.className).toContain('focus-visible:outline-none');
      expect(checkbox?.className).toContain('focus-visible:ring-2');
      expect(checkbox?.className).toContain('focus-visible:ring-ring');
      expect(checkbox?.className).toContain('focus-visible:ring-offset-2');
    });

    it('SHOULD apply checked state styles WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox />);
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox?.className).toContain('data-[state=checked]:bg-primary');
      expect(checkbox?.className).toContain('data-[state=checked]:text-primary-foreground');
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have correct role attribute WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Checkbox />);
      const checkbox = container.querySelector('[role="checkbox"]');

      // then
      expect(checkbox).toBeInTheDocument();
    });

    it('SHOULD accept aria-label WHEN aria-label prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <Checkbox aria-label="Accept terms" />
      );
      const checkbox = container.querySelector('button[role="checkbox"]');

      // then
      expect(checkbox).toHaveAttribute('aria-label', 'Accept terms');
    });
  });
});
