/**
 * useCFDRuleForm Hook Tests
 * Tests multi-step form validation and draft management for CFD rules
 */

import {act, renderHook} from '@testing-library/react';
import {useCFDRuleForm} from '../useCFDRuleForm';
import {CFDRule} from '@/types/cfd';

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

describe('useCFDRuleForm', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.clearAllTimers();
  });

  const createMockRule = (overrides?: Partial<CFDRule>): CFDRule => ({
    id: 1,
    config_level: 'GLOBAL',
    campaign_id: null,
    site_id: [],
    threshold_minute: 10,
    enable_detect_minute: true,
    threshold_hour: 100,
    enable_detect_hour: true,
    threshold_day: 1000,
    enable_detect_day: true,
    email_recipients: ['test@example.com'],
    status: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    ...overrides,
  });

  describe('Initialization', () => {
    it('SHOULD initialize with default values WHEN mode is create WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useCFDRuleForm('create'));

      // then
      expect(result.current.formData.config_level).toBe('GLOBAL');
      expect(result.current.formData.campaign_id).toBeNull();
      expect(result.current.formData.site_id).toBe('');
      expect(result.current.formData.status).toBe(true);
      expect(result.current.currentStep).toBe(0);
      expect(result.current.hasChanges).toBe(false);
    });

    it('SHOULD initialize with rule data WHEN mode is edit and rule provided WHEN condition is met', () => {
      // given
      const rule = createMockRule({
        threshold_minute: 20,
        campaign_id: 100,
        site_id: [1, 2],
      });

      // when
      const { result } = renderHook(() => useCFDRuleForm('edit', rule));

      // then
      expect(result.current.formData.threshold_minute).toBe('20');
      expect(result.current.formData.campaign_id).toBe('100');
      expect(result.current.formData.site_id).toBe('1,2');
    });

    it('SHOULD initialize email recipients as comma-separated string WHEN rule has array WHEN condition is met', () => {
      // given
      const rule = createMockRule({
        email_recipients: ['test1@example.com', 'test2@example.com'],
      });

      // when
      const { result } = renderHook(() => useCFDRuleForm('edit', rule));

      // then
      expect(result.current.formData.email_recipients).toBe('test1@example.com, test2@example.com');
    });
  });

  describe('Form Field Updates', () => {
    it('SHOULD update field value WHEN setFieldValue is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      // when
      act(() => {
        result.current.setFieldValue('threshold_minute', '30');
      });

      // then
      expect(result.current.formData.threshold_minute).toBe('30');
    });

    it('SHOULD mark form as changed WHEN field is updated WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));
      expect(result.current.hasChanges).toBe(false);

      // when
      act(() => {
        result.current.setFieldValue('threshold_minute', '30');
      });

      // then
      expect(result.current.hasChanges).toBe(true);
    });

    it('SHOULD clear related errors WHEN threshold field is updated WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('enable_detect_minute', true);
      });
      
      act(() => {
        result.current.validateField('threshold_minute');
      });

      expect(result.current.errors.threshold_minute).toBeDefined();

      // when
      act(() => {
        result.current.setFieldValue('threshold_minute', '10');
      });

      // then
      expect(result.current.errors.threshold_minute).toBeUndefined();
    });
  });

  describe('Field Validation', () => {
    describe('Campaign ID Validation', () => {
      it('SHOULD require campaign_id WHEN config_level is CAMPAIGN WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('config_level', 'CAMPAIGN');
        });

        // when
        act(() => {
          result.current.validateField('campaign_id');
        });

        // then
        expect(result.current.errors.campaign_id).toBeDefined();
      });

      it('SHOULD not require campaign_id WHEN config_level is GLOBAL WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        // when
        act(() => {
          result.current.validateField('campaign_id');
        });

        // then
        expect(result.current.errors.campaign_id).toBeUndefined();
      });
    });

    describe('Site ID Validation', () => {
      it('SHOULD require site_id WHEN config_level is CAMPAIGN_SITE WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('config_level', 'CAMPAIGN_SITE');
        });

        // when
        act(() => {
          result.current.validateField('site_id');
        });

        // then
        expect(result.current.errors.site_id).toBeDefined();
      });

      it('SHOULD validate site IDs are positive integers WHEN site_id provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('config_level', 'CAMPAIGN_SITE');
          result.current.setFieldValue('site_id', '1, -2, abc');
        });

        // when
        act(() => {
          result.current.validateField('site_id');
        });

        // then
        expect(result.current.errors.site_id).toContain('positive integers');
      });

      it('SHOULD accept valid comma-separated site IDs WHEN site_id provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('config_level', 'CAMPAIGN_SITE');
          result.current.setFieldValue('site_id', '1, 2, 3');
        });

        // when
        let isValid: boolean = false;
        act(() => {
          isValid = result.current.validateField('site_id');
        });

        // then
        expect(isValid).toBe(true);
        expect(result.current.errors.site_id).toBeUndefined();
      });
    });

    describe('Threshold Validation', () => {
      it('SHOULD require threshold_minute WHEN enable_detect_minute is true WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('enable_detect_minute', true);
        });

        // when
        act(() => {
          result.current.validateField('threshold_minute');
        });

        // then
        expect(result.current.errors.threshold_minute).toContain('required');
      });

      it('SHOULD require positive threshold_minute WHEN provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('enable_detect_minute', true);
          result.current.setFieldValue('threshold_minute', '0');
        });

        // when
        act(() => {
          result.current.validateField('threshold_minute');
        });

        // then
        expect(result.current.errors.threshold_minute).toContain('greater than 0');
      });

      it('SHOULD validate threshold_hour >= threshold_minute WHEN both enabled WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('enable_detect_minute', true);
          result.current.setFieldValue('threshold_minute', '100');
          result.current.setFieldValue('enable_detect_hour', true);
          result.current.setFieldValue('threshold_hour', '50');
        });

        // when
        act(() => {
          result.current.validateField('threshold_hour');
        });

        // then
        expect(result.current.errors.threshold_hour).toContain('≥ minute threshold');
      });

      it('SHOULD validate threshold_day >= threshold_hour WHEN both enabled WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('enable_detect_hour', true);
          result.current.setFieldValue('threshold_hour', '100');
          result.current.setFieldValue('enable_detect_day', true);
          result.current.setFieldValue('threshold_day', '50');
        });

        // when
        act(() => {
          result.current.validateField('threshold_day');
        });

        // then
        expect(result.current.errors.threshold_day).toContain('≥ hour threshold');
      });

      it('SHOULD validate threshold_day >= threshold_minute WHEN hour not enabled WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('enable_detect_minute', true);
          result.current.setFieldValue('threshold_minute', '100');
          result.current.setFieldValue('enable_detect_day', true);
          result.current.setFieldValue('threshold_day', '50');
        });

        // when
        act(() => {
          result.current.validateField('threshold_day');
        });

        // then
        expect(result.current.errors.threshold_day).toContain('≥ minute threshold');
      });
    });

    describe('Email Validation', () => {
      it('SHOULD validate email format WHEN email_recipients provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('email_recipients', 'valid@example.com, invalid-email');
        });

        // when
        act(() => {
          result.current.validateField('email_recipients');
        });

        // then
        expect(result.current.errors.email_recipients).toContain('Invalid email');
      });

      it('SHOULD accept valid comma-separated emails WHEN email_recipients provided WHEN condition is met', () => {
        // given
        const { result } = renderHook(() => useCFDRuleForm('create'));

        act(() => {
          result.current.setFieldValue('email_recipients', 'test1@example.com, test2@example.com');
        });

        // when
        let isValid: boolean = false;
        act(() => {
          isValid = result.current.validateField('email_recipients');
        });

        // then
        expect(isValid).toBe(true);
        expect(result.current.errors.email_recipients).toBeUndefined();
      });
    });
  });

  describe('Step Validation', () => {
    it('SHOULD validate step 0 fields WHEN validateStep(0) is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('config_level', 'CAMPAIGN');
      });

      // when
      let isValid: boolean = false;
      act(() => {
        isValid = result.current.validateStep(0);
      });

      // then
      expect(isValid).toBe(false);
      expect(result.current.errors.campaign_id).toBeDefined();
    });

    it('SHOULD require at least one threshold WHEN validateStep(1) is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      // when
      let isValid: boolean = false;
      act(() => {
        isValid = result.current.validateStep(1);
      });

      // then
      expect(isValid).toBe(false);
      expect(result.current.errors.threshold_minute).toContain('At least one threshold');
    });

    it('SHOULD validate email format WHEN validateStep(2) is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('email_recipients', 'invalid-email');
      });

      // when
      let isValid: boolean = false;
      act(() => {
        isValid = result.current.validateStep(2);
      });

      // then
      expect(isValid).toBe(false);
      expect(result.current.errors.email_recipients).toBeDefined();
    });
  });

  describe('Step Navigation', () => {
    it('SHOULD advance to next step WHEN nextStep is called and current step is valid WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('config_level', 'GLOBAL');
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
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('config_level', 'CAMPAIGN');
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
      const { result } = renderHook(() => useCFDRuleForm('create'));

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
      const { result } = renderHook(() => useCFDRuleForm('create'));

      // when
      act(() => {
        result.current.prevStep();
      });

      // then
      expect(result.current.currentStep).toBe(0);
    });

    it('SHOULD go to specific step WHEN goToStep is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      // when
      act(() => {
        result.current.goToStep(2);
      });

      // then
      expect(result.current.currentStep).toBe(2);
    });

    it('SHOULD not exceed max step WHEN nextStep is called at last step WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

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
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('threshold_minute', '50');
      });

      // when
      act(() => {
        jest.advanceTimersByTime(2100);
      });

      // then
      const saved = localStorage.getItem('cfd-rule-form-draft');
      expect(saved).toBeTruthy();
      const parsed = JSON.parse(saved!);
      expect(parsed.threshold_minute).toBe('50');
    });

    it('SHOULD save draft manually WHEN saveDraft is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('threshold_minute', '75');
      });

      // when
      act(() => {
        result.current.saveDraft();
      });

      // then
      const saved = localStorage.getItem('cfd-rule-form-draft');
      expect(saved).toBeTruthy();
      const parsed = JSON.parse(saved!);
      expect(parsed.threshold_minute).toBe('75');
    });

    it('SHOULD load draft WHEN loadDraft is called and draft exists WHEN condition is met', () => {
      // given
      const draftData = {
        config_level: 'CAMPAIGN',
        threshold_minute: '99',
        campaign_id: '123',
        site_id: '',
        threshold_hour: '999',
        enable_detect_hour: true,
        threshold_day: '9999',
        enable_detect_day: true,
        enable_detect_minute: true,
        email_recipients: 'draft@example.com',
        status: true,
      };

      localStorage.setItem('cfd-rule-form-draft', JSON.stringify(draftData));

      // when
      const { result } = renderHook(() => useCFDRuleForm('create'));

      let loaded = false;
      act(() => {
        loaded = result.current.loadDraft();
      });

      // then
      expect(loaded).toBe(true);
      expect(result.current.formData.threshold_minute).toBe('99');
      expect(result.current.formData.campaign_id).toBe('123');
    });

    it('SHOULD clear draft WHEN clearDraft is called WHEN condition is met', () => {
      // given
      localStorage.setItem('cfd-rule-form-draft', JSON.stringify({ test: 'data' }));

      const { result } = renderHook(() => useCFDRuleForm('create'));

      // when
      act(() => {
        result.current.clearDraft();
      });

      // then
      expect(localStorage.getItem('cfd-rule-form-draft')).toBeNull();
    });

    it('SHOULD not autosave WHEN mode is edit WHEN condition is met', () => {
      // given
      const rule = createMockRule();
      const { result } = renderHook(() => useCFDRuleForm('edit', rule));

      act(() => {
        result.current.setFieldValue('threshold_minute', '50');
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
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('threshold_minute', '50');
        result.current.setFieldValue('threshold_hour', '500');
        result.current.goToStep(2);
      });

      // when
      act(() => {
        result.current.resetForm();
      });

      // then
      expect(result.current.formData.threshold_minute).toBe('');
      expect(result.current.formData.threshold_hour).toBe('');
      expect(result.current.currentStep).toBe(0);
      expect(result.current.errors).toEqual({});
    });

    it('SHOULD mark as not changed WHEN resetForm is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('threshold_minute', '50');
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
      const { result } = renderHook(() => useCFDRuleForm('create'));

      act(() => {
        result.current.setFieldValue('threshold_minute', '50');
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
      const globalRule = createMockRule({
        id: 1,
        config_level: 'GLOBAL',
        threshold_minute: 10,
      });

      // when
      const { result } = renderHook(() =>
        useCFDRuleForm('create', null, [globalRule])
      );

      act(() => {
        result.current.applyInheritedDefaults('CAMPAIGN', 100);
      });

      // then
      expect(result.current.inheritanceInfo).toBeDefined();
    });

    it('SHOULD not provide inheritance info WHEN mode is edit WHEN condition is met', () => {
      // given
      const rule = createMockRule();
      const globalRule = createMockRule({ id: 2, config_level: 'GLOBAL' });

      // when
      const { result } = renderHook(() =>
        useCFDRuleForm('edit', rule, [globalRule])
      );

      act(() => {
        result.current.applyInheritedDefaults('CAMPAIGN', 100);
      });

      // then
      expect(result.current.inheritanceInfo).toBeNull();
    });
  });
});
