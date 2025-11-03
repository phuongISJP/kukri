/**
 * Badge Tests
 * Tests badge component with variants and styling options
 */

import React from 'react';
import {render} from '@testing-library/react';
import {Badge, badgeVariants} from '../../badge';

describe('Badge', () => {
  describe('Basic rendering', () => {
    it('SHOULD render badge with text content WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(<Badge>Test Badge</Badge>);

      expect(getByText('Test Badge')).toBeInTheDocument();
    });

    it('SHOULD render as div element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge>Badge</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.tagName).toBe('DIV');
    });

    it('SHOULD render children correctly WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { getByText

      // then
      // Add assertions here
     } = render(
        <Badge>
          <span>Complex</span> Badge
        </Badge>
      );

      expect(getByText(/Complex/)).toBeInTheDocument();
      expect(getByText(/Badge/)).toBeInTheDocument();
    });
  });

  describe('Variant prop', () => {
    it('SHOULD apply default variant WHEN variant is not specified WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge>Default</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('bg-primary');
      expect(badge.className).toContain('text-primary-foreground');
    });

    it('SHOULD apply default variant WHEN variant is explicitly default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge variant="default">Default</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('bg-primary');
      expect(badge.className).toContain('text-primary-foreground');
    });

    it('SHOULD apply secondary variant WHEN variant is secondary WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge variant="secondary">Secondary</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('bg-secondary');
      expect(badge.className).toContain('text-secondary-foreground');
    });

    it('SHOULD apply destructive variant WHEN variant is destructive WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge variant="destructive">Destructive</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('bg-destructive');
      expect(badge.className).toContain('text-destructive-foreground');
    });

    it('SHOULD apply outline variant WHEN variant is outline WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge variant="outline">Outline</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('text-foreground');
    });
  });

  describe('Custom className', () => {
    it('SHOULD accept and merge custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Badge className="custom-badge-class">Badge</Badge>
      );

      const badge = container.firstChild as HTMLElement;
      expect(badge).toHaveClass('custom-badge-class');

      expect(badge.className).toContain('inline-flex');
    });

    it('SHOULD merge multiple custom classes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Badge className="class-one class-two">Badge</Badge>
      );

      const badge = container.firstChild as HTMLElement;
      expect(badge).toHaveClass('class-one', 'class-two');
    });
  });

  describe('HTML attributes', () => {
    it('SHOULD accept and apply standard div props WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Badge data-testid="test-badge" role="status">
          Badge
        </Badge>
      );

      const badge = container.firstChild as HTMLElement;
      expect(badge).toHaveAttribute('data-testid', 'test-badge');
      expect(badge).toHaveAttribute('role', 'status');
    });

    it('SHOULD accept onClick handler WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const handleClick = jest.fn();
      const { getByText

      // then
      // Add assertions here
     } = render(
        <Badge onClick={handleClick}>Clickable</Badge>
      );

      const badge = getByText('Clickable');
      badge.click();

      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Badge styles', () => {
    it('SHOULD apply base badge styles WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Badge>Styled</Badge>);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('inline-flex');
      expect(badge.className).toContain('items-center');
      expect(badge.className).toContain('rounded-md');
      expect(badge.className).toContain('border');
      expect(badge.className).toContain('px-2.5');
      expect(badge.className).toContain('py-0.5');
      expect(badge.className).toContain('text-xs');
      expect(badge.className).toContain('font-semibold');
    });
  });

  describe('badgeVariants function', () => {
    it('SHOULD generate correct classes for default variant WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const classes = badgeVariants({ variant: 'default'

      // then
      // Add assertions here
     });

      expect(classes).toContain('bg-primary');
      expect(classes).toContain('text-primary-foreground');
    });

    it('SHOULD generate correct classes for secondary variant WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const classes = badgeVariants({ variant: 'secondary'

      // then
      // Add assertions here
     });

      expect(classes).toContain('bg-secondary');
      expect(classes).toContain('text-secondary-foreground');
    });

    it('SHOULD generate correct classes for destructive variant WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const classes = badgeVariants({ variant: 'destructive'

      // then
      // Add assertions here
     });

      expect(classes).toContain('bg-destructive');
      expect(classes).toContain('text-destructive-foreground');
    });

    it('SHOULD generate correct classes for outline variant WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const classes = badgeVariants({ variant: 'outline'

      // then
      // Add assertions here
     });

      expect(classes).toContain('text-foreground');
    });

    it('SHOULD use default variant WHEN no variant specified WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const classes = badgeVariants();


      // then
      expect(classes).toContain('bg-primary');
    
    });
  });
});
