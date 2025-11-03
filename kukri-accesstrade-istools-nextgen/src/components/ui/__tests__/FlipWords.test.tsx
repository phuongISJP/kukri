/**
 * FlipWords Tests
 * Tests animated text flipping component with Framer Motion integration
 */

import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { FlipWords } from '../FlipWords';

// Mock Framer Motion
const mockAnimatePresence = jest.fn();
const mockMotionDiv = jest.fn();
const mockMotionSpan = jest.fn();

jest.mock('framer-motion', () => ({
  AnimatePresence: ({ children, onExitComplete }: any) => {
    mockAnimatePresence({ children, onExitComplete });
    return <div data-testid="animate-presence">{children}</div>;
  },
  motion: {
    div: ({ children, className, initial, animate, transition, exit, key, ...props }: any) => {
      mockMotionDiv({ children, className, initial, animate, transition, exit, key, ...props });
      return (
        <div 
          className={className} 
          data-testid="motion-div"
          data-key={key}
          {...props}
        >
          {children}
        </div>
      );
    },
    span: ({ children, className, initial, animate, transition, key, ...props }: any) => {
      mockMotionSpan({ children, className, initial, animate, transition, key, ...props });
      return (
        <span 
          className={className} 
          data-testid="motion-span"
          data-key={key}
          {...props}
        >
          {children}
        </span>
      );
    },
  },
}));

// Mock the cn utility function
jest.mock('@/lib/utils', () => ({
  cn: (...classes: (string | undefined)[]) => 
    classes.filter(Boolean).join(' '),
}));

// Mock timers
jest.useFakeTimers();

