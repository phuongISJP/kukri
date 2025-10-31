/**
 * Switch Tests
 * Tests switch component with toggle functionality and accessibility
 */

import React, {createRef} from 'react';
import {fireEvent, render} from '@testing-library/react';
import {Switch} from '../../switch';

describe('Switch', () => {
  describe('Basic rendering', () => {
    it('SHOULD render switch component WHEN rendered without props WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toBeInTheDocument();
    });

    it('SHOULD render with unchecked state by default WHEN no checked prop is provided WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toHaveAttribute('data-state', 'unchecked');
      expect(switchElement).toHaveAttribute('aria-checked', 'false');
    });

    it('SHOULD render with checked state WHEN checked prop is true WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch checked />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toHaveAttribute('data-state', 'checked');
      expect(switchElement).toHaveAttribute('aria-checked', 'true');
    });

    it('SHOULD render thumb element WHEN component is rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const thumb = container.querySelector('[class*="transition-transform"]');
      expect(thumb).toBeInTheDocument();
    });
  });

  describe('User interactions', () => {
    it('SHOULD call onCheckedChange WHEN switch is clicked WHEN condition is met', () => {
      // given
      const handleChange = jest.fn();
      const { container } = render(
        <Switch onCheckedChange={handleChange} />
      );
      const switchElement = container.querySelector('button[role="switch"]') as HTMLElement;

      // when
      fireEvent.click(switchElement);

      // then
      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it('SHOULD toggle state WHEN clicked multiple times WHEN condition is met', () => {
      // given
      const handleChange = jest.fn();
      const { container } = render(
        <Switch onCheckedChange={handleChange} />
      );
      const switchElement = container.querySelector('button[role="switch"]') as HTMLElement;

      // when
      fireEvent.click(switchElement);

      // then
      expect(handleChange).toHaveBeenLastCalledWith(true);

      // when
      fireEvent.click(switchElement);

      // then
      expect(handleChange).toHaveBeenLastCalledWith(false);
    });
  });

  describe('Disabled state', () => {
    it('SHOULD apply disabled attribute WHEN disabled prop is true WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch disabled />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toBeDisabled();
    });

    it('SHOULD apply disabled styles WHEN disabled prop is provided WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch disabled />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement?.className).toContain('disabled:cursor-not-allowed');
      expect(switchElement?.className).toContain('disabled:opacity-50');
    });

    it('SHOULD not call onCheckedChange WHEN disabled and clicked WHEN condition is met', () => {
      // given
      const handleChange = jest.fn();
      const { container } = render(
        <Switch disabled onCheckedChange={handleChange} />
      );
      const switchElement = container.querySelector('button[role="switch"]') as HTMLElement;

      // when
      fireEvent.click(switchElement);

      // then
      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe('Custom className', () => {
    it('SHOULD accept and apply custom className WHEN className prop is provided WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(
        <Switch className="custom-switch-class" />
      );

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toHaveClass('custom-switch-class');
    });

    it('SHOULD merge custom className with default classes WHEN className is provided WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(
        <Switch className="custom-class" />
      );

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toHaveClass('custom-class');
      expect(switchElement?.className).toContain('h-6');
      expect(switchElement?.className).toContain('w-11');
    });
  });

  describe('Ref forwarding', () => {
    it('SHOULD forward ref correctly WHEN ref is provided WHEN condition is met', () => {
      // given
      const ref = createRef<HTMLButtonElement>();

      // when
      render(<Switch ref={ref} />);

      // then
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current?.getAttribute('role')).toBe('switch');
    });

    it('SHOULD allow ref access to DOM methods WHEN ref is attached WHEN condition is met', () => {
      // given
      const ref = createRef<HTMLButtonElement>();

      // when
      render(<Switch ref={ref} />);

      // then
      expect(ref.current?.click).toBeDefined();
      expect(ref.current?.focus).toBeDefined();
      expect(ref.current?.blur).toBeDefined();
    });
  });

  describe('Display name', () => {
    it('SHOULD have correct displayName from Radix WHEN component is defined WHEN condition is met', () => {
      // given
      // No setup required

      // when
      // Component is already defined

      // then
      expect(Switch.displayName).toBe('Switch');
    });
  });

  describe('Styles and classes', () => {
    it('SHOULD apply base switch styles WHEN component is rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement?.className).toContain('peer');
      expect(switchElement?.className).toContain('inline-flex');
      expect(switchElement?.className).toContain('h-6');
      expect(switchElement?.className).toContain('w-11');
      expect(switchElement?.className).toContain('shrink-0');
      expect(switchElement?.className).toContain('cursor-pointer');
      expect(switchElement?.className).toContain('rounded-full');
      expect(switchElement?.className).toContain('border-2');
    });

    it('SHOULD apply checked state background color WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement?.className).toContain('data-[state=checked]:bg-primary');
    });

    it('SHOULD apply unchecked state background color WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement?.className).toContain('data-[state=unchecked]:bg-input');
    });

    it('SHOULD apply focus visible styles WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement?.className).toContain('focus-visible:outline-none');
      expect(switchElement?.className).toContain('focus-visible:ring-2');
      expect(switchElement?.className).toContain('focus-visible:ring-ring');
      expect(switchElement?.className).toContain('focus-visible:ring-offset-2');
    });

    it('SHOULD apply thumb translation styles WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const thumb = container.querySelector('[class*="transition-transform"]');
      expect(thumb?.className).toContain('data-[state=checked]:translate-x-5');
      expect(thumb?.className).toContain('data-[state=unchecked]:translate-x-0');
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have correct role attribute WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('[role="switch"]');
      expect(switchElement).toBeInTheDocument();
    });

    it('SHOULD have aria-checked attribute WHEN rendered WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(<Switch />);

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toHaveAttribute('aria-checked');
    });

    it('SHOULD accept aria-label WHEN aria-label prop is provided WHEN condition is met', () => {
      // given
      // No setup required

      // when
      const { container } = render(
        <Switch aria-label="Enable notifications" />
      );

      // then
      const switchElement = container.querySelector('button[role="switch"]');
      expect(switchElement).toHaveAttribute('aria-label', 'Enable notifications');
    });
  });
});
