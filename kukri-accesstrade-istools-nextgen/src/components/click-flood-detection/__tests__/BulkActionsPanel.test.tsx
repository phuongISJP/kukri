/**
 * BulkActionsPanel Tests
 * Tests bulk action panel functionality for CFD configurations including enable/disable operations
 */

import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { BulkActionsPanel } from '../BulkActionsPanel';

describe('BulkActionsPanel', () => {
  const mockOnBulkAction = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Basic rendering', () => {
    it('SHOULD render panel WHEN selectedCount > 0 WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByText('3 configurations selected')).toBeInTheDocument();
    });

    it('SHOULD return null WHEN selectedCount is 0 WHEN condition is met', () => {
      // when
      const { container } = render(
        <BulkActionsPanel
          selectedCount={0}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(container.firstChild).toBeNull();
    });

    it('SHOULD render Enable button WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByTestId('bulk-enable-button')).toBeInTheDocument();
    });

    it('SHOULD render Disable button WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByTestId('bulk-disable-button')).toBeInTheDocument();
    });
  });

  describe('Selected count display', () => {
    it('SHOULD display singular text WHEN selectedCount is 1 WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={1}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByText('1 configuration selected')).toBeInTheDocument();
    });

    it('SHOULD display plural text WHEN selectedCount > 1 WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={5}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByText('5 configurations selected')).toBeInTheDocument();
    });

    it('SHOULD update count WHEN selectedCount changes WHEN condition is met', () => {
      // given
      const { rerender } = render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      expect(screen.getByText('2 configurations selected')).toBeInTheDocument();

      // when
      rerender(
        <BulkActionsPanel
          selectedCount={10}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByText('10 configurations selected')).toBeInTheDocument();
    });
  });

  describe('Enable action', () => {
    it('SHOULD show confirmation modal WHEN Enable button is clicked WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // then
      expect(screen.getByText('Confirm Bulk Action')).toBeInTheDocument();
      expect(screen.getByText('Enable 3 selected configurations?')).toBeInTheDocument();
    });

    it('SHOULD show singular confirmation WHEN enabling 1 configuration WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={1}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // then
      expect(screen.getByText('Enable 1 selected configuration?')).toBeInTheDocument();
    });

    it('SHOULD call onBulkAction with enable WHEN confirmed WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // when
      const confirmButton = screen.getByTestId('confirm-bulk-action');
      fireEvent.click(confirmButton);

      // then
      await waitFor(() => {
        expect(mockOnBulkAction).toHaveBeenCalledWith({
          type: 'enable',
          configurationIds: [],
        });
      });
    });

    it('SHOULD close modal after enable confirmation WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // when
      const confirmButton = screen.getByTestId('confirm-bulk-action');
      fireEvent.click(confirmButton);

      // then
      await waitFor(() => {
        expect(screen.queryByText('Confirm Bulk Action')).not.toBeInTheDocument();
      });
    });
  });

  describe('Disable action', () => {
    it('SHOULD show confirmation modal WHEN Disable button is clicked WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const disableButton = screen.getByTestId('bulk-disable-button');
      fireEvent.click(disableButton);

      // then
      expect(screen.getByText('Confirm Bulk Action')).toBeInTheDocument();
      expect(screen.getByText('Disable 3 selected configurations?')).toBeInTheDocument();
    });

    it('SHOULD show singular confirmation WHEN disabling 1 configuration WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={1}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const disableButton = screen.getByTestId('bulk-disable-button');
      fireEvent.click(disableButton);

      // then
      expect(screen.getByText('Disable 1 selected configuration?')).toBeInTheDocument();
    });

    it('SHOULD call onBulkAction with disable WHEN confirmed WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={5}
          onBulkAction={mockOnBulkAction}
        />
      );
      const disableButton = screen.getByTestId('bulk-disable-button');
      fireEvent.click(disableButton);

      // when
      const confirmButton = screen.getByTestId('confirm-bulk-action');
      fireEvent.click(confirmButton);

      // then
      await waitFor(() => {
        expect(mockOnBulkAction).toHaveBeenCalledWith({
          type: 'disable',
          configurationIds: [],
        });
      });
    });

    it('SHOULD close modal after disable confirmation WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );
      const disableButton = screen.getByTestId('bulk-disable-button');
      fireEvent.click(disableButton);

      // when
      const confirmButton = screen.getByTestId('confirm-bulk-action');
      fireEvent.click(confirmButton);

      // then
      await waitFor(() => {
        expect(screen.queryByText('Confirm Bulk Action')).not.toBeInTheDocument();
      });
    });
  });

  describe('Cancel action', () => {
    it('SHOULD close modal WHEN Cancel button is clicked WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // when
      const cancelButton = screen.getByTestId('cancel-bulk-action');
      fireEvent.click(cancelButton);

      // then
      await waitFor(() => {
        expect(screen.queryByText('Confirm Bulk Action')).not.toBeInTheDocument();
      });
    });

    it('SHOULD not call onBulkAction WHEN cancelled WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // when
      const cancelButton = screen.getByTestId('cancel-bulk-action');
      fireEvent.click(cancelButton);

      // then
      await waitFor(() => {
        expect(mockOnBulkAction).not.toHaveBeenCalled();
      });
    });

    it('SHOULD reset pending action WHEN cancelled WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);
      const cancelButton = screen.getByTestId('cancel-bulk-action');
      fireEvent.click(cancelButton);

      // when
      const disableButton = screen.getByTestId('bulk-disable-button');
      fireEvent.click(disableButton);

      // then
      expect(screen.getByText('Disable 3 selected configurations?')).toBeInTheDocument();
    });
  });

  describe('Disabled state', () => {
    it('SHOULD not disable buttons by default WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByTestId('bulk-enable-button')).not.toBeDisabled();
      expect(screen.getByTestId('bulk-disable-button')).not.toBeDisabled();
    });

    it('SHOULD disable buttons WHEN disabled prop is true WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
          disabled={true}
        />
      );

      // then
      expect(screen.getByTestId('bulk-enable-button')).toBeDisabled();
      expect(screen.getByTestId('bulk-disable-button')).toBeDisabled();
    });
  });

  describe('Icons', () => {
    it('SHOULD render Power icon in Enable button WHEN condition is met', () => {
      // given
      const { container } = render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const enableButton = screen.getByTestId('bulk-enable-button');
      const icon = enableButton.querySelector('svg');
      
      // then
      expect(icon).toBeInTheDocument();
    });

    it('SHOULD render PowerOff icon in Disable button WHEN condition is met', () => {
      // given
      const { container } = render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const disableButton = screen.getByTestId('bulk-disable-button');
      const icon = disableButton.querySelector('svg');
      
      // then
      expect(icon).toBeInTheDocument();
    });
  });

  describe('Responsive design', () => {
    it('SHOULD have mobile sticky positioning classes WHEN condition is met', () => {
      // when
      const { container } = render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      const panel = screen.getByTestId('bulk-actions-panel');
      expect(panel.className).toContain('fixed');
      expect(panel.className).toContain('bottom-0');
      expect(panel.className).toContain('left-0');
      expect(panel.className).toContain('right-0');
    });

    it('SHOULD have desktop centered positioning classes WHEN condition is met', () => {
      // when
      const { container } = render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      const panel = screen.getByTestId('bulk-actions-panel');
      expect(panel.className).toContain('sm:bottom-4');
      expect(panel.className).toContain('sm:left-1/2');
      expect(panel.className).toContain('sm:-translate-x-1/2');
    });
  });

  describe('Confirmation dialog', () => {
    it('SHOULD not show modal by default WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.queryByText('Confirm Bulk Action')).not.toBeInTheDocument();
    });

    it('SHOULD render modal with proper test ID WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // then
      expect(screen.getByTestId('bulk-confirm-modal')).toBeInTheDocument();
    });

    it('SHOULD render Cancel and Confirm buttons in modal WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // when
      const enableButton = screen.getByTestId('bulk-enable-button');
      fireEvent.click(enableButton);

      // then
      expect(screen.getByTestId('cancel-bulk-action')).toBeInTheDocument();
      expect(screen.getByTestId('confirm-bulk-action')).toBeInTheDocument();
    });
  });

  describe('Action workflow', () => {
    it('SHOULD complete full enable workflow WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={4}
          onBulkAction={mockOnBulkAction}
        />
      );
      fireEvent.click(screen.getByTestId('bulk-enable-button'));
      expect(screen.getByText('Enable 4 selected configurations?')).toBeInTheDocument();

      // when
      fireEvent.click(screen.getByTestId('confirm-bulk-action'));

      // then
      await waitFor(() => {
        expect(mockOnBulkAction).toHaveBeenCalledWith({
          type: 'enable',
          configurationIds: [],
        });
        expect(screen.queryByText('Confirm Bulk Action')).not.toBeInTheDocument();
      });
    });

    it('SHOULD complete full disable workflow WHEN condition is met', async () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={4}
          onBulkAction={mockOnBulkAction}
        />
      );
      fireEvent.click(screen.getByTestId('bulk-disable-button'));
      expect(screen.getByText('Disable 4 selected configurations?')).toBeInTheDocument();

      // when
      fireEvent.click(screen.getByTestId('confirm-bulk-action'));

      // then
      await waitFor(() => {
        expect(mockOnBulkAction).toHaveBeenCalledWith({
          type: 'disable',
          configurationIds: [],
        });
      });
    });

    it('SHOULD handle cancel workflow WHEN condition is met', () => {
      // given
      render(
        <BulkActionsPanel
          selectedCount={3}
          onBulkAction={mockOnBulkAction}
        />
      );
      fireEvent.click(screen.getByTestId('bulk-enable-button'));
      expect(screen.getByText('Confirm Bulk Action')).toBeInTheDocument();

      // when
      fireEvent.click(screen.getByTestId('cancel-bulk-action'));

      // then
      expect(screen.queryByText('Confirm Bulk Action')).not.toBeInTheDocument();
      expect(mockOnBulkAction).not.toHaveBeenCalled();
    });
  });

  describe('Test IDs', () => {
    it('SHOULD have bulk-actions-panel test ID WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByTestId('bulk-actions-panel')).toBeInTheDocument();
    });

    it('SHOULD have bulk-enable-button test ID WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByTestId('bulk-enable-button')).toBeInTheDocument();
    });

    it('SHOULD have bulk-disable-button test ID WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      expect(screen.getByTestId('bulk-disable-button')).toBeInTheDocument();
    });
  });

  describe('Styling', () => {
    it('SHOULD apply panel styling WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      const panel = screen.getByTestId('bulk-actions-panel');
      expect(panel.className).toContain('bg-white');
      expect(panel.className).toContain('shadow-lg');
      expect(panel.className).toContain('z-50');
    });

    it('SHOULD have responsive padding WHEN condition is met', () => {
      // when
      render(
        <BulkActionsPanel
          selectedCount={2}
          onBulkAction={mockOnBulkAction}
        />
      );

      // then
      const panel = screen.getByTestId('bulk-actions-panel');
      expect(panel.className).toContain('p-3');
      expect(panel.className).toContain('sm:p-4');
    });
  });
});
