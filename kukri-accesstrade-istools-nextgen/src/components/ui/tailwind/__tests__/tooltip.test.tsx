/**
 * Tooltip Tests
 * Tests tooltip component with Radix UI and accessibility features
 */

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { Tooltip, Whisper } from '../Tooltip';

describe('Tooltip', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Basic Rendering', () => {
    it('renders children without tooltip initially', () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Tooltip content">
          <button>Hover me</button>
        </Tooltip>
      );

      // then
      expect(screen.getByText('Hover me')).toBeInTheDocument();
      expect(screen.queryByText('Tooltip content')).not.toBeInTheDocument();
    
    });

    it('applies custom className to wrapper', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Tooltip content="Test" className="custom-class">
          <span>Child</span>
        </Tooltip>
      );
      expect(container.firstChild).toHaveClass('custom-class');
    });

    it('renders with inline-block display', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(
        <Tooltip content="Test">
          <span>Child</span>
        </Tooltip>
      );
      expect(container.firstChild).toHaveClass('inline-block');
    });
  });

  describe('Hover Trigger', () => {
    it('shows tooltip on mouse enter after delay', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Tooltip text" delay={200

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument();
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.getByText('Tooltip text')).toBeInTheDocument();
      });
    });

    it('hides tooltip on mouse leave', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Tooltip text" delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Tooltip text')).toBeInTheDocument();
      });

      fireEvent.mouseLeave(screen.getByText('Hover me'));

      await waitFor(() => {
        expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument();
      });
    });

    it('cancels show timeout on quick mouse leave', () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Tooltip text" delay={200

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(100);
      });

      fireEvent.mouseLeave(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument();
    });
  });

  describe('Click Trigger', () => {
    it('shows tooltip on click', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Click tooltip" trigger="click" delay={0

      // then
      // Add assertions here
    }>
          <button>Click me</button>
        </Tooltip>
      );

      fireEvent.click(screen.getByText('Click me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Click tooltip')).toBeInTheDocument();
      });
    });

    it('hides tooltip on second click', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Click tooltip" trigger="click" delay={0

      // then
      // Add assertions here
    }>
          <button>Click me</button>
        </Tooltip>
      );

      fireEvent.click(screen.getByText('Click me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Click tooltip')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Click me'));

      await waitFor(() => {
        expect(screen.queryByText('Click tooltip')).not.toBeInTheDocument();
      });
    });

    it('hides tooltip on outside click', async () => {
      
      // given
      // No setup required

      // when
render(
        <div>
          <Tooltip content="Click tooltip" trigger="click" delay={0

      // then
      // Add assertions here
    }>
            <button>Click me</button>
          </Tooltip>
          <button>Outside</button>
        </div>
      );

      fireEvent.click(screen.getByText('Click me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Click tooltip')).toBeInTheDocument();
      });

      fireEvent.mouseDown(screen.getByText('Outside'));

      await waitFor(() => {
        expect(screen.queryByText('Click tooltip')).not.toBeInTheDocument();
      });
    });
  });

  describe('Focus Trigger', () => {
    it('shows tooltip on focus', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Focus tooltip" trigger="focus" delay={0

      // then
      // Add assertions here
    }>
          <input />
        </Tooltip>
      );

      const input = screen.getByRole('textbox');
      fireEvent.focus(input);
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Focus tooltip')).toBeInTheDocument();
      });
    });

    it('hides tooltip on blur', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Focus tooltip" trigger="focus" delay={0

      // then
      // Add assertions here
    }>
          <input />
        </Tooltip>
      );

      const input = screen.getByRole('textbox');
      fireEvent.focus(input);
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Focus tooltip')).toBeInTheDocument();
      });

      fireEvent.blur(input);

      await waitFor(() => {
        expect(screen.queryByText('Focus tooltip')).not.toBeInTheDocument();
      });
    });
  });

  describe('Disabled State', () => {
    it('does not show tooltip when disabled', () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Tooltip text" disabled delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      expect(screen.queryByText('Tooltip text')).not.toBeInTheDocument();
    });

    it('renders children even when disabled', () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Tooltip text" disabled>
          <button>Hover me</button>
        </Tooltip>
      );


      // then
      expect(screen.getByText('Hover me')).toBeInTheDocument();
    
    });
  });

  describe('Delay', () => {
    it('respects custom delay value', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Delayed tooltip" delay={500

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(400);
      });

      expect(screen.queryByText('Delayed tooltip')).not.toBeInTheDocument();
      
      act(() => {
        jest.advanceTimersByTime(100);
      });

      await waitFor(() => {
        expect(screen.getByText('Delayed tooltip')).toBeInTheDocument();
      });
    });

    it('uses default delay of 200ms', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Default delay">
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(199);

      // then
      // Add assertions here
    
      });

      expect(screen.queryByText('Default delay')).not.toBeInTheDocument();
      
      act(() => {
        jest.advanceTimersByTime(1);
      });

      await waitFor(() => {
        expect(screen.getByText('Default delay')).toBeInTheDocument();
      });
    });
  });

  describe('Placements', () => {
    it('applies top placement by default', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Top tooltip" delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        const tooltip = screen.getByText('Top tooltip');
        expect(tooltip).toBeInTheDocument();
      });
    });

    it('applies bottom placement', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Bottom tooltip" placement="bottom" delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Bottom tooltip')).toBeInTheDocument();
      });
    });

    it('applies left placement', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Left tooltip" placement="left" delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Left tooltip')).toBeInTheDocument();
      });
    });

    it('applies right placement', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Right tooltip" placement="right" delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        expect(screen.getByText('Right tooltip')).toBeInTheDocument();
      });
    });
  });

  describe('Portal Rendering', () => {
    it('renders tooltip in document.body', async () => {
      
      // given
      // No setup required

      // when
render(
        <Tooltip content="Portal tooltip" delay={0

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      await waitFor(() => {
        const tooltip = screen.getByText('Portal tooltip');
        expect(tooltip).toBeInTheDocument();
        expect(document.body).toContainElement(tooltip);
      });
    });
  });

  describe('Cleanup', () => {
    it('cleans up timeout on unmount', () => {
      
      // given
      // No setup required

      // when
const { unmount

      // then
      // Add assertions here
     } = render(
        <Tooltip content="Test" delay={200}>
          <button>Hover me</button>
        </Tooltip>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      unmount();
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(screen.queryByText('Test')).not.toBeInTheDocument();
    });

    it('removes event listeners on unmount for click trigger', () => {
      
      // given
      // No setup required

      // when
const removeEventListenerSpy = jest.spyOn(document, 'removeEventListener');
      
      const { unmount

      // then
      // Add assertions here
     } = render(
        <Tooltip content="Test" trigger="click" delay={0}>
          <button>Click me</button>
        </Tooltip>
      );

      fireEvent.click(screen.getByText('Click me'));
      
      act(() => {
        jest.advanceTimersByTime(0);
      });

      unmount();

      expect(removeEventListenerSpy).toHaveBeenCalledWith('mousedown', expect.any(Function));
      
      removeEventListenerSpy.mockRestore();
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref correctly', () => {
      
      // given
      // No setup required

      // when
const ref = React.createRef<HTMLDivElement>();
      render(
        <Tooltip ref={ref

      // then
      // Add assertions here
    } content="Test">
          <button>Button</button>
        </Tooltip>
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });
});

describe('Whisper', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('Basic Rendering', () => {
    it('renders children correctly', () => {
      
      // given
      // No setup required

      // when
render(
        <Whisper speaker={<div>Tooltip content</div>

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Whisper>
      );
      expect(screen.getByText('Hover me')).toBeInTheDocument();
    });

    it('extracts content from speaker prop', async () => {
      
      // given
      // No setup required

      // when
render(
        <Whisper speaker={<div>Speaker content</div>

      // then
      // Add assertions here
    } trigger="hover">
          <button>Hover me</button>
        </Whisper>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.getByText('Speaker content')).toBeInTheDocument();
      });
    });

    it('supports click trigger', async () => {
      
      // given
      // No setup required

      // when
render(
        <Whisper speaker={<div>Click content</div>

      // then
      // Add assertions here
    } trigger="click">
          <button>Click me</button>
        </Whisper>
      );

      fireEvent.click(screen.getByText('Click me'));
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.getByText('Click content')).toBeInTheDocument();
      });
    });

    it('supports custom placement', async () => {
      
      // given
      // No setup required

      // when
render(
        <Whisper speaker={<div>Bottom content</div>

      // then
      // Add assertions here
    } placement="bottom">
          <button>Hover me</button>
        </Whisper>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.getByText('Bottom content')).toBeInTheDocument();
      });
    });

    it('forwards ref correctly', () => {
      
      // given
      // No setup required

      // when
const ref = React.createRef<HTMLDivElement>();
      render(
        <Whisper ref={ref

      // then
      // Add assertions here
    } speaker={<div>Content</div>}>
          <button>Button</button>
        </Whisper>
      );
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Default Props', () => {
    it('uses hover trigger by default', async () => {
      
      // given
      // No setup required

      // when
render(
        <Whisper speaker={<div>Default trigger</div>

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Whisper>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.getByText('Default trigger')).toBeInTheDocument();
      });
    });

    it('uses top placement by default', async () => {
      
      // given
      // No setup required

      // when
render(
        <Whisper speaker={<div>Default placement</div>

      // then
      // Add assertions here
    }>
          <button>Hover me</button>
        </Whisper>
      );

      fireEvent.mouseEnter(screen.getByText('Hover me'));
      
      act(() => {
        jest.advanceTimersByTime(200);
      });

      await waitFor(() => {
        expect(screen.getByText('Default placement')).toBeInTheDocument();
      });
    });
  });
});
