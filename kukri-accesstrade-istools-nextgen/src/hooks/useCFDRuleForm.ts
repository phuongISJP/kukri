'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { CFDRule, CFDFormMode } from '@/types/cfd';
import { processRuleWithInheritance } from '@/utils/cfdInheritance';

export interface CFDFormData {
  config_level: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  campaign_id: number | null;
  site_id: number[] | null;
  threshold_minute: number | null;
  enable_detect_minute: boolean;
  threshold_hour: number | null;
  enable_detect_hour: boolean;
  threshold_day: number | null;
  enable_detect_day: boolean;
  status: boolean;
  email_recipients: string;
  name?: string;
}

export interface CFDFormErrors {
  [key: string]: string;
}

export interface InheritanceInfo {
  minute: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  hour: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  day: { value: number | null; source: string; inherited: boolean; enabled: boolean };
}

const DEFAULT_FORM_DATA: CFDFormData = {
  config_level: 'GLOBAL',
  campaign_id: null,
  site_id: null,
  threshold_minute: null,
  enable_detect_minute: false,
  threshold_hour: null,
  enable_detect_hour: false,
  threshold_day: null,
  enable_detect_day: false,
  status: true,
  email_recipients: '',
  name: '',
};

export const useCFDRuleForm = (
  mode: CFDFormMode,
  rule?: CFDRule | null,
  _allRules: CFDRule[] = []
) => {
  const [formData, setFormData] = useState<CFDFormData>(DEFAULT_FORM_DATA);
  const [errors, setErrors] = useState<CFDFormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [currentStep, setCurrentStep] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [initialData, setInitialData] = useState<CFDFormData | null>(null);

  // Initialize form data when rule changes
  useEffect(() => {
    if (rule && mode === 'edit') {
      const ruleData: CFDFormData = {
        config_level: rule.config_level,
        campaign_id: rule.campaign_id,
        site_id: rule.site_id,
        threshold_minute: rule.threshold_minute,
        enable_detect_minute: rule.enable_detect_minute,
        threshold_hour: rule.threshold_hour,
        enable_detect_hour: rule.enable_detect_hour,
        threshold_day: rule.threshold_day,
        enable_detect_day: rule.enable_detect_day,
        status: rule.status,
        email_recipients: rule.email_recipients ? rule.email_recipients.join(', ') : '',
        name: rule.name || '',
      };
      setFormData(ruleData);
      setInitialData(ruleData);
    } else if (mode === 'create') {
      setFormData(DEFAULT_FORM_DATA);
      setInitialData(DEFAULT_FORM_DATA);
    }
  }, [rule, mode]);

  // Calculate inheritance info
  const inheritanceInfo = useMemo((): InheritanceInfo => {
    if (mode === 'create' || !rule) {
      return {
        minute: { value: null, source: '', inherited: false, enabled: false },
        hour: { value: null, source: '', inherited: false, enabled: false },
        day: { value: null, source: '', inherited: false, enabled: false },
      };
    }

    const ruleWithInheritance = processRuleWithInheritance(rule);
    return ruleWithInheritance.inheritedThresholds;
  }, [mode, rule]);

  // Track changes
  useEffect(() => {
    if (initialData) {
      const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(initialData);
      setHasChanges(hasFormChanges);
    }
  }, [formData, initialData]);

  // Real-time validation for threshold fields (only for touched fields)
  useEffect(() => {
    const newErrors: CFDFormErrors = { ...errors };

    // Minute threshold validation - only if field has been touched
    if (touchedFields.has('threshold_minute')) {
      if (formData.enable_detect_minute) {
        if (!formData.threshold_minute || formData.threshold_minute <= 0) {
          newErrors.threshold_minute = 'Minute threshold must be a positive integer';
        } else if (!Number.isInteger(formData.threshold_minute)) {
          newErrors.threshold_minute = 'Minute threshold must be a whole number';
        } else if (formData.threshold_minute > 1000000) {
          newErrors.threshold_minute = 'Minute threshold must not exceed 1,000,000';
        } else {
          delete newErrors.threshold_minute;
        }
      } else {
        delete newErrors.threshold_minute;
      }
    }

    // Hour threshold validation - only if field has been touched
    if (touchedFields.has('threshold_hour')) {
      if (formData.enable_detect_hour) {
        if (!formData.threshold_hour || formData.threshold_hour <= 0) {
          newErrors.threshold_hour = 'Hour threshold must be a positive integer';
        } else if (!Number.isInteger(formData.threshold_hour)) {
          newErrors.threshold_hour = 'Hour threshold must be a whole number';
        } else if (formData.threshold_hour > 10000000) {
          newErrors.threshold_hour = 'Hour threshold must not exceed 10,000,000';
        } else {
          delete newErrors.threshold_hour;
        }
      } else {
        delete newErrors.threshold_hour;
      }
    }

    // Day threshold validation - only if field has been touched
    if (touchedFields.has('threshold_day')) {
      if (formData.enable_detect_day) {
        if (!formData.threshold_day || formData.threshold_day <= 0) {
          newErrors.threshold_day = 'Day threshold must be a positive integer';
        } else if (!Number.isInteger(formData.threshold_day)) {
          newErrors.threshold_day = 'Day threshold must be a whole number';
        } else if (formData.threshold_day > 50000000) {
          newErrors.threshold_day = 'Day threshold must not exceed 50,000,000';
        } else {
          delete newErrors.threshold_day;
        }
      } else {
        delete newErrors.threshold_day;
      }
    }

    // Only update errors if they changed
    if (JSON.stringify(newErrors) !== JSON.stringify(errors)) {
      setErrors(newErrors);
    }
  }, [
    formData.threshold_minute,
    formData.enable_detect_minute,
    formData.threshold_hour,
    formData.enable_detect_hour,
    formData.threshold_day,
    formData.enable_detect_day,
    touchedFields,
    errors,
  ]);

  // Set field value and mark as touched
  const setFieldValue = useCallback((field: keyof CFDFormData, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Mark threshold fields as touched when they change
    if (field === 'threshold_minute' || field === 'threshold_hour' || field === 'threshold_day') {
      setTouchedFields(prev => new Set(prev).add(field));
    }
  }, []);

  // Validate step
  const validateStep = useCallback((step: number): boolean => {
    const newErrors: CFDFormErrors = {};

    switch (step) {
      case 0: // Type step
        if (!formData.config_level) {
          newErrors.config_level = 'Configuration level is required';
        }
        if (formData.config_level === 'CAMPAIGN' && !formData.campaign_id) {
          newErrors.campaign_id = 'Campaign is required for campaign-level rules';
        }
        if (formData.config_level === 'CAMPAIGN_SITE') {
          if (!formData.campaign_id || !formData.site_id || formData.site_id.length === 0) {
            newErrors.site_id = 'Campaign and sites are required for campaign-site-level rules';
          } else if (formData.site_id.length > 1000) {
            newErrors.site_id = 'Maximum of 1,000 Site IDs allowed';
          }
        }
        break;

      case 1: // Thresholds step
        // Minute threshold validation
        if (formData.enable_detect_minute) {
          if (!formData.threshold_minute || formData.threshold_minute <= 0) {
            newErrors.threshold_minute = 'Minute threshold must be a positive integer';
          } else if (!Number.isInteger(formData.threshold_minute)) {
            newErrors.threshold_minute = 'Minute threshold must be a whole number';
          } else if (formData.threshold_minute > 1000000) {
            newErrors.threshold_minute = 'Minute threshold must not exceed 1,000,000';
          }
        }

        // Hour threshold validation
        if (formData.enable_detect_hour) {
          if (!formData.threshold_hour || formData.threshold_hour <= 0) {
            newErrors.threshold_hour = 'Hour threshold must be a positive integer';
          } else if (!Number.isInteger(formData.threshold_hour)) {
            newErrors.threshold_hour = 'Hour threshold must be a whole number';
          } else if (formData.threshold_hour > 10000000) {
            newErrors.threshold_hour = 'Hour threshold must not exceed 10,000,000';
          }
        }

        // Day threshold validation
        if (formData.enable_detect_day) {
          if (!formData.threshold_day || formData.threshold_day <= 0) {
            newErrors.threshold_day = 'Day threshold must be a positive integer';
          } else if (!Number.isInteger(formData.threshold_day)) {
            newErrors.threshold_day = 'Day threshold must be a whole number';
          } else if (formData.threshold_day > 50000000) {
            newErrors.threshold_day = 'Day threshold must not exceed 50,000,000';
          }
        }
        break;

      case 2: // Notifications step
        // Trim whitespace and check if empty
        const emailString = formData.email_recipients.trim();

        if (!emailString) {
          newErrors.email_recipients = 'At least one email recipient is required';
        } else {
          // Parse emails: split by comma, trim each, filter empty strings
          const emails = emailString
            .split(',')
            .map(e => e.trim())
            .filter(e => e.length > 0);

          if (emails.length === 0) {
            newErrors.email_recipients = 'At least one valid email recipient is required';
          } else {
            // Validate each email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const invalidEmails = emails.filter(email => !emailRegex.test(email));

            if (invalidEmails.length > 0) {
              newErrors.email_recipients = `Invalid email format: ${invalidEmails.slice(0, 3).join(', ')}${invalidEmails.length > 3 ? '...' : ''}`;
            }
          }
        }
        break;

      case 3: // Review step
        // No validation needed for review step
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Navigation functions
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

  // Reset form
  const resetForm = useCallback(() => {
    setFormData(DEFAULT_FORM_DATA);
    setErrors({});
    setTouchedFields(new Set());
    setCurrentStep(0);
    setHasChanges(false);
    setInitialData(null);
  }, []);

  // Draft functions (placeholder implementations)
  const loadDraft = useCallback((): boolean => {
    // TODO: Implement draft loading from localStorage
    // console.log('Loading draft...');
    return false; // No draft available for now
  }, []);

  const clearDraft = useCallback(() => {
    // TODO: Implement draft clearing
    // console.log('Clearing draft...');
  }, []);

  const markAsInitial = useCallback(() => {
    setInitialData(formData);
    setHasChanges(false);
  }, [formData]);

  // Apply inherited defaults
  const applyInheritedDefaults = useCallback(() => {
    if (inheritanceInfo.minute.inherited && inheritanceInfo.minute.enabled) {
      setFieldValue('threshold_minute', inheritanceInfo.minute.value);
      setFieldValue('enable_detect_minute', true);
    }
    if (inheritanceInfo.hour.inherited && inheritanceInfo.hour.enabled) {
      setFieldValue('threshold_hour', inheritanceInfo.hour.value);
      setFieldValue('enable_detect_hour', true);
    }
    if (inheritanceInfo.day.inherited && inheritanceInfo.day.enabled) {
      setFieldValue('threshold_day', inheritanceInfo.day.value);
      setFieldValue('enable_detect_day', true);
    }
  }, [inheritanceInfo, setFieldValue]);

  return {
    formData,
    errors,
    currentStep,
    hasChanges,
    inheritanceInfo,
    setFieldValue,
    validateStep,
    nextStep,
    prevStep,
    goToStep,
    resetForm,
    loadDraft,
    clearDraft,
    markAsInitial,
    applyInheritedDefaults,
  };
};