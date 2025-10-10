'use client';

import { useState, useCallback, useEffect } from 'react';
import { CFDRule, CFDRuleFormData, CFDRuleFormErrors, CFDFormMode } from '@/types/cfd';

const FORM_STORAGE_KEY = 'cfd-rule-form-draft';

const getInitialFormData = (rule?: CFDRule | null): CFDRuleFormData => {
  if (rule) {
    return {
      config_level: rule.config_level,
      campaign_id: rule.campaign_id?.toString() || null,
      site_id: rule.site_id ? rule.site_id.join(',') : '',
      threshold_minute: rule.threshold_minute?.toString() || '',
      enable_detect_minute: rule.enable_detect_minute,
      threshold_hour: rule.threshold_hour?.toString() || '',
      enable_detect_hour: rule.enable_detect_hour,
      threshold_day: rule.threshold_day?.toString() || '',
      enable_detect_day: rule.enable_detect_day,
      email_recipients: rule.email_recipients.join(', '),
      status: rule.status,
    };
  }

  return {
    config_level: 'GLOBAL',
    campaign_id: null,
    site_id: '',
    threshold_minute: '',
    enable_detect_minute: false,
    threshold_hour: '',
    enable_detect_hour: false,
    threshold_day: '',
    enable_detect_day: false,
    email_recipients: '',
    status: true,
  };
};

interface UseCFDRuleFormReturn {
  formData: CFDRuleFormData;
  errors: CFDRuleFormErrors;
  currentStep: number;
  hasChanges: boolean;
  setFormData: (data: CFDRuleFormData) => void;
  setFieldValue: (field: keyof CFDRuleFormData, value: string | boolean | null) => void;
  validateField: (field: keyof CFDRuleFormData) => boolean;
  validateStep: (step: number) => boolean;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  resetForm: () => void;
  saveDraft: () => void;
  loadDraft: () => boolean;
  clearDraft: () => void;
  markAsInitial: () => void;
}

