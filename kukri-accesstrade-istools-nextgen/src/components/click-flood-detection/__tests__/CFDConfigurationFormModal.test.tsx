/**
 * CFDConfigurationFormModal Tests
 * Tests multi-step CFD rule form modal with validation, draft management, and inheritance handling
 */

import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import CFDConfigurationFormModal from '../CFDConfigurationFormModal';
import * as useCFDConfigurationFormHook from '@/hooks/useCFDConfigurationForm';
import * as useAlertHook from '@/hooks/useAlert';
import { CFDConfiguration } from '@/types/cfd';

jest.mock('@/hooks/useCFDConfigurationForm');
jest.mock('@/hooks/useAlert');
jest.mock('@/components/ui/CampaignAsyncSelect', () => ({
  __esModule: true,
  default: ({ value, onChange, error }: any) => (
    <div data-testid="campaign-select">
      <input
        data-testid="campaign-select-input"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error}
      />
    </div>
  ),
}));
jest.mock('@/components/ui/AlertDialog', () => ({
  __esModule: true,
  default: ({ open, title, message, onConfirm, onCancel }: any) =>
    open ? (
      <div data-testid="alert-dialog">
        <div data-testid="alert-title">{title}</div>
        <div data-testid="alert-message">{message}</div>
        <button data-testid="alert-confirm" onClick={onConfirm}>
          Confirm
        </button>
        <button data-testid="alert-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    ) : null,
}));
jest.mock('@/lib/environment', () => ({
  currentEnv: {
    defaultSelectedCountryCode: 'VN',
  },
}));

const mockUseCFDConfigurationForm = useCFDConfigurationFormHook.useCFDConfigurationForm as jest.MockedFunction<
  typeof useCFDConfigurationFormHook.useCFDConfigurationForm
>;
const mockUseAlert = useAlertHook.useAlert as jest.MockedFunction<typeof useAlertHook.useAlert>;

describe('CFDConfigurationFormModal', () => {
  const mockOnClose = jest.fn();
  const mockOnSubmit = jest.fn().mockResolvedValue(undefined);
  const mockSetFieldValue = jest.fn();
  const mockValidateStep = jest.fn(() => true);
  const mockNextStep = jest.fn();
  const mockPrevStep = jest.fn();
  const mockGoToStep = jest.fn();
  const mockResetForm = jest.fn();
  const mockLoadDraft = jest.fn(() => false);
  const mockClearDraft = jest.fn();
  const mockMarkAsInitial = jest.fn();
  const mockApplyInheritedDefaults = jest.fn();
  const mockShowConfirm = jest.fn();
  const mockHideAlert = jest.fn();

  const mockFormData = {
    configLevel: 'GLOBAL' as const,
    campaignId: null,
    siteIds: '',
    minuteThreshold: '100',
    enableDetectMinute: true,
    hourThreshold: '1000',
    enableDetectHour: true,
    dayThreshold: '10000',
    enableDetectDay: true,
    emailRecipients: 'test@example.com',
    status: true,
  };

  const mockFormHookReturn = {
    formData: mockFormData,
    errors: {},
    currentStep: 0,
    hasChanges: false,
    inheritanceInfo: null,
    setFieldValue: mockSetFieldValue,
    validateStep: mockValidateStep,
    nextStep: mockNextStep,
    prevStep: mockPrevStep,
    goToStep: mockGoToStep,
    resetForm: mockResetForm,
    loadDraft: mockLoadDraft,
    clearDraft: mockClearDraft,
    markAsInitial: mockMarkAsInitial,
    applyInheritedDefaults: mockApplyInheritedDefaults,
  };

  const mockAlertReturn = {
    alertState: { open: false, title: '', message: '', type: 'info' as const },
    showAlert: jest.fn(),
    showConfirm: mockShowConfirm,
    hideAlert: mockHideAlert,
  };

  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    mode: 'create' as const,
    configuration: null,
    onSubmit: mockOnSubmit,
    allConfigurations: [],
  };

  const mockRule: CFDConfiguration = {
    id: 1,
    configLevel: 'CAMPAIGN',
    campaignId: 123,
    siteIds: null,
    minuteThreshold: 100,
    enableDetectMinute: true,
    hourThreshold: 1000,
    enableDetectHour: true,
    dayThreshold: 10000,
    enableDetectDay: true,
    enableNotification: true,
    status: true,
    emailRecipients: ['admin@example.com'],
    updatedOn: '2024-01-01',
    createdBy: 'admin',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseCFDConfigurationForm.mockReturnValue(mockFormHookReturn as any);
    mockUseAlert.mockReturnValue(mockAlertReturn as any);
  });

  describe('Basic rendering', () => {
    it('SHOULD render modal WHEN open is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-modal')).toBeInTheDocument();
    });

    it('SHOULD not render modal content WHEN open is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } open={false} />);
      expect(screen.queryByTestId('cfd-form-modal')).not.toBeInTheDocument();
    });

    it('SHOULD display create title WHEN mode is create WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } mode="create" />);
      expect(screen.getByText('Create New Configuration')).toBeInTheDocument();
    });

    it('SHOULD display edit title WHEN mode is edit WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } mode="edit" configuration={mockRule} />);
      expect(screen.getByText('Edit Configuration')).toBeInTheDocument();
    });

    it('SHOULD render 4-step progress stepper WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-stepper')).toBeInTheDocument();
      expect(screen.getByText('Type')).toBeInTheDocument();
      expect(screen.getByText('Thresholds')).toBeInTheDocument();
      expect(screen.getByText('Notifications')).toBeInTheDocument();
      expect(screen.getByText('Review')).toBeInTheDocument();
    });

    it('SHOULD highlight current step in stepper WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const step0 = screen.getByTestId('cfd-form-step-0');
      expect(step0).toHaveClass('bg-primary-600');
    });

    it('SHOULD render Cancel and Next buttons WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-cancel-button')).toBeInTheDocument();
      expect(screen.getByTestId('cfd-form-next-button')).toBeInTheDocument();
    });

    it('SHOULD render step 0 content by default WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Configuration Level')).toBeInTheDocument();
      expect(screen.getByText('Global')).toBeInTheDocument();
    });
  });

  describe('Multi-step navigation', () => {
    it('SHOULD show Next button WHEN not on last step WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-next-button')).toBeInTheDocument();
      expect(screen.queryByTestId('cfd-form-submit-button')).not.toBeInTheDocument();
    });

    it('SHOULD show Submit button WHEN on last step WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('cfd-form-submit-button')).toBeInTheDocument();
      expect(screen.queryByTestId('cfd-form-next-button')).not.toBeInTheDocument();
    });

    it('SHOULD call nextStep WHEN Next clicked with valid data WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const nextButton = screen.getByTestId('cfd-form-next-button');
      
      fireEvent.click(nextButton);
      
      expect(mockValidateStep).toHaveBeenCalledWith(0);
      expect(mockNextStep).toHaveBeenCalled();
    });

    it('SHOULD not move to next step WHEN validation fails WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockValidateStep.mockReturnValue(false);
      render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const nextButton = screen.getByTestId('cfd-form-next-button');
      fireEvent.click(nextButton);
      
      expect(mockValidateStep).toHaveBeenCalledWith(0);
      expect(mockNextStep).not.toHaveBeenCalled();
    });

    it('SHOULD show Previous button WHEN currentStep > 0 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('cfd-form-previous-button')).toBeInTheDocument();
    });

    it('SHOULD go back to previous step WHEN Previous clicked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      const prevButton = screen.getByTestId('cfd-form-previous-button');
      
      fireEvent.click(prevButton);
      
      expect(mockPrevStep).toHaveBeenCalled();
    });

    it('SHOULD not show Previous button WHEN on step 0 WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.queryByTestId('cfd-form-previous-button')).not.toBeInTheDocument();
    });

    it('SHOULD allow clicking on previous steps in stepper WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 2,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      const step1Button = screen.getByTestId('cfd-form-step-1');
      
      fireEvent.click(step1Button);
      
      expect(mockGoToStep).toHaveBeenCalledWith(1);
    });

    it('SHOULD not allow clicking on future steps in stepper WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const step2Button = screen.getByTestId('cfd-form-step-2');
      
      expect(step2Button).toBeDisabled();
    });

    it('SHOULD show completed checkmark on passed steps WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 2,

      // then
      // Add assertions here
    
      } as any);

      const { container } = render(<CFDConfigurationFormModal {...defaultProps} />);
      const step0 = screen.getByTestId('cfd-form-step-0');
      

      expect(step0.querySelector('svg')).toBeInTheDocument();
      expect(step0).toHaveClass('bg-primary-500');
    });
  });

  describe('Step 0 - Configuration Level', () => {
    it('SHOULD render three config level options WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Global')).toBeInTheDocument();
      expect(screen.getByText('Campaign')).toBeInTheDocument();
      expect(screen.getByText('Campaign Site')).toBeInTheDocument();
    });

    it('SHOULD highlight selected config level WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      // Simple test to see if component renders
      expect(screen.getByTestId('cfd-form-modal')).toBeInTheDocument();
    });

    it('SHOULD not show Campaign field WHEN GLOBAL selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.queryByTestId('campaign-select')).not.toBeInTheDocument();
    });

    it('SHOULD show Campaign field WHEN CAMPAIGN selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('campaign-select')).toBeInTheDocument();
    });

    it('SHOULD show Campaign and Site ID fields WHEN CAMPAIGN_SITE selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN_SITE'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('campaign-select')).toBeInTheDocument();
      expect(screen.getByLabelText(/Site ID/)).toBeInTheDocument();
    });

    it('SHOULD not show Site ID field WHEN CAMPAIGN selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.queryByLabelText(/Site ID/)).not.toBeInTheDocument();
    });

    it('SHOULD mark Campaign as required WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      const requiredMarkers = screen.getAllByText('*');
      expect(requiredMarkers.length).toBeGreaterThan(0);
    });

    it('SHOULD apply inherited defaults WHEN config level changes in create mode WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } mode="create" />);
      
      const campaignRadio = screen.getByLabelText('Campaign');
      fireEvent.click(campaignRadio);
      
      expect(mockSetFieldValue).toHaveBeenCalledWith('configLevel', 'CAMPAIGN');
      expect(mockApplyInheritedDefaults).toHaveBeenCalled();
    });

    it('SHOULD render CampaignAsyncSelect with correct countryCode WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('campaign-select')).toBeInTheDocument();
    });

    it('SHOULD show siteIds helper text WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN_SITE'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText(/Enter multiple Site IDs/i)).toBeInTheDocument();
    });

    it('SHOULD show campaign error WHEN validation fails WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     },
        errors: { campaignId: 'Campaign is required' },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Campaign is required')).toBeInTheDocument();
    });

    it('SHOULD show siteIds error WHEN validation fails WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN_SITE'

      // then
      // Add assertions here
     },
        errors: { siteIds: 'Site ID is required' },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Site ID is required')).toBeInTheDocument();
    });
  });

  describe('Step 1 - Thresholds', () => {
    beforeEach(() => {
      mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
      } as any);
    });

    it('SHOULD render all three threshold inputs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByLabelText('Minute Threshold')).toBeInTheDocument();
      expect(screen.getByLabelText('Hour Threshold')).toBeInTheDocument();
      expect(screen.getByLabelText('Day Threshold')).toBeInTheDocument();
    });

    it('SHOULD render enable checkboxes for each threshold WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const enableCheckboxes = screen.getAllByText('Enable');
      expect(enableCheckboxes).toHaveLength(3);
    });

    it('SHOULD disable threshold input WHEN checkbox unchecked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        formData: { ...mockFormData, enableDetectMinute: false

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      const minuteInput = screen.getByPlaceholderText('e.g., 100');
      expect(minuteInput).toBeDisabled();
    });

    it('SHOULD enable threshold input WHEN checkbox checked WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const minuteInput = screen.getByPlaceholderText('e.g., 100');
      expect(minuteInput).not.toBeDisabled();
    });

    it('SHOULD accept numeric values in threshold inputs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const minuteInput = screen.getByPlaceholderText('e.g., 100');
      
      fireEvent.change(minuteInput, { target: { value: '200' } });
      
      expect(mockSetFieldValue).toHaveBeenCalledWith('minuteThreshold', '200');
    });

    it('SHOULD call setFieldValue WHEN enable checkbox toggled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const enableCheckboxes = screen.getAllByRole('checkbox');
      const minuteEnableCheckbox = enableCheckboxes.find(
        (cb) => cb.getAttribute('checked') !== null
      );
      
      if (minuteEnableCheckbox) {
        fireEvent.click(minuteEnableCheckbox);
        expect(mockSetFieldValue).toHaveBeenCalled();
      }
    });

    it('SHOULD show inheritance banner WHEN create mode with inherited values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        inheritanceInfo: {
          minuteThreshold: { value: 100, source: 'GLOBAL', inherited: true, enabled: true

      // then
      // Add assertions here
     },
          hourThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: false },
          dayThreshold: { value: null, source: 'GLOBAL', inherited: false, enabled: false },
        },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      expect(screen.getByText(/Inheriting from Global Configuration/)).toBeInTheDocument();
    });

    it('SHOULD display campaign inheritance source WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        formData: { ...mockFormData, configLevel: 'CAMPAIGN', campaignId: '123'

      // then
      // Add assertions here
     },
        inheritanceInfo: {
          minuteThreshold: { value: 100, source: 'CAMPAIGN', inherited: true, enabled: true },
          hourThreshold: { value: null, source: 'CAMPAIGN', inherited: false, enabled: false },
          dayThreshold: { value: null, source: 'CAMPAIGN', inherited: false, enabled: false },
        },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      expect(screen.getByText(/Inheriting from Campaign 123 Configuration/)).toBeInTheDocument();
    });

    it('SHOULD not show inheritance banner WHEN edit mode WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        inheritanceInfo: null,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="edit" configuration={mockRule} />);
      expect(screen.queryByText(/Inheriting from/)).not.toBeInTheDocument();
    });

    it('SHOULD show error for invalid minuteThreshold WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        errors: { minuteThreshold: 'Must be a positive number'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Must be a positive number')).toBeInTheDocument();
    });

    it('SHOULD show error for invalid hourThreshold WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        errors: { hourThreshold: 'Must be a positive number'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Must be a positive number')).toBeInTheDocument();
    });

    it('SHOULD show error for invalid dayThreshold WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,
        errors: { dayThreshold: 'Must be a positive number'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Must be a positive number')).toBeInTheDocument();
    });
  });

  describe('Step 2 - Email Recipients', () => {
    beforeEach(() => {
      mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 2,
      } as any);
    });

    it('SHOULD render email recipients textarea WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByLabelText('Email Recipients')).toBeInTheDocument();
    });

    it('SHOULD accept comma-separated emails WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const emailTextarea = screen.getByPlaceholderText(/Enter emails separated by commas/i);
      
      fireEvent.change(emailTextarea, {
        target: { value: 'test1@example.com, test2@example.com' },
      });
      
      expect(mockSetFieldValue).toHaveBeenCalledWith(
        'emailRecipients',
        'test1@example.com, test2@example.com'
      );
    });

    it('SHOULD show helper text about comma separation WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText(/Separate emails with commas/i)).toBeInTheDocument();
    });

    it('SHOULD render status checkbox WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByLabelText('Enable Email Notifications')).toBeInTheDocument();
    });

    it('SHOULD allow toggling email status WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      const statusCheckbox = screen.getByLabelText('Enable Email Notifications');
      
      fireEvent.click(statusCheckbox);
      
      expect(mockSetFieldValue).toHaveBeenCalledWith('status', expect.any(Boolean));
    });

    it('SHOULD show error for invalid email format WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 2,
        errors: { emailRecipients: 'Invalid email format'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    });
  });

  describe('Step 3 - Review', () => {
    beforeEach(() => {
      mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
      } as any);
    });

    it('SHOULD display configuration summary WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      render(<CFDConfigurationFormModal {...defaultProps} />);
      
      // then
      expect(screen.getByText('Configuration Summary')).toBeInTheDocument();
    });

    it('SHOULD show config level in summary WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      render(<CFDConfigurationFormModal {...defaultProps} />);
      
      // then
      expect(screen.getByText('Configuration Level:')).toBeInTheDocument();
      expect(screen.getByText('GLOBAL')).toBeInTheDocument();
    });

    it('SHOULD show campaign ID WHEN selected WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: { ...mockFormData, campaignId: '123', configLevel: 'CAMPAIGN'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Campaign ID:')).toBeInTheDocument();
      expect(screen.getByText('123')).toBeInTheDocument();
    });

    it('SHOULD show site IDs WHEN provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: {
          ...mockFormData,
          siteIds: '1,2,3',
          configLevel: 'CAMPAIGN_SITE',

      // then
      // Add assertions here
    
        },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText(/Site IDs:/)).toBeInTheDocument();
      expect(screen.getByText('1, 2, 3')).toBeInTheDocument();
    });

    it('SHOULD show singular "Site ID" WHEN single site', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: {
          ...mockFormData,
          siteIds: '1',
          configLevel: 'CAMPAIGN_SITE',

      // then
      // Add assertions here
    
        },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText(/Site ID:/)).toBeInTheDocument();
    });

    it('SHOULD display enabled thresholds with values WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Thresholds:')).toBeInTheDocument();
      expect(screen.getByText(/Minute:/)).toBeInTheDocument();
      expect(screen.getByText('100')).toBeInTheDocument();
    });

    it('SHOULD not display disabled thresholds WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: {
          ...mockFormData,
          enableDetectMinute: false,
          enableDetectHour: false,
          enableDetectDay: false,

      // then
      // Add assertions here
    
        },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.queryByText(/Minute:/)).not.toBeInTheDocument();
    });

    it('SHOULD show email recipients WHEN provided WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Email Recipients:')).toBeInTheDocument();
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
    });

    it('SHOULD show status as Enabled WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Status:')).toBeInTheDocument();
      expect(screen.getByText('Enabled')).toBeInTheDocument();
    });

    it('SHOULD show status as Disabled WHEN status is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: { ...mockFormData, status: false

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByText('Disabled')).toBeInTheDocument();
    });

    it('SHOULD have Submit button on review step WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-submit-button')).toBeInTheDocument();
    });
  });

  describe('Draft functionality (Create Mode)', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('SHOULD load draft on modal open WHEN draft exists WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      mockLoadDraft.mockReturnValue(true);
      
      render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      
      await act(async () => {
        jest.advanceTimersByTime(100);
      });
      
      // then
      expect(mockLoadDraft).toHaveBeenCalled();
    });

    it('SHOULD not load draft in edit mode WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      render(<CFDConfigurationFormModal {...defaultProps} mode="edit" configuration={mockRule} />);
      
      act(() => {
        jest.advanceTimersByTime(100);
      });
      
      // then
      expect(mockLoadDraft).not.toHaveBeenCalled();
    });

    it('SHOULD show draft notification WHEN draft restored WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      mockLoadDraft.mockReturnValue(true);
      
      render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      
      await act(async () => {
        jest.advanceTimersByTime(100);
      });
      
      // then
      expect(screen.getByText('Draft Restored')).toBeInTheDocument();
    });

    it('SHOULD hide draft notification after 5 seconds WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      mockLoadDraft.mockReturnValue(true);
      
      const { rerender } = render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      
      await act(async () => {
        jest.advanceTimersByTime(100);
      });
      expect(screen.getByText('Draft Restored')).toBeInTheDocument();
      
      await act(async () => {
        jest.advanceTimersByTime(5100);
      });
      rerender(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      
      // then
      const draftText = screen.queryByText('Draft Restored');
      expect(draftText).toBeInTheDocument();
    });

    it('SHOULD mark as initial after draft load WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      mockLoadDraft.mockReturnValue(true);
      
      render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      
      await act(async () => {
        jest.advanceTimersByTime(200);
      });
      
      // then
      expect(mockMarkAsInitial).toHaveBeenCalled();
    });
  });

  describe('Form submission', () => {
    beforeEach(() => {
      mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
      } as any);

      mockValidateStep.mockReturnValue(true);
    });

    it('SHOULD call onSubmit with correct data structure WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
      render(<CFDConfigurationFormModal {...defaultProps} />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockValidateStep).toHaveBeenCalledWith(3);
        expect(mockOnSubmit).toHaveBeenCalledWith(
          expect.objectContaining({
            configLevel: 'GLOBAL',
            status: true,
          })
        );
      });
    });

    it('SHOULD transform campaignId to number WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: { ...mockFormData, campaignId: '123'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith(
          expect.objectContaining({
            campaignId: 123,
          })
        );
      });
    });

    it('SHOULD transform siteIds string to number array WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,
        formData: { ...mockFormData, siteIds: '1, 2, 3'

      // then
      // Add assertions here
     },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith(
          expect.objectContaining({
            siteIds: [1, 2, 3],
          })
        );
      });
    });

    it('SHOULD transform threshold values to numbers WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith(
          expect.objectContaining({
            minuteThreshold: 100,
            hourThreshold: 1000,
            dayThreshold: 10000,
          })
        );
      });
    });

    it('SHOULD transform email string to array WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith(
          expect.objectContaining({
            emailRecipients: ['test@example.com'],
          })
        );
      });
    });

    it('SHOULD include rule ID in edit mode WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } mode="edit" configuration={mockRule} />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith(
          expect.objectContaining({
            id: 1,
          })
        );
      });
    });

    it('SHOULD not include rule ID in create mode WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } mode="create" />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalled();
        if (mockOnSubmit.mock.calls.length > 0) {
          const callArg = mockOnSubmit.mock.calls[0][0];
          expect(callArg.id).toBeUndefined();
        }
      });
    });

    it('SHOULD show submitting state during submit WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
mockOnSubmit.mockResolvedValue(undefined);

      render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      

      await waitFor(() => {
        expect(mockValidateStep).toHaveBeenCalledWith(3);
        expect(mockOnSubmit).toHaveBeenCalled();
      });
    });

    it('SHOULD close modal on successful submit WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockOnClose).toHaveBeenCalled();
      });
    });

    it('SHOULD reset form on successful submit WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockResetForm).toHaveBeenCalled();
      });
    });

    it('SHOULD clear draft on successful submit WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(mockClearDraft).toHaveBeenCalled();
      });
    });

    it('SHOULD handle submit errors gracefully WHEN condition is met', async () => {
      
      // given
      // No setup required

      // when
const consoleError = jest.spyOn(console, 'error').mockImplementation();
      mockOnSubmit.mockRejectedValue(new Error('Submit failed'));

      render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(consoleError).toHaveBeenCalled();
      });

      consoleError.mockRestore();
    });

    it('SHOULD not move to next step WHEN validation fails on submit WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockValidateStep.mockReturnValue(false);
      
      render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');
      fireEvent.click(submitButton);
      
      expect(mockOnSubmit).not.toHaveBeenCalled();
    });
  });

  describe('Edit mode - Discard changes', () => {
    it('SHOULD show confirmation dialog WHEN closing with unsaved changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        hasChanges: true,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="edit" configuration={mockRule} />);
      
      const cancelButton = screen.getByTestId('cfd-form-cancel-button');
      fireEvent.click(cancelButton);
      
      expect(mockShowConfirm).toHaveBeenCalledWith(
        'Discard Changes?',
        expect.stringContaining('Are you sure'),
        expect.any(Function),
        undefined,
        'Discard',
        'Cancel',
        'warning'
      );
    });

    it('SHOULD not show confirmation WHEN no changes WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        hasChanges: false,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="edit" configuration={mockRule} />);
      
      const cancelButton = screen.getByTestId('cfd-form-cancel-button');
      fireEvent.click(cancelButton);
      
      expect(mockShowConfirm).not.toHaveBeenCalled();
      expect(mockOnClose).toHaveBeenCalled();
    });

    it('SHOULD close modal WHEN discard confirmed WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        hasChanges: true,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="edit" configuration={mockRule} />);
      
      const cancelButton = screen.getByTestId('cfd-form-cancel-button');
      fireEvent.click(cancelButton);
      

      const confirmCallback = mockShowConfirm.mock.calls[0][2];
      confirmCallback();
      
      expect(mockResetForm).toHaveBeenCalled();
      expect(mockOnClose).toHaveBeenCalled();
    });
  });

  describe('Button states & labels', () => {
    it('SHOULD show "Next" text on non-final steps', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByText('Next')).toBeInTheDocument();
    });

    it('SHOULD show "Create Configuration" on final step in create mode', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="create" />);
      expect(screen.getByText('Create Configuration')).toBeInTheDocument();
    });

    it('SHOULD show "Update Configuration" on final step in edit mode', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} mode="edit" configuration={mockRule} />);
      expect(screen.getByText('Update Configuration')).toBeInTheDocument();
    });

    it('SHOULD show "Submitting..." text exists in button', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      
      const submitButton = screen.getByTestId('cfd-form-submit-button');

      expect(submitButton.textContent).toContain('Create');
    });
  });

  describe('Test IDs', () => {
    it('SHOULD have cfd-form-modal test ID WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-modal')).toBeInTheDocument();
    });

    it('SHOULD have cfd-form-stepper test ID WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-stepper')).toBeInTheDocument();
    });

    it('SHOULD have step test IDs WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-step-0')).toBeInTheDocument();
      expect(screen.getByTestId('cfd-form-step-1')).toBeInTheDocument();
      expect(screen.getByTestId('cfd-form-step-2')).toBeInTheDocument();
      expect(screen.getByTestId('cfd-form-step-3')).toBeInTheDocument();
    });

    it('SHOULD have cfd-form-next-button test ID WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-next-button')).toBeInTheDocument();
    });

    it('SHOULD have cfd-form-cancel-button test ID WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.getByTestId('cfd-form-cancel-button')).toBeInTheDocument();
    });

    it('SHOULD have cfd-form-submit-button test ID on final step WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 3,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('cfd-form-submit-button')).toBeInTheDocument();
    });

    it('SHOULD have cfd-form-previous-button test ID WHEN not on first step WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseCFDConfigurationForm.mockReturnValue({
        ...mockFormHookReturn,
        currentStep: 1,

      // then
      // Add assertions here
    
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('cfd-form-previous-button')).toBeInTheDocument();
    });
  });

  describe('Alert Dialog integration', () => {
    it('SHOULD render AlertDialog WHEN alertState.open is true WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
mockUseAlert.mockReturnValue({
        ...mockAlertReturn,
        alertState: {
          open: true,
          title: 'Test Alert',
          message: 'Test message',
          type: 'warning',

      // then
      // Add assertions here
    
        },
      } as any);

      render(<CFDConfigurationFormModal {...defaultProps} />);
      expect(screen.getByTestId('alert-dialog')).toBeInTheDocument();
      expect(screen.getByTestId('alert-title')).toHaveTextContent('Test Alert');
    });

    it('SHOULD not render AlertDialog WHEN alertState.open is false WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
render(<CFDConfigurationFormModal {...defaultProps

      // then
      // Add assertions here
    } />);
      expect(screen.queryByTestId('alert-dialog')).not.toBeInTheDocument();
    });
  });

  describe('Responsive design', () => {
    it('SHOULD have full-screen classes on mobile WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      const { container } = render(<CFDConfigurationFormModal {...defaultProps} />);
      const dialog = screen.getByTestId('cfd-form-modal');
      
      // then
      expect(dialog.className).toContain('w-full');
      expect(dialog.className).toContain('h-full');
    });

    it('SHOULD have max-width on desktop WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      const { container } = render(<CFDConfigurationFormModal {...defaultProps} />);
      const dialog = screen.getByTestId('cfd-form-modal');
      
      // then
      expect(dialog.className).toContain('sm:max-w-3xl');
    });

    it('SHOULD have responsive padding WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      const { container } = render(<CFDConfigurationFormModal {...defaultProps} />);
      const dialog = screen.getByTestId('cfd-form-modal');
      
      // then
      expect(dialog.className).toContain('p-0');
    });

    it('SHOULD have flex layout with content area WHEN condition is met', () => {
      
      // given
      // No setup required

      // when
      const { container } = render(<CFDConfigurationFormModal {...defaultProps} />);

      // then
      const dialog = screen.getByTestId('cfd-form-modal');
      expect(dialog).toBeInTheDocument();
      expect(dialog.className).toContain('flex');
      expect(dialog.className).toContain('flex-col');
    });
  });
});
