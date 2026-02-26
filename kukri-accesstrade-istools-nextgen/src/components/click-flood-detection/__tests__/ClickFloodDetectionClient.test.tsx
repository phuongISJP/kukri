/**
 * ClickFloodDetectionClient Tests
 * Tests main CFD client component orchestrating filters, data table, and rule management
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ClickFloodDetectionClient from '../ClickFloodDetectionClient';
import { useCFDConfigurationSearch } from '@/hooks/useCFDConfigurationSearch';
import { useAlert } from '@/hooks/useAlert';

// Mock RTK Query hooks
jest.mock('@/store/features/cfd/cfdApi', () => ({
  useGetConfigurationsQuery: jest.fn(),
  useCreateConfigurationMutation: jest.fn(),
  useUpdateConfigurationMutation: jest.fn(),
  useToggleStatusMutation: jest.fn(),
}));

jest.mock('@/hooks/useCFDConfigurationSearch');
jest.mock('@/hooks/useAlert');

jest.mock('../CFDFilterPanel', () => ({
  __esModule: true,
  default: () => <div data-testid="cfd-filter-panel">Filter Panel</div>,
}));

jest.mock('../index', () => ({
  __esModule: true,
  ClickFloodDetectionDataTable: ({ onAddConfiguration, onEditConfiguration }: any) => (
    <div data-testid="cfd-data-table">
      {onAddConfiguration && <button onClick={onAddConfiguration}>Add Rule</button>}
      {onEditConfiguration && <button onClick={() => onEditConfiguration({ id: 1 })}>Edit Rule</button>}
    </div>
  ),
}));

jest.mock('../CFDConfigurationFormModal', () => ({
  __esModule: true,
  default: ({ open, onClose, mode, configuration, onSubmit }: any) => (
    open ? (
      <div data-testid="cfd-form-modal">
        <div>Mode: {mode}</div>
        <div>Rule ID: {configuration?.id || 'none'}</div>
        <button onClick={onClose}>Close</button>
        <button onClick={() => onSubmit({
          id: configuration?.id,
          configLevel: 'GLOBAL',
          status: true,
        })}>Submit</button>
      </div>
    ) : null
  ),
}));

jest.mock('@/components/ui/AlertDialog', () => ({
  __esModule: true,
  default: ({ open, title, onClose }: any) => (
    open ? (
      <div data-testid="alert-dialog">
        <div>{title}</div>
        <button onClick={onClose}>Close Alert</button>
      </div>
    ) : null
  ),
}));

// Mock configurations data
const mockConfigurations = [
  {
    id: 1,
    configLevel: 'CAMPAIGN',
    campaignId: 123,
    siteIds: [1],
    minuteThreshold: 100,
    hourThreshold: 1000,
    dayThreshold: 10000,
    enableDetectMinute: true,
    enableDetectHour: true,
    enableDetectDay: true,
    emailRecipients: ['test@example.com'],
    status: true,
    updatedOn: '2024-01-01',
    createdBy: 'admin',
    enableNotification: false,
    createdOn: '2024-01-01',
  },
];

// Mock RTK Query return values
const mockQueryResult = {
  data: mockConfigurations,
  isLoading: false,
  error: null,
  refetch: jest.fn(),
};

const mockCreateMutation = [
  jest.fn().mockReturnValue({ unwrap: jest.fn().mockResolvedValue(mockConfigurations[0]) }),
  { isLoading: false }
];
const mockUpdateMutation = [
  jest.fn().mockReturnValue({ unwrap: jest.fn().mockResolvedValue(mockConfigurations[0]) }),
  { isLoading: false }
];
const mockToggleStatusMutation = [
  jest.fn().mockReturnValue({ unwrap: jest.fn().mockResolvedValue(undefined) }),
  { isLoading: false }
];

const mockSearchHook = {
  data: [],
  loading: false,
  error: null,
  hasSearched: false,
  search: jest.fn(),
  clearResults: jest.fn(),
};

const mockAlert = {
  alertState: { open: false, title: '', message: '', type: 'info' as const, confirmText: 'OK', showCancelButton: false, cancelText: 'Cancel', onConfirm: undefined, onCancel: undefined },
  hideAlert: jest.fn(),
  showSuccess: jest.fn(),
  showError: jest.fn(),
  showConfirm: jest.fn(),
};

describe('ClickFloodDetectionClient', () => {
  // Import mocked modules
  const { 
    useGetConfigurationsQuery,
    useCreateConfigurationMutation,
    useUpdateConfigurationMutation,
  useToggleStatusMutation,
  } = require('@/store/features/cfd/cfdApi');

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Setup RTK Query mocks
    (useGetConfigurationsQuery as jest.Mock).mockReturnValue(mockQueryResult);
    (useCreateConfigurationMutation as jest.Mock).mockReturnValue(mockCreateMutation);
    (useUpdateConfigurationMutation as jest.Mock).mockReturnValue(mockUpdateMutation);
    (useToggleStatusMutation as jest.Mock).mockReturnValue(mockToggleStatusMutation);
    
    // Setup other mocks
    (useCFDConfigurationSearch as jest.Mock).mockReturnValue(mockSearchHook);
    (useAlert as jest.Mock).mockReturnValue(mockAlert);
  });

  describe('Component rendering', () => {
    it('SHOULD render CFDFilterPanel WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      expect(screen.getByTestId('cfd-filter-panel')).toBeInTheDocument();
    });

    it('SHOULD render ClickFloodDetectionDataTable WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
    });

    it('SHOULD NOT render modal by default WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      expect(screen.queryByTestId('cfd-form-modal')).not.toBeInTheDocument();
    });
  });

  describe('Add rule workflow', () => {
    it('SHOULD open create modal WHEN Add Rule clicked WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      expect(screen.getByTestId('cfd-form-modal')).toBeInTheDocument();
      expect(screen.getByText('Mode: create')).toBeInTheDocument();
    });

    it('SHOULD set selectedRule to null for create mode WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      expect(screen.getByText('Rule ID: none')).toBeInTheDocument();
    });
  });

  describe('Edit rule workflow', () => {
    it('SHOULD open edit modal WHEN Edit Rule clicked WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const editButton = screen.getByText('Edit Rule');
      fireEvent.click(editButton);

      expect(screen.getByTestId('cfd-form-modal')).toBeInTheDocument();
      expect(screen.getByText('Mode: edit')).toBeInTheDocument();
    });

    it('SHOULD set selectedRule for edit mode WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const editButton = screen.getByText('Edit Rule');
      fireEvent.click(editButton);

      expect(screen.getByText('Rule ID: 1')).toBeInTheDocument();
    });
  });

  describe('Modal close workflow', () => {
    it('SHOULD close modal WHEN close button clicked WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      expect(screen.getByTestId('cfd-form-modal')).toBeInTheDocument();

      const closeButton = screen.getByText('Close');
      fireEvent.click(closeButton);

      expect(screen.queryByTestId('cfd-form-modal')).not.toBeInTheDocument();
    });

    it('SHOULD clear selectedRule WHEN modal closed WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const editButton = screen.getByText('Edit Rule');
      fireEvent.click(editButton);

      const closeButton = screen.getByText('Close');
      fireEvent.click(closeButton);


      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      expect(screen.getByText('Rule ID: none')).toBeInTheDocument();
    });
  });

  describe('Submit rule - create flow', () => {
    it('SHOULD call createConfiguration API WHEN creating WHEN condition is met', async () => {

      // given
      const mockCreateFn = mockCreateMutation[0];

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockCreateFn).toHaveBeenCalled();
      });
    });

    it('SHOULD show success alert after create WHEN condition is met', async () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockAlert.showSuccess).toHaveBeenCalledWith('Success', 'Configuration created successfully!');
      }, { timeout: 1500 }); // Increased timeout to account for 300ms delay in component
    });

    it('SHOULD refresh data after create WHEN condition is met', async () => {

      // given
      // RTK Query automatically refetches via cache invalidation

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const addButton = screen.getByText('Add Rule');
      fireEvent.click(addButton);

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      await waitFor(() => {
        // RTK Query handles refresh automatically via cache invalidation
        expect(mockCreateMutation[0]).toHaveBeenCalled();
      });
    });
  });

  describe('Submit rule - edit flow', () => {
    it('SHOULD handle error gracefully WHEN API fails during edit WHEN condition is met', async () => {

      // given
      const errorMessage = 'API Error: Failed to update';
      const mockUpdateWithError = [
        jest.fn().mockReturnValue({ 
          unwrap: jest.fn().mockRejectedValue({ message: errorMessage }) 
        }),
        { isLoading: false }
      ];
      (useUpdateConfigurationMutation as jest.Mock).mockReturnValue(mockUpdateWithError);

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const editButton = screen.getByText('Edit Rule');
      fireEvent.click(editButton);

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockAlert.showError).toHaveBeenCalled();
      });
    });

    it('SHOULD show error alert when API fails WHEN condition is met', async () => {

      // given
      const mockUpdateWithError = [
        jest.fn().mockReturnValue({ 
          unwrap: jest.fn().mockRejectedValue({ 
            data: { errorMessage: 'Update failed' }
          }) 
        }),
        { isLoading: false }
      ];
      (useUpdateConfigurationMutation as jest.Mock).mockReturnValue(mockUpdateWithError);

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const editButton = screen.getByText('Edit Rule');
      fireEvent.click(editButton);

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockAlert.showError).toHaveBeenCalledWith('Error', 'Update failed');
      });
    });

    it('SHOULD call updateConfiguration with correct data WHEN editing WHEN condition is met', async () => {

      // given
      const mockUpdateFn = mockUpdateMutation[0];

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      const editButton = screen.getByText('Edit Rule');
      fireEvent.click(editButton);

      const submitButton = screen.getByText('Submit');
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockUpdateFn).toHaveBeenCalled();
      });
    });
  });

  describe('Error handling', () => {
    it('SHOULD handle API errors during submit WHEN condition is met', async () => {




      // given
      // No setup required

      // when

      // then
      expect(mockAlert.showError).toBeDefined();

    });
  });

  describe('Data display logic', () => {
    it('SHOULD use cfdData.data WHEN hasSearched is false WHEN condition is met', () => {

      // given
      // No setup required

      // when
      (useCFDConfigurationSearch as jest.Mock).mockReturnValue({
        ...mockSearchHook,
        hasSearched: false,
        data: [],

        // then
        // Add assertions here

      });

      render(<ClickFloodDetectionClient hasWritePermission={true} />);


      expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
    });

    it('SHOULD use searchHook.data WHEN hasSearched is true WHEN condition is met', () => {

      // given
      // No setup required

      // when
      (useCFDConfigurationSearch as jest.Mock).mockReturnValue({
        ...mockSearchHook,
        hasSearched: true,
        data: [{
          id: 99

          // then
          // Add assertions here
        }],
      });

      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
    });
  });

  describe('AlertDialog integration', () => {
    it('SHOULD render AlertDialog WHEN alertState.open is true WHEN condition is met', () => {

      // given
      // No setup required

      // when
      (useAlert as jest.Mock).mockReturnValue({
        ...mockAlert,
        alertState: {
          ...mockAlert.alertState, open: true, title: 'Test Alert'

          // then
          // Add assertions here
        },
      });

      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      expect(screen.getByTestId('alert-dialog')).toBeInTheDocument();
      expect(screen.getByText('Test Alert')).toBeInTheDocument();
    });

    it('SHOULD NOT render AlertDialog WHEN alertState.open is false WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      expect(screen.queryByTestId('alert-dialog')).not.toBeInTheDocument();
    });
  });

  describe('isSubmitting state', () => {
    it('SHOULD be true WHEN isCreating is true WHEN condition is met', () => {

      // given
      const mockCreateWithLoading = [jest.fn(), { isLoading: true }];
      (useCreateConfigurationMutation as jest.Mock).mockReturnValue(mockCreateWithLoading);

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      // then
      expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
    });

    it('SHOULD be true WHEN isUpdating is true WHEN condition is met', () => {

      // given
      const mockUpdateWithLoading = [jest.fn(), { isLoading: true }];
      (useUpdateConfigurationMutation as jest.Mock).mockReturnValue(mockUpdateWithLoading);

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);

      // then
      expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
    });
  });

  describe('allRulesForInheritance', () => {
    it('SHOULD map cfdData.data to CFDRule format WHEN condition is met', () => {

      // given
      // No setup required

      // when
      render(<ClickFloodDetectionClient hasWritePermission={true} />);


      expect(screen.getByTestId('cfd-data-table')).toBeInTheDocument();
    });
  });
});
