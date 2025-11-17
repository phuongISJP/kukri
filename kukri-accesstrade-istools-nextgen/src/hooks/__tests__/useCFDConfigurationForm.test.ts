/**
 * useCFDConfigurationForm Hook Tests
 * Tests multi-step form validation and draft management for CFD rules
 */

import {act, renderHook} from '@testing-library/react';
import {useCFDConfigurationForm} from '../useCFDConfigurationForm';
import {CFDConfiguration} from '@/types/cfd';

const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

describe('useCFDConfigurationForm', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.clearAllTimers();
  });

  const createMockConfiguration = (overrides?: Partial<CFDConfiguration>): CFDConfiguration => ({
    id: 1,
    configLevel: 'GLOBAL',
    campaignId: null,
    siteIds: [],
    minuteThreshold: 10,
    enableDetectMinute: true,
    hourThreshold: 100,
    enableDetectHour: true,
    dayThreshold: 1000,
    enableDetectDay: true,
    enableNotification: true,
    emailRecipients: ['test@example.com'],
    status: true,
    updatedOn: '2024-01-01',
    ...overrides,
  });

  describe('Initialization', () => {
    it('SHOULD initialize with default values WHEN mode is create WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      // then
      expect(result.current.formData.configLevel).toBe('CAMPAIGN');
      expect(result.current.formData.campaignId).toBeNull();
      expect(result.current.formData.siteIds).toBe('');
      expect(result.current.formData.status).toBe(true);
      expect(result.current.currentStep).toBe(0);
      expect(result.current.hasChanges).toBe(false);
    });

    it('SHOULD initialize with rule data WHEN mode is edit and rule provided WHEN condition is met', () => {
      // given
      const rule = createMockConfiguration({
        minuteThreshold: 20,
        campaignId: 100,
        siteIds: [1, 2],
      });

      // when
      const { result } = renderHook(() => useCFDConfigurationForm('edit', rule));

      // then
      expect(result.current.formData.minuteThreshold).toBe('20');
      expect(result.current.formData.campaignId).toBe('100');
      expect(result.current.formData.siteIds).toBe('1,2');
    });

    it('SHOULD initialize email recipients as comma-separated string WHEN rule has array WHEN condition is met', () => {
      // given
      const rule = createMockConfiguration({
        emailRecipients: ['test1@example.com', 'test2@example.com'],
      });

      // when
      const { result } = renderHook(() => useCFDConfigurationForm('edit', rule));

      // then
      expect(result.current.formData.emailRecipients).toBe('test1@example.com, test2@example.com');
    });
  });

  describe('Form Field Updates', () => {
    it('SHOULD update field value WHEN setFieldValue is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      // when
      act(() => {
        result.current.setFieldValue('minuteThreshold', '30');
      });

      // then
      expect(result.current.formData.minuteThreshold).toBe('30');
    });

    it('SHOULD mark form as changed WHEN field is updated WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));
      expect(result.current.hasChanges).toBe(false);

      // when
      act(() => {
        result.current.setFieldValue('minuteThreshold', '30');
      });

      // then
      expect(result.current.hasChanges).toBe(true);
    });

    it('SHOULD clear related errors WHEN threshold field is updated WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('enableDetectMinute', true);
      });
      
      act(() => {
        result.current.validateField('minuteThreshold');
      });

      expect(result.current.errors.minuteThreshold).toBeDefined();

      // when
      act(() => {
        result.current.setFieldValue('minuteThreshold', '10');
      });

      // then
      expect(result.current.errors.minuteThreshold).toBeUndefined();
    });
  });

  describe('Field Validation', () => {
    describe('Campaign ID Validation', () => {
      it('SHOULD require campaignId WHEN configLevel is CAMPAIGN WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('configLevel', 'CAMPAIGN');
        });

        // when
        act(() => {
          result.current.validateField('campaignId');
        });

        // then
        expect(result.current.errors.campaignId).toBeDefined();
      });

      it('SHOULD not require campaignId WHEN configLevel is GLOBAL WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        // when
        act(() => {
          result.current.setFieldValue('configLevel', 'GLOBAL');
        });
        
        act(() => {
          result.current.validateField('campaignId');
        });

        // then
        expect(result.current.errors.campaignId).toBeUndefined();
      });
    });

    describe('Site ID Validation', () => {
      it('SHOULD require siteIds WHEN configLevel is CAMPAIGN_SITE WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('configLevel', 'CAMPAIGN_SITE');
        });

        // when
        act(() => {
          result.current.validateField('siteIds');
        });

        // then
        expect(result.current.errors.siteIds).toBeDefined();
      });

      it('SHOULD validate site IDs are positive integers WHEN siteIds provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('configLevel', 'CAMPAIGN_SITE');
          result.current.setFieldValue('campaignId', '123'); // Required for CAMPAIGN_SITE
          result.current.setFieldValue('siteIds', '-2, abc'); // Only invalid IDs
        });

        // when
        act(() => {
          result.current.validateField('siteIds');
        });

        // then
        expect(result.current.errors.siteIds).toContain('positive integers');
      });

      it('SHOULD accept valid comma-separated site IDs WHEN siteIds provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('configLevel', 'CAMPAIGN_SITE');
          result.current.setFieldValue('siteIds', '1, 2, 3');
        });

        // when
        let isValid: boolean = false;
        act(() => {
          isValid = result.current.validateField('siteIds');
        });

        // then
        expect(isValid).toBe(true);
        expect(result.current.errors.siteIds).toBeUndefined();
      });
    });

    describe('Threshold Validation', () => {
      it('SHOULD require minuteThreshold WHEN enableDetectMinute is true WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('enableDetectMinute', true);
        });

        // when
        act(() => {
          result.current.validateField('minuteThreshold');
        });

        // then
        expect(result.current.errors.minuteThreshold).toContain('greater than 0');
      });

      it('SHOULD require positive minuteThreshold WHEN provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('enableDetectMinute', true);
          result.current.setFieldValue('minuteThreshold', '0');
        });

        // when
        act(() => {
          result.current.validateField('minuteThreshold');
        });

        // then
        expect(result.current.errors.minuteThreshold).toContain('greater than 0');
      });

      it('SHOULD validate hourThreshold >= minuteThreshold WHEN both enabled WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('enableDetectMinute', true);
          result.current.setFieldValue('minuteThreshold', '100');
          result.current.setFieldValue('enableDetectHour', true);
          result.current.setFieldValue('hourThreshold', '50');
        });

        // when
        act(() => {
          result.current.validateField('hourThreshold');
        });

        // then
        expect(result.current.errors.hourThreshold).toContain('must be greater than minute threshold');
      });

      it('SHOULD validate dayThreshold >= hourThreshold WHEN both enabled WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('enableDetectHour', true);
          result.current.setFieldValue('hourThreshold', '100');
          result.current.setFieldValue('enableDetectDay', true);
          result.current.setFieldValue('dayThreshold', '50');
        });

        // when
        act(() => {
          result.current.validateField('dayThreshold');
        });

        // then
        expect(result.current.errors.dayThreshold).toContain('must be greater than hour threshold');
      });

      it('SHOULD validate dayThreshold >= minuteThreshold WHEN hour not enabled WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('enableDetectMinute', true);
          result.current.setFieldValue('minuteThreshold', '100');
          result.current.setFieldValue('enableDetectDay', true);
          result.current.setFieldValue('dayThreshold', '50');
        });

        // when
        act(() => {
          result.current.validateField('dayThreshold');
        });

        // then
        expect(result.current.errors.dayThreshold).toContain('must be greater than minute threshold');
      });
    });

    describe('Email Validation', () => {
      it('SHOULD validate email format WHEN emailRecipients provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('enableNotification', true); // Enable notifications first
          result.current.setFieldValue('emailRecipients', 'valid@example.com, invalid-email');
        });

        // when
        act(() => {
          result.current.validateField('emailRecipients');
        });

        // then
        expect(result.current.errors.emailRecipients).toContain('Invalid email');
      });

      it('SHOULD accept valid comma-separated emails WHEN emailRecipients provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDConfigurationForm('create'));

        act(() => {
          result.current.setFieldValue('emailRecipients', 'test1@example.com, test2@example.com');
        });

        // when
        let isValid: boolean = false;
        act(() => {
          isValid = result.current.validateField('emailRecipients');
        });

        // then
        expect(isValid).toBe(true);
        expect(result.current.errors.emailRecipients).toBeUndefined();
      });
    });
  });

  describe('Step Validation', () => {
    it('SHOULD validate step 0 fields WHEN validateStep(0) is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('configLevel', 'CAMPAIGN');
      });

      // when
      let isValid: boolean = false;
      act(() => {
        isValid = result.current.validateStep(0);
      });

      // then
      expect(isValid).toBe(false);
      expect(result.current.errors.campaignId).toBeDefined();
    });

    it('SHOULD require at least one threshold WHEN validateStep(1) is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      // when
      let isValid: boolean = false;
      act(() => {
        isValid = result.current.validateStep(1);
      });

      // then
      expect(isValid).toBe(false);
      // When no thresholds are enabled, validateStep returns false but doesn't set specific field errors
      expect(Object.keys(result.current.errors).length).toBe(0);
    });

    it('SHOULD validate email format WHEN validateStep(2) is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('enableNotification', true); // Enable notifications first
        result.current.setFieldValue('emailRecipients', 'invalid-email');
      });

      // when
      let isValid: boolean = false;
      act(() => {
        isValid = result.current.validateStep(2);
      });

      // then
      expect(isValid).toBe(false);
      expect(result.current.errors.emailRecipients).toBeDefined();
    });
  });

  describe('Step Navigation', () => {
    it('SHOULD advance to next step WHEN nextStep is called and current step is valid WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('configLevel', 'GLOBAL');
      });

      expect(result.current.currentStep).toBe(0);

      // when
      act(() => {
        result.current.nextStep();
      });

      // then
      expect(result.current.currentStep).toBe(1);
    });

    it('SHOULD not advance WHEN nextStep is called and current step is invalid WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('configLevel', 'CAMPAIGN');
      });

      // when
      act(() => {
        result.current.nextStep();
      });

      // then
      expect(result.current.currentStep).toBe(0);
    });

    it('SHOULD go to previous step WHEN prevStep is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.goToStep(2);
      });

      expect(result.current.currentStep).toBe(2);

      // when
      act(() => {
        result.current.prevStep();
      });

      // then
      expect(result.current.currentStep).toBe(1);
    });

    it('SHOULD not go below step 0 WHEN prevStep is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      // when
      act(() => {
        result.current.prevStep();
      });

      // then
      expect(result.current.currentStep).toBe(0);
    });

    it('SHOULD go to specific step WHEN goToStep is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      // when
      act(() => {
        result.current.goToStep(2);
      });

      // then
      expect(result.current.currentStep).toBe(2);
    });

    it('SHOULD not exceed max step WHEN nextStep is called at last step WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.goToStep(3);
      });

      // when
      act(() => {
        result.current.nextStep();
      });

      // then
      expect(result.current.currentStep).toBe(3);
    });
  });

  describe('Draft Management', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('SHOULD autosave draft WHEN form data changes in create mode WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('minuteThreshold', '50');
      });

      // when
      act(() => {
        jest.advanceTimersByTime(2100);
      });

      // then
      const saved = localStorage.getItem('cfd-rule-form-draft');
      expect(saved).toBeTruthy();
      const parsed = JSON.parse(saved!);
      expect(parsed.minuteThreshold).toBe('50');
    });

    it('SHOULD save draft manually WHEN saveDraft is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('minuteThreshold', '75');
      });

      // when
      act(() => {
        result.current.saveDraft();
      });

      // then
      const saved = localStorage.getItem('cfd-rule-form-draft');
      expect(saved).toBeTruthy();
      const parsed = JSON.parse(saved!);
      expect(parsed.minuteThreshold).toBe('75');
    });

    it('SHOULD load draft WHEN loadDraft is called and draft exists WHEN condition is met', () => {
      // given
      const draftData = {
        configLevel: 'CAMPAIGN',
        minuteThreshold: '99',
        campaignId: '123',
        siteIds: '',
        hourThreshold: '999',
        enableDetectHour: true,
        dayThreshold: '9999',
        enableDetectDay: true,
        enableDetectMinute: true,
        emailRecipients: 'draft@example.com',
        status: true,
      };

      localStorage.setItem('cfd-rule-form-draft', JSON.stringify(draftData));

      // when
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      let loaded = false;
      act(() => {
        loaded = result.current.loadDraft();
      });

      // then
      expect(loaded).toBe(true);
      expect(result.current.formData.minuteThreshold).toBe('99');
      expect(result.current.formData.campaignId).toBe('123');
    });

    it('SHOULD clear draft WHEN clearDraft is called WHEN condition is met', () => {
      // given
      localStorage.setItem('cfd-rule-form-draft', JSON.stringify({ test: 'data' }));

      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      // when
      act(() => {
        result.current.clearDraft();
      });

      // then
      expect(localStorage.getItem('cfd-rule-form-draft')).toBeNull();
    });

    it('SHOULD not autosave WHEN mode is edit WHEN condition is met', () => {
      // given
      const rule = createMockConfiguration();
      const { result } = renderHook(() => useCFDConfigurationForm('edit', rule));

      act(() => {
        result.current.setFieldValue('minuteThreshold', '50');
      });

      // when
      act(() => {
        jest.advanceTimersByTime(2100);
      });

      // then
      const saved = localStorage.getItem('cfd-rule-form-draft');
      expect(saved).toBeNull();
    });
  });

  describe('Form Reset', () => {
    it('SHOULD reset to initial values WHEN resetForm is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('minuteThreshold', '50');
        result.current.setFieldValue('hourThreshold', '500');
        result.current.goToStep(2);
      });

      // when
      act(() => {
        result.current.resetForm();
      });

      // then
      expect(result.current.formData.minuteThreshold).toBe('0');
      expect(result.current.formData.hourThreshold).toBe('0');
      expect(result.current.currentStep).toBe(0);
      expect(result.current.errors).toEqual({});
    });

    it('SHOULD mark as not changed WHEN resetForm is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('minuteThreshold', '50');
      });

      expect(result.current.hasChanges).toBe(true);

      // when
      act(() => {
        result.current.resetForm();
      });

      // then
      expect(result.current.hasChanges).toBe(false);
    });
  });

  describe('Mark As Initial', () => {
    it('SHOULD update initial state WHEN markAsInitial is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDConfigurationForm('create'));

      act(() => {
        result.current.setFieldValue('minuteThreshold', '50');
      });

      expect(result.current.hasChanges).toBe(true);

      // when
      act(() => {
        result.current.markAsInitial();
      });

      // then
      expect(result.current.hasChanges).toBe(false);
    });
  });

  describe('Inheritance Info', () => {
    it('SHOULD provide inheritance info WHEN allRules provided WHEN condition is met', () => {
      // given
      const globalRule = createMockConfiguration({
        id: 1,
        configLevel: 'GLOBAL',
        minuteThreshold: 10,
      });

      // when
      const { result } = renderHook(() =>
        useCFDConfigurationForm('create', null, [globalRule])
      );

      act(() => {
        result.current.applyInheritedDefaults();
      });

      // then
      expect(result.current.inheritanceInfo).toBeDefined();
    });

    it('SHOULD not provide inheritance info WHEN mode is edit WHEN condition is met', () => {
      // given
      const rule = createMockConfiguration();
      const globalRule = createMockConfiguration({ id: 2, configLevel: 'GLOBAL' });

      // when
      const { result } = renderHook(() =>
        useCFDConfigurationForm('edit', rule, [globalRule])
      );

      act(() => {
        result.current.applyInheritedDefaults();
      });

      // then
      expect(result.current.inheritanceInfo).toBeNull();
    });
  });
});
