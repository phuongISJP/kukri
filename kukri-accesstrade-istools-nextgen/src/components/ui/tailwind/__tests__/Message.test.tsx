/**
 * Message Tests
 * Tests message component with different types and closeable functionality
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Message } from '../Message';

describe('Message', () => {
  describe('Message Types', () => {
    it('renders info message with correct styles', () => {
      
      // given
      // No setup required

      // when
render(<Message type="info">Info message</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toBeInTheDocument();
      expect(message).toHaveClass('bg-blue-50', 'text-blue-800');
      expect(screen.getByText('Info message')).toBeInTheDocument();
    
    });

    it('renders success message with correct styles', () => {
      
      // given
      // No setup required

      // when
render(<Message type="success">Success message</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-green-50', 'text-green-800');
      expect(screen.getByText('Success message')).toBeInTheDocument();
    
    });

    it('renders warning message with correct styles', () => {
      
      // given
      // No setup required

      // when
render(<Message type="warning">Warning message</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-yellow-50', 'text-yellow-800');
      expect(screen.getByText('Warning message')).toBeInTheDocument();
    
    });

    it('renders error message with correct styles', () => {
      
      // given
      // No setup required

      // when
render(<Message type="error">Error message</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-red-50', 'text-red-800');
      expect(screen.getByText('Error message')).toBeInTheDocument();
    
    });

    it('defaults to info type when no type specified', () => {
      
      // given
      // No setup required

      // when
render(<Message>Default message</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-blue-50', 'text-blue-800');
    
    });
  });

  describe('Icon Display', () => {
    it('does not show icon by default', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Message>Message without icon</Message>);
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBe(0);
    });

    it('shows info icon when showIcon is true for info type', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Message type="info" showIcon>Info with icon</Message>);
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('shows success icon when showIcon is true for success type', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Message type="success" showIcon>Success with icon</Message>);
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('shows warning icon when showIcon is true for warning type', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Message type="warning" showIcon>Warning with icon</Message>);
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('shows error icon when showIcon is true for error type', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Message type="error" showIcon>Error with icon</Message>);
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('applies correct icon color for each type', () => {
      
      // given
      // No setup required

      // when
const { container: infoContainer

      // then
      // Add assertions here
     } = render(<Message type="info" showIcon>Info</Message>);
      expect(infoContainer.querySelector('.text-blue-500')).toBeInTheDocument();

      const { container: successContainer } = render(<Message type="success" showIcon>Success</Message>);
      expect(successContainer.querySelector('.text-green-500')).toBeInTheDocument();

      const { container: warningContainer } = render(<Message type="warning" showIcon>Warning</Message>);
      expect(warningContainer.querySelector('.text-yellow-500')).toBeInTheDocument();

      const { container: errorContainer } = render(<Message type="error" showIcon>Error</Message>);
      expect(errorContainer.querySelector('.text-red-500')).toBeInTheDocument();
    });
  });

  describe('Closable Functionality', () => {
    it('does not show close button by default', () => {
      
      // given
      // No setup required

      // when
render(<Message>Not closable</Message>);

      // then
      expect(screen.queryByLabelText('Dismiss')).not.toBeInTheDocument();
    
    });

    it('shows close button when closable is true', () => {
      
      // given
      // No setup required

      // when
render(<Message closable>Closable message</Message>);

      // then
      expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
    
    });

    it('calls onClose when close button is clicked', () => {
      
      // given
      // No setup required

      // when
const onClose = jest.fn();
      render(<Message closable onClose={onClose

      // then
      // Add assertions here
    }>Closable message</Message>);
      
      const closeButton = screen.getByLabelText('Dismiss');
      fireEvent.click(closeButton);
      
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose if not provided', () => {
      
      // given
      // No setup required

      // when
render(<Message closable>Closable without handler</Message>);
      const closeButton = screen.getByLabelText('Dismiss');
      
      expect(() => fireEvent.click(closeButton)).not.toThrow();

      // then
      // Add assertions here
    
    });
  });

  describe('Border Styling', () => {
    it('does not have border by default', () => {
      
      // given
      // No setup required

      // when
const { container

      // then
      // Add assertions here
     } = render(<Message>No border</Message>);
      const message = container.querySelector('.border');
      expect(message).not.toBeInTheDocument();
    });

    it('applies border when bordered is true', () => {
      
      // given
      // No setup required

      // when
render(<Message bordered>Bordered message</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border');
    
    });

    it('applies correct border color for info type', () => {
      
      // given
      // No setup required

      // when
render(<Message type="info" bordered>Info bordered</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-blue-200');
    
    });

    it('applies correct border color for success type', () => {
      
      // given
      // No setup required

      // when
render(<Message type="success" bordered>Success bordered</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-green-200');
    
    });

    it('applies correct border color for warning type', () => {
      
      // given
      // No setup required

      // when
render(<Message type="warning" bordered>Warning bordered</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-yellow-200');
    
    });

    it('applies correct border color for error type', () => {
      
      // given
      // No setup required

      // when
render(<Message type="error" bordered>Error bordered</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-red-200');
    
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className', () => {
      
      // given
      // No setup required

      // when
render(<Message className="custom-class">Custom styled</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('custom-class');
    
    });

    it('maintains base classes with custom className', () => {
      
      // given
      // No setup required

      // when
render(<Message className="custom-class">Custom styled</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('custom-class', 'p-4', 'rounded-lg');
    
    });
  });

  describe('Content Rendering', () => {
    it('renders text content', () => {
      
      // given
      // No setup required

      // when
render(<Message>Simple text</Message>);

      // then
      expect(screen.getByText('Simple text')).toBeInTheDocument();
    
    });

    it('renders complex children', () => {
      
      // given
      // No setup required

      // when
render(
        <Message>
          <div>
            <h3>Title</h3>
            <p>Description</p>
          </div>
        </Message>
      );

      // then
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
    
    });

    it('renders with all props combined', () => {
      
      // given
      // No setup required

      // when
const onClose = jest.fn();
      render(
        <Message
          type="success"
          showIcon
          closable
          bordered
          className="custom"
          onClose={onClose

      // then
      // Add assertions here
    }
        >
          Full featured message
        </Message>
      );

      const message = screen.getByRole('alert');
      expect(message).toHaveClass('custom', 'bg-green-50', 'border');
      expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
      expect(screen.getByText('Full featured message')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has role alert', () => {
      
      // given
      // No setup required

      // when
render(<Message>Accessible message</Message>);

      // then
      expect(screen.getByRole('alert')).toBeInTheDocument();
    
    });

    it('close button has proper aria-label', () => {
      
      // given
      // No setup required

      // when
render(<Message closable>Closable</Message>);

      // then
      expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
    
    });

    it('close button has proper type', () => {
      
      // given
      // No setup required

      // when
render(<Message closable>Closable</Message>);
      const closeButton = screen.getByLabelText('Dismiss');

      // then
      expect(closeButton).toHaveAttribute('type', 'button');
    
    });
  });

  describe('Ref Forwarding', () => {
    it('forwards ref correctly', () => {
      
      // given
      // No setup required

      // when
const ref = React.createRef<HTMLDivElement>();
      render(<Message ref={ref

      // then
      // Add assertions here
    }>Message with ref</Message>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });
});
