/**
 * Welcome Tests
 * Tests Welcome page component with FlipWords and BackgroundBeams integration
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { WelcomePage } from '../Welcome';

// Mock the FlipWords component
jest.mock('@/components/ui/FlipWords', () => ({
  FlipWords: ({ words, className }: { words: string[]; className?: string }) => (
    <div data-testid="flip-words" className={className}>
      {words.join(' ')}
    </div>
  ),
}));

// Mock the BackgroundBeams component
jest.mock('@/components/ui/background-beams', () => ({
  BackgroundBeams: ({ className }: { className?: string }) => (
    <div data-testid="background-beams" className={className}>
      Background Beams
    </div>
  ),
}));

describe('WelcomePage', () => {
  describe('Basic rendering', () => {
    it('SHOULD render welcome page WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      expect(screen.getByText('Welcome to')).toBeInTheDocument();
      expect(screen.getByText('IsTools Dashboard')).toBeInTheDocument();
    });

    it('SHOULD render main heading WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent('Welcome to');
    });

    it('SHOULD render description paragraph WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const description = screen.getByText(/ACCESSTRADE is the largest CPA affiliate marketing network/);
      expect(description).toBeInTheDocument();
    });

    it('SHOULD render dashboard image WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const image = screen.getByAltText('WELCOME ACCESSTRADE');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', '/dashboard-image.png');
    });
  });

  describe('FlipWords integration', () => {
    it('SHOULD render FlipWords component WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      expect(screen.getByTestId('flip-words')).toBeInTheDocument();
    });

    it('SHOULD pass correct words to FlipWords WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const flipWords = screen.getByTestId('flip-words');
      expect(flipWords).toHaveTextContent('IsTools Dashboard');
    });

    it('SHOULD pass correct className to FlipWords WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const flipWords = screen.getByTestId('flip-words');
      expect(flipWords).toHaveClass('text-orange-500');
    });
  });

  describe('BackgroundBeams integration', () => {
    it('SHOULD render BackgroundBeams component WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      expect(screen.getByTestId('background-beams')).toBeInTheDocument();
    });

    it('SHOULD render BackgroundBeams without className WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const backgroundBeams = screen.getByTestId('background-beams');
      expect(backgroundBeams).toBeInTheDocument();
      // BackgroundBeams is rendered without className prop
    });
  });

  describe('Content structure', () => {
    it('SHOULD render correct heading structure WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toHaveTextContent('Welcome to');
      expect(heading).toContainHTML('<br />');
    });

    it('SHOULD render correct description content WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const description = screen.getByText(/ACCESSTRADE is the largest CPA affiliate marketing network/);
      expect(description).toHaveTextContent('ACCESSTRADE is the largest CPA affiliate marketing network in Japan & Southeastern Asia operated by Interspace Co,.Ltd. since 2001 and now operating in Japan, Indonesia, Thailand, Vietnam, Singapore & Malaysia.');
      expect(description).toHaveTextContent('The core value of ACCESSTRADE is the local network in each country connected with over 8,500 merchants and 550,000 publishers.');
    });

    it('SHOULD render image with correct attributes WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const image = screen.getByAltText('WELCOME ACCESSTRADE');
      expect(image).toHaveAttribute('src', '/dashboard-image.png');
      expect(image).toHaveAttribute('alt', 'WELCOME ACCESSTRADE');
      expect(image).toHaveClass('w-96', 'h-80', 'lg:w-[434px]', 'lg:h-[400px]', 'object-cover', 'rounded-lg');
    });
  });

  describe('CSS classes and styling', () => {
    it('SHOULD apply correct CSS classes to main wrapper WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);
      const mainWrapper = container.querySelector('.dashboard-content-wrapper');

      // then
      expect(mainWrapper).toBeInTheDocument();
      expect(mainWrapper).toHaveClass(
        'dashboard-content-wrapper',
        'max-h-screen',
        '-m-50',
        'w-full',
        'rounded-md',
        'relative',
        'flex',
        'flex-col',
        'items-center',
        'justify-center',
        'antialiased'
      );
    });

    it('SHOULD apply correct CSS classes to content container WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);
      const contentContainer = container.querySelector('.flex.items-center.h-\\[calc\\(100vh-200px\\)\\]');

      // then
      expect(contentContainer).toBeInTheDocument();
    });

    it('SHOULD apply correct CSS classes to text section WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);
      const textSection = container.querySelector('.flex.flex-col.gap-5.pt-12.lg\\:pt-0.max-w-md.lg\\:max-w-lg.flex-1.lg\\:text-left.text-center');

      // then
      expect(textSection).toBeInTheDocument();
    });

    it('SHOULD apply correct CSS classes to heading WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);
      const heading = screen.getByRole('heading', { level: 1 });

      // then
      expect(heading).toHaveClass(
        'font-sans',
        'font-semibold',
        'text-4xl',
        'text-left',
        'lg:text-5xl',
        'leading-tight',
        'tracking-wide',
        'text-orange-500',
        'm-0'
      );
    });

    it('SHOULD apply correct CSS classes to description WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);
      const description = screen.getByText(/ACCESSTRADE is the largest CPA affiliate marketing network/);

      // then
      expect(description).toHaveClass(
        'font-sans',
        'font-normal',
        'text-base',
        'leading-tight',
        'tracking-wide',
        'text-text-gray-700',
        'm-0',
        'text-justify'
      );
    });

    it('SHOULD apply correct CSS classes to image container WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);
      const imageContainer = container.querySelector('.flex-shrink-0.animate-float');

      // then
      expect(imageContainer).toBeInTheDocument();
    });
  });

  describe('Responsive design', () => {
    it('SHOULD apply responsive classes to main container WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);
      const mainContainer = container.querySelector('.flex.items-center.gap-10.max-w-6xl.w-full.lg\\:flex-row.flex-col.z-10');

      // then
      expect(mainContainer).toBeInTheDocument();
      expect(mainContainer).toHaveClass('lg:flex-row', 'flex-col');
    });

    it('SHOULD apply responsive classes to text section WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);
      const textSection = container.querySelector('.flex.flex-col.gap-5.pt-12.lg\\:pt-0.max-w-md.lg\\:max-w-lg.flex-1.lg\\:text-left.text-center');

      // then
      expect(textSection).toBeInTheDocument();
      expect(textSection).toHaveClass('lg:text-left', 'text-center');
    });

    it('SHOULD apply responsive classes to heading WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);
      const heading = screen.getByRole('heading', { level: 1 });

      // then
      expect(heading).toHaveClass('text-4xl', 'lg:text-5xl');
    });

    it('SHOULD apply responsive classes to image WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);
      const image = screen.getByAltText('WELCOME ACCESSTRADE');

      // then
      expect(image).toHaveClass('w-96', 'h-80', 'lg:w-[434px]', 'lg:h-[400px]');
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have proper heading structure WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toBeInTheDocument();
    });

    it('SHOULD have proper alt text for image WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const image = screen.getByAltText('WELCOME ACCESSTRADE');
      expect(image).toBeInTheDocument();
    });

    it('SHOULD have proper text content structure WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      expect(screen.getByText('Welcome to')).toBeInTheDocument();
      expect(screen.getByText(/ACCESSTRADE is the largest CPA affiliate marketing network/)).toBeInTheDocument();
    });
  });

  describe('Component integration', () => {
    it('SHOULD render all child components WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      expect(screen.getByTestId('flip-words')).toBeInTheDocument();
      expect(screen.getByTestId('background-beams')).toBeInTheDocument();
      expect(screen.getByAltText('WELCOME ACCESSTRADE')).toBeInTheDocument();
    });

    it('SHOULD maintain component hierarchy WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      const { container } = render(<WelcomePage />);

      // then
      const mainWrapper = container.querySelector('.dashboard-content-wrapper');
      const contentContainer = container.querySelector('.flex.items-center.h-\\[calc\\(100vh-200px\\)\\]');
      const textSection = container.querySelector('.flex.flex-col.gap-5.pt-12.lg\\:pt-0.max-w-md.lg\\:max-w-lg.flex-1.lg\\:text-left.text-center');
      const imageContainer = container.querySelector('.flex-shrink-0.animate-float');

      expect(mainWrapper).toContainElement(contentContainer as HTMLElement);
      expect(contentContainer).toContainElement(textSection as HTMLElement);
      expect(contentContainer).toContainElement(imageContainer as HTMLElement);
    });
  });

  describe('Static content', () => {
    it('SHOULD render static welcome text WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      expect(screen.getByText('Welcome to')).toBeInTheDocument();
    });

    it('SHOULD render static company description WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const description = screen.getByText(/ACCESSTRADE is the largest CPA affiliate marketing network/);
      expect(description).toHaveTextContent('ACCESSTRADE is the largest CPA affiliate marketing network in Japan & Southeastern Asia operated by Interspace Co,.Ltd. since 2001 and now operating in Japan, Indonesia, Thailand, Vietnam, Singapore & Malaysia.');
    });

    it('SHOULD render static company values WHEN component mounts', () => {
      // given
      // (no setup needed)

      // when
      render(<WelcomePage />);

      // then
      const description = screen.getByText(/The core value of ACCESSTRADE/);
      expect(description).toHaveTextContent('The core value of ACCESSTRADE is the local network in each country connected with over 8,500 merchants and 550,000 publishers.');
    });
  });
});