export const useCFDRuleForm = (
  mode: CFDFormMode,
  rule?: CFDRule | null
): UseCFDRuleFormReturn => {
  const [initialFormData, setInitialFormData] = useState<CFDRuleFormData>(() => getInitialFormData(rule));
  const [formData, setFormData] = useState<CFDRuleFormData>(() => getInitialFormData(rule));
  const [errors, setErrors] = useState<CFDRuleFormErrors>({});
  const [currentStep, setCurrentStep] = useState(0);

  // Helper function to compare form data
  const isFormDataEqual = (data1: CFDRuleFormData, data2: CFDRuleFormData): boolean => {
    return JSON.stringify(data1) === JSON.stringify(data2);
  };

  // Check if form has changes from initial state
  const hasChanges = !isFormDataEqual(formData, initialFormData);

  // Auto-save draft
  useEffect(() => {
    if (mode === 'create') {
      const timer = setTimeout(() => {
        if (typeof window !== 'undefined') {
          localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(formData));
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [formData, mode]);

  const setFieldValue = useCallback((field: keyof CFDRuleFormData, value: string | boolean | null) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };

      // When threshold values or enable flags change, clear related errors
      if (field === 'threshold_minute' || field === 'enable_detect_minute') {
        setErrors(prevErrors => {
          const { threshold_minute: _tm, threshold_hour: _th, threshold_day: _td, ...rest } = prevErrors;
          return rest;
        });
      } else if (field === 'threshold_hour' || field === 'enable_detect_hour') {
        setErrors(prevErrors => {
          const { threshold_hour: _th, threshold_day: _td, ...rest } = prevErrors;
          return rest;
        });
      } else if (field === 'threshold_day' || field === 'enable_detect_day') {
        setErrors(prevErrors => {
          const { threshold_day: _td, ...rest } = prevErrors;
          return rest;
        });
      } else {
        // Clear error for the specific field
        setErrors(prevErrors => ({ ...prevErrors, [field]: undefined }));
      }

      return newData;
    });
  }, []);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  // Convert thresholds to minutes for comparison
  const toMinutes = (value: number, unit: 'minute' | 'hour' | 'day'): number => {
    switch (unit) {
      case 'minute':
        return value;
      case 'hour':
        return value * 60;
      case 'day':
        return value * 1440; // 24 * 60
      default:
        return value;
    }
  };

  const validateField = useCallback((field: keyof CFDRuleFormData): boolean => {
    const newErrors: CFDRuleFormErrors = {};

    switch (field) {
      case 'campaign_id':
        if (formData.config_level !== 'GLOBAL' && !formData.campaign_id) {
          newErrors.campaign_id = 'Campaign is required for Campaign and Site-Specific rules';
        }
        break;

      case 'site_id':
        if (formData.config_level === 'CAMPAIGN_SITE') {
          if (!formData.site_id) {
            newErrors.site_id = 'Site ID is required for Site-Specific rules';
          } else {
            // Split by comma and validate each ID
            const siteIds = formData.site_id.split(',').map(id => id.trim()).filter(id => id);
            const invalidIds = siteIds.filter(id => !/^\d+$/.test(id) || parseInt(id) <= 0);

            if (siteIds.length === 0) {
              newErrors.site_id = 'Site ID is required for Site-Specific rules';
            } else if (invalidIds.length > 0) {
              newErrors.site_id = 'All Site IDs must be positive integers';
            }
          }
        }
        break;

      case 'threshold_minute':
        if (formData.enable_detect_minute && !formData.threshold_minute) {
          newErrors.threshold_minute = 'Minute threshold is required when detection is enabled';
        } else if (formData.threshold_minute && parseInt(formData.threshold_minute) < 1) {
          newErrors.threshold_minute = 'Minute threshold must be greater than 0';
        }
        break;

      case 'threshold_hour':
        if (formData.enable_detect_hour) {
          if (!formData.threshold_hour) {
            newErrors.threshold_hour = 'Hour threshold is required when detection is enabled';
          } else {
            const hourValue = parseInt(formData.threshold_hour);
            if (hourValue < 1) {
              newErrors.threshold_hour = 'Hour threshold must be greater than 0';
            } else if (formData.enable_detect_minute && formData.threshold_minute) {
              const minuteValue = parseInt(formData.threshold_minute);
              const hourInMinutes = toMinutes(hourValue, 'hour');
              const minuteInMinutes = toMinutes(minuteValue, 'minute');
              if (hourInMinutes < minuteInMinutes) {
                newErrors.threshold_hour = 'Hour threshold must be ≥ minute threshold';
              }
            }
          }
        }
        break;

      case 'threshold_day':
        if (formData.enable_detect_day) {
          if (!formData.threshold_day) {
            newErrors.threshold_day = 'Day threshold is required when detection is enabled';
          } else {
            const dayValue = parseInt(formData.threshold_day);
            if (dayValue < 1) {
              newErrors.threshold_day = 'Day threshold must be greater than 0';
            } else {
              const dayInMinutes = toMinutes(dayValue, 'day');

              // Check against hour threshold if enabled
              if (formData.enable_detect_hour && formData.threshold_hour) {
                const hourValue = parseInt(formData.threshold_hour);
                const hourInMinutes = toMinutes(hourValue, 'hour');
                if (dayInMinutes < hourInMinutes) {
                  newErrors.threshold_day = 'Day threshold must be ≥ hour threshold';
                }
              }
              // If hour is disabled but minute is enabled, check against minute threshold
              else if (formData.enable_detect_minute && formData.threshold_minute) {
                const minuteValue = parseInt(formData.threshold_minute);
                const minuteInMinutes = toMinutes(minuteValue, 'minute');
                if (dayInMinutes < minuteInMinutes) {
                  newErrors.threshold_day = 'Day threshold must be ≥ minute threshold';
                }
              }
            }
          }
        }
        break;

      case 'email_recipients':
        if (formData.email_recipients) {
          const emails = formData.email_recipients.split(',').map(e => e.trim());
          const invalidEmails = emails.filter(email => email && !validateEmail(email));
          if (invalidEmails.length > 0) {
            newErrors.email_recipients = `Invalid email(s): ${invalidEmails.join(', ')}`;
          }
        }
        break;
    }

    setErrors(prev => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const validateStep = useCallback((step: number): boolean => {
    let fieldsToValidate: (keyof CFDRuleFormData)[] = [];

    switch (step) {
      case 0: // Step 1: Rule Type & Basic Info
        fieldsToValidate = ['campaign_id', 'site_id'];
        break;
      case 1: // Step 2: Threshold Configuration
        // Validate in order: minute -> hour -> day to ensure cascading validation
        fieldsToValidate = ['threshold_minute', 'threshold_hour', 'threshold_day'];

        // Also check that at least one threshold is enabled
        if (!formData.enable_detect_minute && !formData.enable_detect_hour && !formData.enable_detect_day) {
          setErrors(prev => ({
            ...prev,
            threshold_minute: 'At least one threshold must be enabled'
          }));
          return false;
        }
        break;
      case 2: // Step 3: Email Recipients
        fieldsToValidate = ['email_recipients'];
        break;
    }

    let isValid = true;
    fieldsToValidate.forEach(field => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    return isValid;
  }, [formData, validateField]);

  const nextStep = useCallback(() => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3));
    }
  }, [currentStep, validateStep]);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  }, []);

  const goToStep = useCallback((step: number) => {
    if (step >= 0 && step <= 3) {
      setCurrentStep(step);
    }
  }, []);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
    setCurrentStep(0);
  }, [initialFormData]);

  const saveDraft = useCallback(() => {
    if (mode === 'create' && typeof window !== 'undefined') {
      localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, mode]);

  const loadDraft = useCallback((): boolean => {
    if (mode === 'create' && typeof window !== 'undefined') {
      const draft = localStorage.getItem(FORM_STORAGE_KEY);
      if (draft) {
        try {
          const parsedDraft = JSON.parse(draft);
          setFormData(parsedDraft);
          return true;
        } catch (error) {
          console.error('Failed to load draft:', error);
        }
      }
    }
    return false;
  }, [mode]);

  const clearDraft = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(FORM_STORAGE_KEY);
    }
  }, []);

  const markAsInitial = useCallback(() => {
    setInitialFormData(() => ({ ...formData }));
  }, [formData]);

  return {
    formData,
    errors,
    currentStep,
    hasChanges,
    setFormData,
    setFieldValue,
    validateField,
    validateStep,
    nextStep,
    prevStep,
    goToStep,
    resetForm,
    saveDraft,
    loadDraft,
    clearDraft,
    markAsInitial,
  };
};
