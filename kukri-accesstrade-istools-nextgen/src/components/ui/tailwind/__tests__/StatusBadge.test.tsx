/**
 * StatusBadge Tests
 * Tests status badge component with different status types and styling
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from '../StatusBadge';

describe('StatusBadge', () => {
  describe('Status variants', () => {
    it('SHOULD render ACTIVATED status with green styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" />);

      expect(screen.getByText('Activated')).toBeInTheDocument();
      const badge = container.querySelector('.bg-green-100');
      expect(badge).toBeInTheDocument();
      expect(badge?.className).toContain('text-green-800');
      expect(badge?.className).toContain('border-green-200');
    });

    it('SHOULD render NOT_ACTIVATED status with yellow styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="NOT_ACTIVATED" />);

      expect(screen.getByText('Not Activated')).toBeInTheDocument();
      const badge = container.querySelector('.bg-yellow-100');
      expect(badge).toBeInTheDocument();
      expect(badge?.className).toContain('text-yellow-800');
    });

    it('SHOULD render DENIED status with red styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="DENIED" />);

      expect(screen.getByText('Denied')).toBeInTheDocument();
      const badge = container.querySelector('.bg-red-100');
      expect(badge).toBeInTheDocument();
      expect(badge?.className).toContain('text-red-800');
    });

    it('SHOULD default to NOT_ACTIVATED for invalid status WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status={'INVALID' as any} />);

      expect(screen.getByText('Not Activated')).toBeInTheDocument();
      const badge = container.querySelector('.bg-yellow-100');
      expect(badge).toBeInTheDocument();
    });
  });

  describe('Status indicator dots', () => {
    it('SHOULD render green dot for ACTIVATED WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" />);

      const dot = container.querySelector('.bg-green-500');
      expect(dot).toBeInTheDocument();
      expect(dot?.className).toContain('rounded-full');
    });

    it('SHOULD render yellow dot for NOT_ACTIVATED WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="NOT_ACTIVATED" />);

      const dot = container.querySelector('.bg-yellow-500');
      expect(dot).toBeInTheDocument();
    });

    it('SHOULD render red dot for DENIED WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="DENIED" />);

      const dot = container.querySelector('.bg-red-500');
      expect(dot).toBeInTheDocument();
    });
  });

  describe('Size variants', () => {
    it('SHOULD render medium size by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" />);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('px-2.5');
      expect(badge.className).toContain('py-1.5');
      expect(badge.className).toContain('text-sm');
    });

    it('SHOULD render small size WHEN size is sm WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" size="sm" />);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('px-2');
      expect(badge.className).toContain('py-1');
      expect(badge.className).toContain('text-xs');
    });

    it('SHOULD render large size WHEN size is lg WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" size="lg" />);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('px-3');
      expect(badge.className).toContain('py-2');
      expect(badge.className).toContain('text-base');
    });

    it('SHOULD apply correct dot size for small badge WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" size="sm" />);

      const dot = container.querySelector('.bg-green-500');
      expect(dot?.className).toContain('w-1.5');
      expect(dot?.className).toContain('h-1.5');
    });

    it('SHOULD apply correct dot size for large badge WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" size="lg" />);

      const dot = container.querySelector('.bg-green-500');
      expect(dot?.className).toContain('w-2.5');
      expect(dot?.className).toContain('h-2.5');
    });
  });

  describe('Custom className', () => {
    it('SHOULD apply custom className WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <StatusBadge status="ACTIVATED" className="custom-badge" />
      );

      const badge = container.firstChild as HTMLElement;
      expect(badge).toHaveClass('custom-badge');
    });

    it('SHOULD merge custom className with defaults WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <StatusBadge status="ACTIVATED" className="my-class" />
      );

      const badge = container.firstChild as HTMLElement;
      expect(badge).toHaveClass('my-class');
      expect(badge.className).toContain('inline-flex');
      expect(badge.className).toContain('bg-green-100');
    });
  });

  describe('Badge structure', () => {
    it('SHOULD render as span element WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" />);

      const badge = container.firstChild;
      expect(badge?.nodeName).toBe('SPAN');
    });

    it('SHOULD have inline-flex display WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" />);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('inline-flex');
      expect(badge.className).toContain('items-center');
    });

    it('SHOULD have rounded-full shape WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<StatusBadge status="ACTIVATED" />);

      const badge = container.firstChild as HTMLElement;
      expect(badge.className).toContain('rounded-full');
      expect(badge.className).toContain('border');
    });
  });
});
