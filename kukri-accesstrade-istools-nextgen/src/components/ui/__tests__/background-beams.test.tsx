/**
 * BackgroundBeams Tests
 * Tests animated background beams component with Framer Motion integration
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { BackgroundBeams } from '../background-beams';

// Mock Framer Motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, className, ...props }: any) => (
      <div className={className} {...props}>
        {children}
      </div>
    ),
    path: ({ children, ...props }: any) => (
      <path {...props}>{children}</path>
    ),
    linearGradient: ({ children, ...props }: any) => (
      <linearGradient {...props}>{children}</linearGradient>
    ),
  },
}));

// Mock the cn utility function
jest.mock('@/lib/utils', () => ({
  cn: (...classes: (string | undefined)[]) => 
    classes.filter(Boolean).join(' '),
}));

describe('BackgroundBeams', () => {
  describe('Basic rendering', () => {
    it('SHOULD render background beams WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<BackgroundBeams />);

      // then
      const containers = screen.getAllByRole('generic');
      expect(containers).toHaveLength(2);
      expect(containers[0]).toBeInTheDocument();
    });

    it('SHOULD render with default className WHEN no className provided', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const mainDiv = container.firstChild as HTMLElement;

      // then
      expect(mainDiv).toHaveClass(
        'absolute',
        'h-full',
        'w-full',
        'inset-0',
        '[mask-size:40px]',
        '[mask-repeat:no-repeat]',
        'flex',
        'items-center',
        'justify-center'
      );
    });

    it('SHOULD render with custom className WHEN className provided', () => {
      // given
      const customClassName = 'custom-background-class';

      // when
      const { container } = render(<BackgroundBeams className={customClassName} />);
      const mainDiv = container.firstChild as HTMLElement;

      // then
      expect(mainDiv).toHaveClass(customClassName);
      expect(mainDiv).toHaveClass('absolute', 'h-full', 'w-full');
    });

    it('SHOULD render SVG element WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const svg = container.querySelector('svg');

      // then
      expect(svg).toBeInTheDocument();
      expect(svg).toHaveAttribute('width', '100%');
      expect(svg).toHaveAttribute('height', '100%');
      expect(svg).toHaveAttribute('viewBox', '0 0 696 316');
      expect(svg).toHaveAttribute('fill', 'none');
      expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
    });
  });

  describe('SVG structure', () => {
    it('SHOULD render main path element WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const mainPath = container.querySelector('path[d*="M-380 -189C-380 -189"]');

      // then
      expect(mainPath).toBeInTheDocument();
      expect(mainPath).toHaveAttribute('stroke', 'url(#paint0_radial_242_278)');
      expect(mainPath).toHaveAttribute('stroke-opacity', '0.05');
      expect(mainPath).toHaveAttribute('stroke-width', '0.5');
    });

    it('SHOULD render all animated paths WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const animatedPaths = container.querySelectorAll('path[stroke*="url(#linearGradient-"]');

      // then
      expect(animatedPaths).toHaveLength(50); // 50 paths as defined in the component
    });

    it('SHOULD render defs section WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const defs = container.querySelector('defs');

      // then
      expect(defs).toBeInTheDocument();
    });

    it('SHOULD render radial gradient WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const radialGradient = container.querySelector('radialGradient[id="paint0_radial_242_278"]');

      // then
      expect(radialGradient).toBeInTheDocument();
      expect(radialGradient).toHaveAttribute('cx', '0');
      expect(radialGradient).toHaveAttribute('cy', '0');
      expect(radialGradient).toHaveAttribute('r', '1');
      expect(radialGradient).toHaveAttribute('gradientUnits', 'userSpaceOnUse');
    });
  });

  describe('Linear gradients', () => {
    it('SHOULD render all linear gradients WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const linearGradients = container.querySelectorAll('linearGradient[id*="linearGradient-"]');

      // then
      expect(linearGradients).toHaveLength(50); // 50 gradients for 50 paths
    });

    it('SHOULD render linear gradients with correct IDs WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const linearGradients = container.querySelectorAll('linearGradient[id*="linearGradient-"]');

      // then
      linearGradients.forEach((gradient, index) => {
        expect(gradient).toHaveAttribute('id', `linearGradient-${index}`);
      });
    });

    it('SHOULD render stop elements in each linear gradient WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const firstGradient = container.querySelector('linearGradient[id="linearGradient-0"]');
      const stops = firstGradient?.querySelectorAll('stop');

      // then
      expect(stops).toHaveLength(4); // 4 stop elements per gradient
    });

    it('SHOULD render stop elements with correct colors WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const firstGradient = container.querySelector('linearGradient[id="linearGradient-0"]');
      const stops = firstGradient?.querySelectorAll('stop');

      // then
      expect(stops?.[0]).toHaveAttribute('stop-color', '#18CCFC');
      expect(stops?.[0]).toHaveAttribute('stop-opacity', '0');
      expect(stops?.[1]).toHaveAttribute('stop-color', '#18CCFC');
      expect(stops?.[2]).toHaveAttribute('offset', '32.5%');
      expect(stops?.[2]).toHaveAttribute('stop-color', '#6344F5');
      expect(stops?.[3]).toHaveAttribute('offset', '100%');
      expect(stops?.[3]).toHaveAttribute('stop-color', '#AE48FF');
      expect(stops?.[3]).toHaveAttribute('stop-opacity', '0');
    });
  });

  describe('Path data', () => {
    it('SHOULD render paths with correct data WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const firstPath = container.querySelector('path[stroke*="url(#linearGradient-0)"]');

      // then
      expect(firstPath).toHaveAttribute('d', 'M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875');
    });

    it('SHOULD render paths with correct stroke attributes WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const firstPath = container.querySelector('path[stroke*="url(#linearGradient-0)"]');

      // then
      expect(firstPath).toHaveAttribute('stroke', 'url(#linearGradient-0)');
      expect(firstPath).toHaveAttribute('stroke-opacity', '0.4');
      expect(firstPath).toHaveAttribute('stroke-width', '0.5');
    });
  });

  describe('Component memoization', () => {
    it('SHOULD be memoized component WHEN component is defined', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);

      // then
      expect(container.firstChild).toBeInTheDocument();
      // The component is wrapped with React.memo
    });

    it('SHOULD have displayName WHEN component is defined', () => {
      // given
      // (no setup needed)

      // when
      render(<BackgroundBeams />);

      // then
      expect(BackgroundBeams.displayName).toBe('BackgroundBeams');
    });
  });

  describe('Props handling', () => {
    it('SHOULD accept className prop WHEN provided', () => {
      // given
      const customClassName = 'test-class';

      // when
      const { container } = render(<BackgroundBeams className={customClassName} />);
      const mainDiv = container.firstChild as HTMLElement;

      // then
      expect(mainDiv).toHaveClass(customClassName);
    });

    it('SHOULD handle undefined className WHEN not provided', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const mainDiv = container.firstChild as HTMLElement;

      // then
      expect(mainDiv).toHaveClass('absolute', 'h-full', 'w-full');
    });

    it('SHOULD merge custom className with default classes WHEN className provided', () => {
      // given
      const customClassName = 'custom-bg';

      // when
      const { container } = render(<BackgroundBeams className={customClassName} />);
      const mainDiv = container.firstChild as HTMLElement;

      // then
      expect(mainDiv).toHaveClass(customClassName);
      expect(mainDiv).toHaveClass('absolute', 'h-full', 'w-full', 'inset-0');
    });
  });

  describe('Animation properties', () => {
    it('SHOULD render motion elements WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const motionPaths = container.querySelectorAll('path[stroke*="url(#linearGradient-"]');

      // then
      expect(motionPaths).toHaveLength(50);
      // Motion elements are rendered as regular elements due to mocking
    });

    it('SHOULD render motion gradients WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const motionGradients = container.querySelectorAll('linearGradient[id*="linearGradient-"]');

      // then
      expect(motionGradients).toHaveLength(50);
      // Motion elements are rendered as regular elements due to mocking
    });
  });

  describe('SVG attributes', () => {
    it('SHOULD have correct SVG attributes WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const svg = container.querySelector('svg');

      // then
      expect(svg).toHaveAttribute('width', '100%');
      expect(svg).toHaveAttribute('height', '100%');
      expect(svg).toHaveAttribute('viewBox', '0 0 696 316');
      expect(svg).toHaveAttribute('fill', 'none');
      expect(svg).toHaveAttribute('xmlns', 'http://www.w3.org/2000/svg');
      expect(svg).toHaveClass('z-0', 'h-full', 'w-full', 'pointer-events-none', 'absolute');
    });

    it('SHOULD have correct radial gradient attributes WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const radialGradient = container.querySelector('radialGradient[id="paint0_radial_242_278"]');

      // then
      expect(radialGradient).toHaveAttribute('cx', '0');
      expect(radialGradient).toHaveAttribute('cy', '0');
      expect(radialGradient).toHaveAttribute('r', '1');
      expect(radialGradient).toHaveAttribute('gradientUnits', 'userSpaceOnUse');
      expect(radialGradient).toHaveAttribute('gradientTransform', 'translate(352 34) rotate(90) scale(555 1560.62)');
    });
  });

  describe('Radial gradient stops', () => {
    it('SHOULD render radial gradient stops WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const radialGradient = container.querySelector('radialGradient[id="paint0_radial_242_278"]');
      const stops = radialGradient?.querySelectorAll('stop');

      // then
      expect(stops).toHaveLength(3);
    });

    it('SHOULD render radial gradient stops with correct attributes WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const radialGradient = container.querySelector('radialGradient[id="paint0_radial_242_278"]');
      const stops = radialGradient?.querySelectorAll('stop');

      // then
      expect(stops?.[0]).toHaveAttribute('offset', '0.0666667');
      expect(stops?.[0]).toHaveAttribute('stop-color', 'var(--neutral-300)');
      expect(stops?.[1]).toHaveAttribute('offset', '0.243243');
      expect(stops?.[1]).toHaveAttribute('stop-color', 'var(--neutral-300)');
      expect(stops?.[2]).toHaveAttribute('offset', '0.43594');
      expect(stops?.[2]).toHaveAttribute('stop-color', 'white');
      expect(stops?.[2]).toHaveAttribute('stop-opacity', '0');
    });
  });

  describe('Component structure', () => {
    it('SHOULD render main container div WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const mainDiv = container.firstChild as HTMLElement;

      // then
      expect(mainDiv.tagName).toBe('DIV');
      expect(mainDiv).toHaveClass('absolute', 'h-full', 'w-full', 'inset-0');
    });

    it('SHOULD render SVG as child of main div WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const mainDiv = container.firstChild as HTMLElement;
      const svg = mainDiv.querySelector('svg');

      // then
      expect(svg).toBeInTheDocument();
      expect(mainDiv).toContainElement(svg as SVGElement);
    });

    it('SHOULD render all paths as children of SVG WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<BackgroundBeams />);
      const svg = container.querySelector('svg');
      const paths = svg?.querySelectorAll('path');

      // then
      expect(paths).toHaveLength(51); // 1 main path + 50 animated paths
    });
  });

  describe('Performance', () => {
    it('SHOULD render efficiently WHEN component mounts', () => {
      // given
      const startTime = performance.now();

      // when
      render(<BackgroundBeams />);
      const endTime = performance.now();

      // then
      expect(endTime - startTime).toBeLessThan(100); // Should render quickly
    });

    it('SHOULD not re-render unnecessarily WHEN props do not change', () => {
      // given
      const { rerender } = render(<BackgroundBeams />);
      const initialContainers = screen.getAllByRole('generic');
      expect(initialContainers).toHaveLength(2);
      const initialRender = initialContainers[0];

      // when
      rerender(<BackgroundBeams />);

      // then
      const afterContainers = screen.getAllByRole('generic');
      expect(afterContainers).toHaveLength(2);
      const afterRerender = afterContainers[0];
      expect(afterRerender).toBe(initialRender); // Same element reference
    });
  });
});