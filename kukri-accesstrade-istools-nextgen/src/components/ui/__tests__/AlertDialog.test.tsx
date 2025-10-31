/**
 * AlertDialog Tests
 * Tests alert dialog component with different alert types and confirmation handling
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import AlertDialog, { AlertType } from '../AlertDialog';

describe('AlertDialog', () => {
  const mockOnClose = jest.fn();
  const mockOnConfirm = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('SHOULD render dialog WHEN open is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Test Title"
          message="Test message"
        />
      );

      expect(screen.getByText('Test Title')).toBeInTheDocument();
      expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    it('SHOULD not render dialog WHEN open is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={false

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Test Title"
          message="Test message"
        />
      );

      expect(screen.queryByText('Test Title')).not.toBeInTheDocument();
    });

    it('SHOULD render with data-testid WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Test Title"
          message="Test message"
        />
      );

      expect(screen.getByTestId('alert-dialog')).toBeInTheDocument();
    });

    it('SHOULD render close button WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Test Title"
          message="Test message"
        />
      );

      expect(screen.getByRole('button', { name: /close/i })).toBeInTheDocument();
    });
  });

  describe('Alert types', () => {
    it('SHOULD render success type with appropriate styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Success"
          message="Operation successful"
          type="success"
        />
      );

      expect(screen.getByText('Success')).toBeInTheDocument();
      expect(screen.getByText('Operation successful')).toBeInTheDocument();
    });

    it('SHOULD render error type with appropriate styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Error"
          message="Operation failed"
          type="error"
        />
      );

      expect(screen.getByText('Error')).toBeInTheDocument();
      expect(screen.getByText('Operation failed')).toBeInTheDocument();
    });

    it('SHOULD render warning type with appropriate styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Warning"
          message="Proceed with caution"
          type="warning"
        />
      );

      expect(screen.getByText('Warning')).toBeInTheDocument();
      expect(screen.getByText('Proceed with caution')).toBeInTheDocument();
    });

    it('SHOULD render info type with appropriate styling WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Information"
          message="Please note"
          type="info"
        />
      );

      expect(screen.getByText('Information')).toBeInTheDocument();
      expect(screen.getByText('Please note')).toBeInTheDocument();
    });

    it('SHOULD default to info type WHEN type is not specified WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Information"
          message="Please note"
        />
      );

      expect(screen.getByText('Information')).toBeInTheDocument();
      expect(screen.getByText('Please note')).toBeInTheDocument();
    });
  });

  describe('Confirm button', () => {
    it('SHOULD render confirm button with default text WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
        />
      );

      expect(screen.getByRole('button', { name: 'OK' })).toBeInTheDocument();
    });

    it('SHOULD render confirm button with custom text WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          confirmText="Proceed"
        />
      );

      expect(screen.getByRole('button', { name: 'Proceed' })).toBeInTheDocument();
    });

    it('SHOULD call onConfirm WHEN confirm button is clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          onConfirm={mockOnConfirm}
        />
      );

      const confirmButton = screen.getByRole('button', { name: 'OK' });
      fireEvent.click(confirmButton);

      await waitFor(() => {
        expect(mockOnConfirm).toHaveBeenCalledTimes(1);
      });
    });

    it('SHOULD call onClose after onConfirm WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          onConfirm={mockOnConfirm}
        />
      );

      const confirmButton = screen.getByRole('button', { name: 'OK' });
      fireEvent.click(confirmButton);

      await waitFor(() => {
        expect(mockOnConfirm).toHaveBeenCalled();
        expect(mockOnClose).toHaveBeenCalledTimes(1);
      });
    });

    it('SHOULD call onClose WHEN confirm is clicked without onConfirm callback WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
        />
      );

      const confirmButton = screen.getByRole('button', { name: 'OK' });
      fireEvent.click(confirmButton);

      await waitFor(() => {
        expect(mockOnClose).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('Cancel button', () => {
    it('SHOULD not render cancel button by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
        />
      );

      expect(screen.queryByRole('button', { name: 'Cancel' })).not.toBeInTheDocument();
    });

    it('SHOULD render cancel button WHEN showCancelButton is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          showCancelButton={true}
        />
      );

      expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    });

    it('SHOULD render cancel button with custom text WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          showCancelButton={true}
          cancelText="Go Back"
        />
      );

      expect(screen.getByRole('button', { name: 'Go Back' })).toBeInTheDocument();
    });

    it('SHOULD call onCancel WHEN cancel button is clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          showCancelButton={true}
          onCancel={mockOnCancel}
        />
      );

      const cancelButton = screen.getByRole('button', { name: 'Cancel' });
      fireEvent.click(cancelButton);

      await waitFor(() => {
        expect(mockOnCancel).toHaveBeenCalledTimes(1);
      });
    });

    it('SHOULD call onClose after onCancel WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          showCancelButton={true}
          onCancel={mockOnCancel}
        />
      );

      const cancelButton = screen.getByRole('button', { name: 'Cancel' });
      fireEvent.click(cancelButton);

      await waitFor(() => {
        expect(mockOnCancel).toHaveBeenCalled();
        expect(mockOnClose).toHaveBeenCalledTimes(1);
      });
    });

    it('SHOULD call onClose WHEN cancel is clicked without onCancel callback WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
          showCancelButton={true}
        />
      );

      const cancelButton = screen.getByRole('button', { name: 'Cancel' });
      fireEvent.click(cancelButton);

      await waitFor(() => {
        expect(mockOnClose).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('Dialog interactions', () => {
    it('SHOULD call onClose WHEN X button is clicked WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(
        <AlertDialog
          open={true

      // then
      // Add assertions here
    }
          onClose={mockOnClose}
          title="Title"
          message="Message"
        />
      );

      const closeButton = screen.getByRole('button', { name: /close/i });
      fireEvent.click(closeButton);

      await waitFor(() => {
        expect(mockOnClose).toHaveBeenCalledTimes(1);
      });
    });
  });
});
