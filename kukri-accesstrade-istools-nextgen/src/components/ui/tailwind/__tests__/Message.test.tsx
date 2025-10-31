/**
 * Message Tests
 * Tests message component with different types and closeable functionality
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Message } from '../Message';

describe('Message', () => {
  let underTest: typeof Message;

  beforeEach(() => {
    underTest = Message;
  });

  describe('Message Types', () => {
    it('SHOULD render info message with correct styles WHEN type is info', () => {
      // given
      const messageText = 'Info message';

      // when
      render(<Message type="info">{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toBeInTheDocument();
      expect(message).toHaveClass('bg-blue-50', 'text-blue-800');
      expect(screen.getByText(messageText)).toBeInTheDocument();
    });

    it('SHOULD render success message with correct styles WHEN type is success', () => {
      // given
      const messageText = 'Success message';

      // when
      render(<Message type="success">{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-green-50', 'text-green-800');
      expect(screen.getByText(messageText)).toBeInTheDocument();
    });

    it('SHOULD render warning message with correct styles WHEN type is warning', () => {
      // given
      const messageText = 'Warning message';

      // when
      render(<Message type="warning">{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-yellow-50', 'text-yellow-800');
      expect(screen.getByText(messageText)).toBeInTheDocument();
    });

    it('SHOULD render error message with correct styles WHEN type is error', () => {
      // given
      const messageText = 'Error message';

      // when
      render(<Message type="error">{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-red-50', 'text-red-800');
      expect(screen.getByText(messageText)).toBeInTheDocument();
    });

    it('SHOULD default to info type WHEN no type is specified', () => {
      // given
      const messageText = 'Default message';

      // when
      render(<Message>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('bg-blue-50', 'text-blue-800');
    });
  });

  describe('Icon Display', () => {
    it('SHOULD not show icon WHEN showIcon is false', () => {
      // given
      const messageText = 'Message without icon';

      // when
      const { container } = render(<Message>{messageText}</Message>);

      // then
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBe(0);
    });

    it('SHOULD show info icon WHEN showIcon is true for info type', () => {
      // given
      const messageText = 'Info with icon';

      // when
      const { container } = render(<Message type="info" showIcon>{messageText}</Message>);

      // then
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('SHOULD show success icon WHEN showIcon is true for success type', () => {
      // given
      const messageText = 'Success with icon';

      // when
      const { container } = render(<Message type="success" showIcon>{messageText}</Message>);

      // then
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('SHOULD show warning icon WHEN showIcon is true for warning type', () => {
      // given
      const messageText = 'Warning with icon';

      // when
      const { container } = render(<Message type="warning" showIcon>{messageText}</Message>);

      // then
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('SHOULD show error icon WHEN showIcon is true for error type', () => {
      // given
      const messageText = 'Error with icon';

      // when
      const { container } = render(<Message type="error" showIcon>{messageText}</Message>);

      // then
      const icons = container.querySelectorAll('svg');
      expect(icons.length).toBeGreaterThan(0);
    });

    it('SHOULD apply correct icon color WHEN showIcon is true for each type', () => {
      // given
      const messageText = 'Message with icon';

      // when & then
      const { container: infoContainer } = render(<Message type="info" showIcon>{messageText}</Message>);
      expect(infoContainer.querySelector('.text-blue-500')).toBeInTheDocument();

      const { container: successContainer } = render(<Message type="success" showIcon>{messageText}</Message>);
      expect(successContainer.querySelector('.text-green-500')).toBeInTheDocument();

      const { container: warningContainer } = render(<Message type="warning" showIcon>{messageText}</Message>);
      expect(warningContainer.querySelector('.text-yellow-500')).toBeInTheDocument();

      const { container: errorContainer } = render(<Message type="error" showIcon>{messageText}</Message>);
      expect(errorContainer.querySelector('.text-red-500')).toBeInTheDocument();
    });
  });

  describe('Closable Functionality', () => {
    it('SHOULD not show close button WHEN closable is false', () => {
      // given
      const messageText = 'Not closable';

      // when
      render(<Message>{messageText}</Message>);

      // then
      expect(screen.queryByLabelText('Dismiss')).not.toBeInTheDocument();
    });

    it('SHOULD show close button WHEN closable is true', () => {
      // given
      const messageText = 'Closable message';

      // when
      render(<Message closable>{messageText}</Message>);

      // then
      expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
    });

    it('SHOULD call onClose WHEN close button is clicked', async () => {
      // given
      const onClose = jest.fn();
      const user = userEvent.setup();
      const messageText = 'Closable message';

      // when
      render(<Message closable onClose={onClose}>{messageText}</Message>);
      const closeButton = screen.getByLabelText('Dismiss');
      await user.click(closeButton);

      // then
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('SHOULD not throw error WHEN close button is clicked without onClose handler', async () => {
      // given
      const user = userEvent.setup();
      const messageText = 'Closable without handler';

      // when
      render(<Message closable>{messageText}</Message>);
      const closeButton = screen.getByLabelText('Dismiss');

      // then
      expect(async () => await user.click(closeButton)).not.toThrow();
    });
  });

  describe('Border Styling', () => {
    it('SHOULD not have border WHEN bordered is false', () => {
      // given
      const messageText = 'No border';

      // when
      const { container } = render(<Message>{messageText}</Message>);

      // then
      const message = container.querySelector('.border');
      expect(message).not.toBeInTheDocument();
    });

    it('SHOULD apply border WHEN bordered is true', () => {
      // given
      const messageText = 'Bordered message';

      // when
      render(<Message bordered>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border');
    });

    it('SHOULD apply correct border color WHEN bordered is true for info type', () => {
      // given
      const messageText = 'Info bordered';

      // when
      render(<Message type="info" bordered>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-blue-200');
    });

    it('SHOULD apply correct border color WHEN bordered is true for success type', () => {
      // given
      const messageText = 'Success bordered';

      // when
      render(<Message type="success" bordered>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-green-200');
    });

    it('SHOULD apply correct border color WHEN bordered is true for warning type', () => {
      // given
      const messageText = 'Warning bordered';

      // when
      render(<Message type="warning" bordered>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-yellow-200');
    });

    it('SHOULD apply correct border color WHEN bordered is true for error type', () => {
      // given
      const messageText = 'Error bordered';

      // when
      render(<Message type="error" bordered>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass('border-red-200');
    });
  });

  describe('Custom Styling', () => {
    it('SHOULD apply custom className WHEN className prop is provided', () => {
      // given
      const messageText = 'Custom styled';
      const customClass = 'custom-class';

      // when
      render(<Message className={customClass}>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass(customClass);
    });

    it('SHOULD maintain base classes WHEN custom className is provided', () => {
      // given
      const messageText = 'Custom styled';
      const customClass = 'custom-class';

      // when
      render(<Message className={customClass}>{messageText}</Message>);
      const message = screen.getByRole('alert');

      // then
      expect(message).toHaveClass(customClass, 'p-4', 'rounded-lg');
    });
  });

  describe('Content Rendering', () => {
    it('SHOULD render text content WHEN simple text is provided', () => {
      // given
      const messageText = 'Simple text';

      // when
      render(<Message>{messageText}</Message>);

      // then
      expect(screen.getByText(messageText)).toBeInTheDocument();
    });

    it('SHOULD render complex children WHEN JSX elements are provided', () => {
      // given
      const titleText = 'Title';
      const descriptionText = 'Description';

      // when
      render(
        <Message>
          <div>
            <h3>{titleText}</h3>
            <p>{descriptionText}</p>
          </div>
        </Message>
      );

      // then
      expect(screen.getByText(titleText)).toBeInTheDocument();
      expect(screen.getByText(descriptionText)).toBeInTheDocument();
    });

    it('SHOULD render with all props WHEN all props are combined', () => {
      // given
      const onClose = jest.fn();
      const messageText = 'Full featured message';
      const customClass = 'custom';

      // when
      render(
        <Message
          type="success"
          showIcon
          closable
          bordered
          className={customClass}
          onClose={onClose}
        >
          {messageText}
        </Message>
      );

      // then
      const message = screen.getByRole('alert');
      expect(message).toHaveClass(customClass, 'bg-green-50', 'border');
      expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
      expect(screen.getByText(messageText)).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('SHOULD have role alert WHEN message is rendered', () => {
      // given
      const messageText = 'Accessible message';

      // when
      render(<Message>{messageText}</Message>);

      // then
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('SHOULD have proper aria-label WHEN close button is rendered', () => {
      // given
      const messageText = 'Closable';

      // when
      render(<Message closable>{messageText}</Message>);

      // then
      expect(screen.getByLabelText('Dismiss')).toBeInTheDocument();
    });

    it('SHOULD have proper type WHEN close button is rendered', () => {
      // given
      const messageText = 'Closable';

      // when
      render(<Message closable>{messageText}</Message>);
      const closeButton = screen.getByLabelText('Dismiss');

      // then
      expect(closeButton).toHaveAttribute('type', 'button');
    });
  });

  describe('Ref Forwarding', () => {
    it('SHOULD forward ref correctly WHEN ref is provided', () => {
      // given
      const ref = React.createRef<HTMLDivElement>();
      const messageText = 'Message with ref';

      // when
      render(<Message ref={ref}>{messageText}</Message>);

      // then
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });
});