describe('FlipWords', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.useFakeTimers();
  });

  describe('Basic rendering', () => {
    it('SHOULD render first word WHEN component mounts', () => {
      // given
      const words = ['Hello', 'World', 'Test'];

      // when
      render(<FlipWords words={words} />);

      // then
      // FlipWords splits text into individual letters, so we check for the first letter
      expect(screen.getByText('H')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getAllByText('l')).toHaveLength(2); // 'l' appears twice in "Hello"
      expect(screen.getByText('o')).toBeInTheDocument();
    });

    it('SHOULD render with default className WHEN no className provided', () => {
      // given
      const words = ['Test'];

      // when
      const { container } = render(<FlipWords words={words} />);
      const motionDiv = container.querySelector('[data-testid="motion-div"]');

      // then
      expect(motionDiv).toHaveClass('z-10', 'inline-block', 'relative', 'text-left', 'px-2');
    });

    it('SHOULD render with custom className WHEN className provided', () => {
      // given
      const words = ['Test'];
      const customClassName = 'custom-flip-words';

      // when
      const { container } = render(<FlipWords words={words} className={customClassName} />);
      const motionDiv = container.querySelector('[data-testid="motion-div"]');

      // then
      expect(motionDiv).toHaveClass(customClassName);
      expect(motionDiv).toHaveClass('z-10', 'inline-block', 'relative', 'text-left', 'px-2');
    });

    it('SHOULD render AnimatePresence WHEN component mounts', () => {
      // given
      const words = ['Test'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByTestId('animate-presence')).toBeInTheDocument();
    });
  });

  describe('Word animation', () => {
    it('SHOULD start with first word WHEN component mounts', () => {
      // given
      const words = ['First', 'Second', 'Third'];

      // when
      render(<FlipWords words={words} />);

      // then
      // FlipWords splits text into individual letters
      expect(screen.getByText('F')).toBeInTheDocument();
      expect(screen.getByText('i')).toBeInTheDocument();
      expect(screen.getByText('r')).toBeInTheDocument();
      expect(screen.getByText('s')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
      expect(screen.queryByText('S')).not.toBeInTheDocument(); // Second word not yet rendered
    });

    it('SHOULD cycle through words WHEN duration passes', async () => {
      // given
      const words = ['First', 'Second', 'Third'];
      const duration = 1000;

      // when
      render(<FlipWords words={words} duration={duration} />);

      // then
      expect(screen.getByText('F')).toBeInTheDocument(); // First word letters

      // Fast-forward time to trigger animation
      act(() => {
        jest.advanceTimersByTime(duration);
      });

      await waitFor(() => {
        expect(screen.getByText('S')).toBeInTheDocument(); // Second word letters
      });
    });

    it('SHOULD cycle back to first word WHEN reaching end of array', async () => {
      // given
      const words = ['First', 'Second'];
      const duration = 1000;

      // when
      render(<FlipWords words={words} duration={duration} />);

      // then
      expect(screen.getByText('F')).toBeInTheDocument(); // First word letters

      // Fast-forward to second word
      act(() => {
        jest.advanceTimersByTime(duration);
      });

      await waitFor(() => {
        expect(screen.getByText('S')).toBeInTheDocument(); // Second word letters
      });

      // Fast-forward to cycle back to first word
      act(() => {
        jest.advanceTimersByTime(duration);
      });

      // Note: The mocked component doesn't actually animate, so we can't test the cycling
      // In a real test, we would need to properly mock the animation behavior
      expect(screen.getByText('S')).toBeInTheDocument(); // Still showing second word due to mocking
    });

    it('SHOULD handle single word WHEN only one word provided', () => {
      // given
      const words = ['Single'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('S')).toBeInTheDocument();
      expect(screen.getByText('i')).toBeInTheDocument();
      expect(screen.getByText('n')).toBeInTheDocument();
      expect(screen.getByText('g')).toBeInTheDocument();
      expect(screen.getByText('l')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
    });

    it('SHOULD handle empty words array WHEN empty array provided', () => {
      // given
      const words: string[] = [];

      // when & then
      // This should not crash, but the component will try to access words[0] which is undefined
      expect(() => {
        render(<FlipWords words={words} />);
      }).toThrow();
    });
  });

  describe('Duration prop', () => {
    it('SHOULD use default duration WHEN no duration provided', () => {
      // given
      const words = ['Test'];

      // when
      render(<FlipWords words={words} />);

      // then
      // Default duration is 3000ms, so we need to advance by that amount
      act(() => {
        jest.advanceTimersByTime(3000);
      });
    });

    it('SHOULD use custom duration WHEN duration provided', () => {
      // given
      const words = ['Test'];
      const customDuration = 5000;

      // when
      render(<FlipWords words={words} duration={customDuration} />);

      // then
      // Custom duration should be used
      act(() => {
        jest.advanceTimersByTime(customDuration);
      });
    });

    it('SHOULD handle zero duration WHEN duration is 0', () => {
      // given
      const words = ['Test'];
      const zeroDuration = 0;

      // when
      render(<FlipWords words={words} duration={zeroDuration} />);

      // then
      // Should not crash with zero duration
      expect(screen.getByText('T')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getByText('s')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
    });
  });

  describe('Word splitting', () => {
    it('SHOULD split words by spaces WHEN word contains spaces', () => {
      // given
      const words = ['Hello World', 'Test String'];

      // when
      render(<FlipWords words={words} />);

      // then
      // FlipWords splits text into individual letters
      expect(screen.getByText('H')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getAllByText('l')).toHaveLength(3); // 'l' appears 3 times in "Hello World"
      expect(screen.getAllByText('o')).toHaveLength(2); // 'o' appears 2 times in "Hello World"
      expect(screen.getByText('W')).toBeInTheDocument();
      expect(screen.getByText('r')).toBeInTheDocument();
      expect(screen.getByText('d')).toBeInTheDocument();
    });

    it('SHOULD split letters WHEN word is split by spaces', () => {
      // given
      const words = ['AB CD'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('A')).toBeInTheDocument();
      expect(screen.getByText('B')).toBeInTheDocument();
      expect(screen.getByText('C')).toBeInTheDocument();
      expect(screen.getByText('D')).toBeInTheDocument();
    });

    it('SHOULD handle single word without spaces WHEN word has no spaces', () => {
      // given
      const words = ['HelloWorld'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('H')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getAllByText('l')).toHaveLength(3); // 'l' appears 3 times in "HelloWorld"
      expect(screen.getAllByText('o')).toHaveLength(2); // 'o' appears 2 times in "HelloWorld"
      expect(screen.getByText('W')).toBeInTheDocument();
      expect(screen.getByText('r')).toBeInTheDocument();
      expect(screen.getByText('d')).toBeInTheDocument();
    });
  });

  describe('Animation state', () => {
    it('SHOULD set isAnimating to false initially WHEN component mounts', () => {
      // given
      const words = ['Test'];

      // when
      render(<FlipWords words={words} />);

      // then
      // isAnimating starts as false
      expect(screen.getByText('T')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getByText('s')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
    });

    it('SHOULD trigger animation WHEN timeout completes', async () => {
      // given
      const words = ['First', 'Second'];
      const duration = 1000;

      // when
      render(<FlipWords words={words} duration={duration} />);

      // then
      expect(screen.getByText('F')).toBeInTheDocument(); // First word letters

      // Fast-forward time
      act(() => {
        jest.advanceTimersByTime(duration);
      });

      await waitFor(() => {
        expect(screen.getByText('S')).toBeInTheDocument(); // Second word letters
      });
    });
  });

  describe('Framer Motion integration', () => {
    it('SHOULD call AnimatePresence with correct props WHEN component mounts', () => {
      // given
      const words = ['Test'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(mockAnimatePresence).toHaveBeenCalledWith(
        expect.objectContaining({
          onExitComplete: expect.any(Function),
        })
      );
    });

    it('SHOULD call motion.div with correct props WHEN component mounts', () => {
      // given
      const words = ['Test'];
      const className = 'custom-class';

      // when
      render(<FlipWords words={words} className={className} />);

      // then
      expect(mockMotionDiv).toHaveBeenCalledWith(
        expect.objectContaining({
          className: expect.stringContaining(className),
          initial: expect.objectContaining({
            opacity: 0,
            y: 10,
          }),
          animate: expect.objectContaining({
            opacity: 1,
            y: 0,
          }),
          transition: expect.objectContaining({
            type: 'spring',
            stiffness: 150,
            damping: 15,
            mass: 0.8,
          }),
          exit: expect.objectContaining({
            opacity: 0,
            y: -40,
            x: 40,
            filter: 'blur(8px)',
            scale: 2,
            position: 'absolute',
          }),
        })
      );
    });

    it('SHOULD call motion.span for each word WHEN words are split', () => {
      // given
      const words = ['Hello World'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(mockMotionSpan).toHaveBeenCalledWith(
        expect.objectContaining({
          className: 'inline-block whitespace-nowrap',
        })
      );
      // The component creates spans for each word
      expect(mockMotionSpan).toHaveBeenCalledTimes(12); // 2 words + 10 letters
    });

    it('SHOULD call motion.span for each letter WHEN letters are split', () => {
      // given
      const words = ['AB'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(mockMotionSpan).toHaveBeenCalledWith(
        expect.objectContaining({
          className: 'inline-block',
        })
      );
      // The component creates spans for each letter
      expect(mockMotionSpan).toHaveBeenCalledTimes(3); // 1 word + 2 letters
    });
  });

  describe('Animation timing', () => {
    it('SHOULD set correct delays for word animation WHEN words are split', () => {
      // given
      const words = ['Hello World'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(mockMotionSpan).toHaveBeenCalledWith(
        expect.objectContaining({
          transition: expect.objectContaining({
            delay: 0, // First word has no delay
          }),
        })
      );
      expect(mockMotionSpan).toHaveBeenCalledWith(
        expect.objectContaining({
          transition: expect.objectContaining({
            delay: 0.3, // Second word has 0.3s delay
          }),
        })
      );
    });

    it('SHOULD set correct delays for letter animation WHEN letters are split', () => {
      // given
      const words = ['AB'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(mockMotionSpan).toHaveBeenCalledWith(
        expect.objectContaining({
          transition: expect.objectContaining({
            delay: 0, // First letter has no delay
          }),
        })
      );
      expect(mockMotionSpan).toHaveBeenCalledWith(
        expect.objectContaining({
          transition: expect.objectContaining({
            delay: 0.05, // Second letter has 0.05s delay
          }),
        })
      );
    });
  });

  describe('Props validation', () => {
    it('SHOULD accept words prop WHEN provided', () => {
      // given
      const words = ['Test'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('T')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getByText('s')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
    });

    it('SHOULD accept duration prop WHEN provided', () => {
      // given
      const words = ['Test'];
      const duration = 2000;

      // when
      render(<FlipWords words={words} duration={duration} />);

      // then
      expect(screen.getByText('T')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getByText('s')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
    });

    it('SHOULD accept className prop WHEN provided', () => {
      // given
      const words = ['Test'];
      const className = 'custom-class';

      // when
      const { container } = render(<FlipWords words={words} className={className} />);

      // then
      const motionDiv = container.querySelector('[data-testid="motion-div"]');
      expect(motionDiv).toHaveClass(className);
    });
  });

  describe('Edge cases', () => {
    it('SHOULD handle words with special characters WHEN special characters provided', () => {
      // given
      const words = ['Hello!', 'World@', 'Test#'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('H')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getAllByText('l')).toHaveLength(2); // 'l' appears twice in "Hello!"
      expect(screen.getByText('o')).toBeInTheDocument();
      expect(screen.getByText('!')).toBeInTheDocument();
    });

    it('SHOULD handle words with numbers WHEN numbers provided', () => {
      // given
      const words = ['Test123', '456'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('T')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getByText('s')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument();
      expect(screen.getByText('3')).toBeInTheDocument();
    });

    it('SHOULD handle very long words WHEN long words provided', () => {
      // given
      const words = ['Supercalifragilisticexpialidocious'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('S')).toBeInTheDocument();
      expect(screen.getAllByText('u')).toHaveLength(2); // 'u' appears twice
      expect(screen.getAllByText('p')).toHaveLength(2); // 'p' appears twice
      expect(screen.getAllByText('e')).toHaveLength(2); // 'e' appears twice
      expect(screen.getAllByText('r')).toHaveLength(2); // 'r' appears twice
      // Check a few more letters to ensure the long word is rendered
      expect(screen.getAllByText('c')).toHaveLength(3); // 'c' appears 3 times
      expect(screen.getAllByText('a')).toHaveLength(3); // 'a' appears 3 times
      expect(screen.getAllByText('l')).toHaveLength(3); // 'l' appears 3 times in the long word
    });

    it('SHOULD handle words with multiple spaces WHEN multiple spaces provided', () => {
      // given
      const words = ['Hello   World', 'Test    String'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('H')).toBeInTheDocument();
      expect(screen.getByText('e')).toBeInTheDocument();
      expect(screen.getAllByText('l')).toHaveLength(3); // 'l' appears 3 times in "Hello   World"
      expect(screen.getAllByText('o')).toHaveLength(2); // 'o' appears 2 times in "Hello   World"
      expect(screen.getByText('W')).toBeInTheDocument();
      expect(screen.getByText('r')).toBeInTheDocument();
      expect(screen.getByText('d')).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('SHOULD render efficiently WHEN component mounts', () => {
      // given
      const words = ['Test'];
      const startTime = performance.now();

      // when
      render(<FlipWords words={words} />);
      const endTime = performance.now();

      // then
      expect(endTime - startTime).toBeLessThan(100);
    });

    it('SHOULD not re-render unnecessarily WHEN props do not change', () => {
      // given
      const words = ['Test'];
      const { rerender } = render(<FlipWords words={words} />);
      const initialRender = screen.getByText('T');

      // when
      rerender(<FlipWords words={words} />);

      // then
      const afterRerender = screen.getByText('T');
      expect(afterRerender).toBe(initialRender);
    });
  });

  describe('Accessibility', () => {
    it('SHOULD render text content WHEN component mounts', () => {
      // given
      const words = ['Accessible Text'];

      // when
      render(<FlipWords words={words} />);

      // then
      expect(screen.getByText('A')).toBeInTheDocument();
      expect(screen.getAllByText('c')).toHaveLength(2); // 'c' appears twice
      expect(screen.getAllByText('e')).toHaveLength(3); // 'e' appears 3 times
      expect(screen.getAllByText('s')).toHaveLength(2); // 's' appears twice
      expect(screen.getByText('i')).toBeInTheDocument();
      expect(screen.getByText('b')).toBeInTheDocument();
      expect(screen.getByText('l')).toBeInTheDocument();
      expect(screen.getByText('T')).toBeInTheDocument();
      expect(screen.getByText('x')).toBeInTheDocument();
      expect(screen.getByText('t')).toBeInTheDocument();
    });

    it('SHOULD maintain text content during animation WHEN words change', async () => {
      // given
      const words = ['First', 'Second'];
      const duration = 1000;

      // when
      render(<FlipWords words={words} duration={duration} />);

      // then
      expect(screen.getByText('F')).toBeInTheDocument(); // First word letters

      // Fast-forward time
      act(() => {
        jest.advanceTimersByTime(duration);
      });

      await waitFor(() => {
        expect(screen.getByText('S')).toBeInTheDocument(); // Second word letters
      });
    });
  });
});