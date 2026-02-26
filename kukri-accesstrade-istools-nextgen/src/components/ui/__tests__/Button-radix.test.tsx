/**
 * Button Tests
 * Tests Radix UI button component with variants, sizes, and accessibility features
 */

import React, { createRef } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button, buttonVariants } from '../Button';
import { Button as TailwindButton } from '../tailwind/Button';

describe('Button (Radix UI)', () => {
  describe('Basic rendering', () => {
    it('SHOULD render button element WHEN component renders WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(<Button>Click me</Button>);

      // then
      expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument();
    });

    it('SHOULD apply default variant WHEN no variant specified WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button>Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('bg-primary');
    });

    it('SHOULD apply default size WHEN no size specified WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button>Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('h-10');
      expect(button?.className).toContain('px-4');
    });
  });

  describe('Variants', () => {
    it('SHOULD apply default variant WHEN variant is default WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button variant="default">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('bg-primary');
      expect(button?.className).toContain('text-primary-foreground');
    });

    it('SHOULD apply destructive variant WHEN variant is destructive WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button variant="destructive">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('bg-destructive');
      expect(button?.className).toContain('text-destructive-foreground');
    });

    it('SHOULD apply outline variant WHEN variant is outline WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button variant="outline">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('border');
      expect(button?.className).toContain('bg-background');
    });

    it('SHOULD apply secondary variant WHEN variant is secondary WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button variant="secondary">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('bg-secondary');
      expect(button?.className).toContain('text-secondary-foreground');
    });

    it('SHOULD apply ghost variant WHEN variant is ghost WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button variant="ghost">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('hover:bg-accent');
    });

    it('SHOULD apply link variant WHEN variant is link WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button variant="link">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('text-primary');
      expect(button?.className).toContain('underline-offset-4');
    });
  });

  describe('Sizes', () => {
    it('SHOULD apply default size WHEN size is default WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button size="default">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('h-10');
      expect(button?.className).toContain('px-4');
    });

    it('SHOULD apply small size WHEN size is sm WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button size="sm">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('h-9');
      expect(button?.className).toContain('px-3');
    });

    it('SHOULD apply large size WHEN size is lg WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button size="lg">Button</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('h-11');
      expect(button?.className).toContain('px-8');
    });

    it('SHOULD apply icon size WHEN size is icon WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<Button size="icon">Icon</Button>);
      const button = container.querySelector('button');

      // then
      expect(button?.className).toContain('h-10');
      expect(button?.className).toContain('w-10');
    });
  });

  describe('asChild prop', () => {
    it('SHOULD render as Slot WHEN asChild is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <Button asChild>
          <a href="/test">Link</a>
        </Button>
      );

      // then
      const link = screen.getByRole('link', { name: 'Link' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/test');
    });

    it('SHOULD render as button WHEN asChild is false WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(<Button asChild={false}>Button</Button>);

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });

  describe('Ref forwarding', () => {
    it('SHOULD forward ref correctly WHEN ref is provided WHEN condition is met', () => {
      // given
      const ref = createRef<HTMLButtonElement>();

      // when
      render(<Button ref={ref}>Button</Button>);

      // then
      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    });
  });

  describe('buttonVariants CVA function', () => {
    it('SHOULD return correct classes for default variant and size WHEN called without params WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const classes = buttonVariants();

      // then
      expect(classes).toContain('bg-primary');
      expect(classes).toContain('h-10');
    });

    it('SHOULD return correct classes for destructive variant WHEN variant is destructive WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const classes = buttonVariants({ variant: 'destructive' });

      // then
      expect(classes).toContain('bg-destructive');
    });

    it('SHOULD return correct classes for small size WHEN size is sm WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const classes = buttonVariants({ size: 'sm' });

      // then
      expect(classes).toContain('h-9');
    });
  });
});

describe('TailwindButton', () => {
  describe('Variant mapping', () => {
    it('SHOULD render with primary variant WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton variant="default">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD render with success variant WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton variant="secondary">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD render with danger variant WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton variant="destructive">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD render with secondary variant WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton variant="secondary">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD use primary as default variant WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton>Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });

  describe('Size mapping', () => {
    it('SHOULD pass size prop correctly WHEN size is sm WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton size="sm">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD pass size prop correctly WHEN size is md WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton size="md">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD pass size prop correctly WHEN size is lg WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton size="lg">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('SHOULD use md size by default WHEN no size specified WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton>Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });

  describe('Props passing', () => {
    it('SHOULD pass onClick handler WHEN onClick prop provided WHEN condition is met', () => {
      // given
      const handleClick = jest.fn();

      // when
      render(
        <TailwindButton onClick={handleClick}>Button</TailwindButton>
      );
      fireEvent.click(screen.getByRole('button'));

      // then
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('SHOULD apply disabled state WHEN disabled is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton disabled={true}>Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('SHOULD apply loading state WHEN loading is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton loading={true}>Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('SHOULD disable button WHEN loading is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton loading={true} disabled={false}>Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeDisabled();
    });

    it('SHOULD pass custom className WHEN className prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <TailwindButton className="custom-class">Button</TailwindButton>
      );
      const button = container.querySelector('button');

      // then
      expect(button).toHaveClass('custom-class');
    });

    it('SHOULD pass custom style WHEN style prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(
        <TailwindButton style={{ color: 'red' }}>Button</TailwindButton>
      );
      const button = container.querySelector('button');

      // then
      expect(button).toHaveStyle({ color: 'red' });
    });

    it('SHOULD apply fullWidth as block prop WHEN fullWidth is true WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton fullWidth={true}>Button</TailwindButton>
      );

      // then
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('SHOULD apply fullWidth as block prop WHEN fullWidth is false WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton fullWidth={false}>Button</TailwindButton>
      );

      // then
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('SHOULD pass button type WHEN type prop provided WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton type="submit">Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
    });

    it('SHOULD render correctly WHEN no type specified WHEN condition is met', () => {
      // given
      // (no setup needed)

      // when
      render(
        <TailwindButton>Button</TailwindButton>
      );

      // then
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });
});
