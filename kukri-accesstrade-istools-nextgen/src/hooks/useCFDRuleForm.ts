'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { CFDRule, CFDFormMode } from '@/types/cfd';
import { processRuleWithInheritance } from '@/utils/cfdInheritance';

export interface CFDFormData {
  config_level: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  campaign_id: string | null;
  site_id: string;
  threshold_minute: string;
  enable_detect_minute: boolean;
  threshold_hour: string;
  enable_detect_hour: boolean;
  threshold_day: string;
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
  site_id: '',
  threshold_minute: '',
  enable_detect_minute: false,
  threshold_hour: '',
  enable_detect_hour: false,
  threshold_day: '',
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

  useEffect(() => {
    if (rule && mode === 'edit') {
      const ruleData: CFDFormData = {
        config_level: rule.config_level,
        campaign_id: rule.campaign_id ? String(rule.campaign_id) : null,
        site_id: rule.site_id && rule.site_id.length > 0 ? rule.site_id.join(',') : '',
        threshold_minute: rule.threshold_minute ? String(rule.threshold_minute) : '',
        enable_detect_minute: rule.enable_detect_minute,
        threshold_hour: rule.threshold_hour ? String(rule.threshold_hour) : '',
        enable_detect_hour: rule.enable_detect_hour,
        threshold_day: rule.threshold_day ? String(rule.threshold_day) : '',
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

  const inheritanceInfo = useMemo((): InheritanceInfo | null => {
    if (mode === 'edit') {
      return null;
    }
    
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


  useEffect(() => {
    if (initialData) {
      const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(initialData);
      setHasChanges(hasFormChanges);
    }
  }, [formData, initialData]);


  useEffect(() => {
    if (mode !== 'create' || typeof window === 'undefined') return;
    
    const timer = setTimeout(() => {
      try {
        localStorage.setItem('cfd-rule-form-draft', JSON.stringify(formData));
      } catch (error) {
        console.error('Failed to autosave draft:', error);
      }
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [formData, mode]);


  useEffect(() => {
    const newErrors: CFDFormErrors = { ...errors };


    if (touchedFields.has('threshold_minute')) {
      if (formData.enable_detect_minute) {
        if (!formData.threshold_minute || formData.threshold_minute.trim() === '') {
          newErrors.threshold_minute = 'Minute threshold is required';
        } else {
          const val = parseFloat(formData.threshold_minute);
          if (val <= 0) {
            newErrors.threshold_minute = 'Minute threshold must be greater than 0';
          } else if (!Number.isInteger(val)) {
            newErrors.threshold_minute = 'Minute threshold must be a whole number';
          } else if (val > 1000000) {
            newErrors.threshold_minute = 'Minute threshold must not exceed 1,000,000';
          } else {
            delete newErrors.threshold_minute;
          }
        }
      } else {
        delete newErrors.threshold_minute;
      }
    }


    if (touchedFields.has('threshold_hour')) {
      if (formData.enable_detect_hour) {
        if (!formData.threshold_hour || formData.threshold_hour.trim() === '') {
          newErrors.threshold_hour = 'Hour threshold is required';
        } else {
          const val = parseFloat(formData.threshold_hour);
          const minuteVal = formData.threshold_minute ? parseFloat(formData.threshold_minute) : 0;
          if (val <= 0) {
            newErrors.threshold_hour = 'Hour threshold must be greater than 0';
          } else if (!Number.isInteger(val)) {
            newErrors.threshold_hour = 'Hour threshold must be a whole number';
          } else if (val > 10000000) {
            newErrors.threshold_hour = 'Hour threshold must not exceed 10,000,000';
          } else if (formData.enable_detect_minute && formData.threshold_minute && val < minuteVal) {
            newErrors.threshold_hour = 'Hour threshold must be ≥ minute threshold';
          } else {
            delete newErrors.threshold_hour;
          }
        }
      } else {
        delete newErrors.threshold_hour;
      }
    }


    if (touchedFields.has('threshold_day')) {
      if (formData.enable_detect_day) {
        if (!formData.threshold_day || formData.threshold_day.trim() === '') {
          newErrors.threshold_day = 'Day threshold is required';
        } else {
          const val = parseFloat(formData.threshold_day);
          const hourVal = formData.threshold_hour ? parseFloat(formData.threshold_hour) : 0;
          const minuteVal = formData.threshold_minute ? parseFloat(formData.threshold_minute) : 0;
          if (val <= 0) {
            newErrors.threshold_day = 'Day threshold must be greater than 0';
          } else if (!Number.isInteger(val)) {
            newErrors.threshold_day = 'Day threshold must be a whole number';
          } else if (val > 50000000) {
            newErrors.threshold_day = 'Day threshold must not exceed 50,000,000';
          } else if (formData.enable_detect_hour && formData.threshold_hour && val < hourVal) {
            newErrors.threshold_day = 'Day threshold must be ≥ hour threshold';
          } else if (formData.enable_detect_minute && formData.threshold_minute && !formData.enable_detect_hour && val < minuteVal) {
            newErrors.threshold_day = 'Day threshold must be ≥ minute threshold';
          } else {
            delete newErrors.threshold_day;
          }
        }
      } else {
        delete newErrors.threshold_day;
      }
    }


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


  const setFieldValue = useCallback((field: keyof CFDFormData, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));


    if (field === 'threshold_minute' || field === 'threshold_hour' || field === 'threshold_day') {
      setTouchedFields(prev => new Set(prev).add(field));
    }
  }, []);


  const validateStep = useCallback((step: number): boolean => {
    const newErrors: CFDFormErrors = {};

    switch (step) {
      case 0:
        if (!formData.config_level) {
          newErrors.config_level = 'Configuration level is required';
        }
        if (formData.config_level === 'CAMPAIGN' && !formData.campaign_id) {
          newErrors.campaign_id = 'Campaign is required for campaign-level rules';
        }
        if (formData.config_level === 'CAMPAIGN_SITE') {
          if (!formData.campaign_id || !formData.site_id || formData.site_id.trim().length === 0) {
            newErrors.site_id = 'Campaign and sites are required for campaign-site-level rules';
          } else {
            const siteIds = formData.site_id.split(',').map(id => id.trim()).filter(id => id.length > 0);
            if (siteIds.length > 1000) {
              newErrors.site_id = 'Maximum of 1,000 Site IDs allowed';
            }
          }
        }
        break;

      case 1:

        if (!formData.enable_detect_minute && !formData.enable_detect_hour && !formData.enable_detect_day) {
          newErrors.threshold_minute = 'At least one threshold must be enabled';
        }
        

        if (formData.enable_detect_minute) {
          const val = formData.threshold_minute ? parseFloat(formData.threshold_minute) : 0;
          if (!formData.threshold_minute || val <= 0) {
            newErrors.threshold_minute = 'Minute threshold must be a positive integer';
          } else if (!Number.isInteger(val)) {
            newErrors.threshold_minute = 'Minute threshold must be a whole number';
          } else if (val > 1000000) {
            newErrors.threshold_minute = 'Minute threshold must not exceed 1,000,000';
          }
        }


        if (formData.enable_detect_hour) {
          const val = formData.threshold_hour ? parseFloat(formData.threshold_hour) : 0;
          if (!formData.threshold_hour || val <= 0) {
            newErrors.threshold_hour = 'Hour threshold must be a positive integer';
          } else if (!Number.isInteger(val)) {
            newErrors.threshold_hour = 'Hour threshold must be a whole number';
          } else if (val > 10000000) {
            newErrors.threshold_hour = 'Hour threshold must not exceed 10,000,000';
          }
        }


        if (formData.enable_detect_day) {
          const val = formData.threshold_day ? parseFloat(formData.threshold_day) : 0;
          if (!formData.threshold_day || val <= 0) {
            newErrors.threshold_day = 'Day threshold must be a positive integer';
          } else if (!Number.isInteger(val)) {
            newErrors.threshold_day = 'Day threshold must be a whole number';
          } else if (val > 50000000) {
            newErrors.threshold_day = 'Day threshold must not exceed 50,000,000';
          }
        }
        break;

      case 2:

        const emailString = formData.email_recipients.trim();

        if (!emailString) {
          newErrors.email_recipients = 'At least one email recipient is required';
        } else {

          const emails = emailString
            .split(',')
            .map(e => e.trim())
            .filter(e => e.length > 0);

          if (emails.length === 0) {
            newErrors.email_recipients = 'At least one valid email recipient is required';
          } else {

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const invalidEmails = emails.filter(email => !emailRegex.test(email));

            if (invalidEmails.length > 0) {
              newErrors.email_recipients = `Invalid email format: ${invalidEmails.slice(0, 3).join(', ')}${invalidEmails.length > 3 ? '...' : ''}`;
            }
          }
        }
        break;

      case 3:

        break;
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);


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
    setFormData(DEFAULT_FORM_DATA);
    setErrors({});
    setTouchedFields(new Set());
    setCurrentStep(0);
    setHasChanges(false);
    setInitialData(null);
  }, []);


  const validateField = useCallback((field: keyof CFDFormData): boolean => {
    const newErrors: CFDFormErrors = { ...errors };
    
    switch (field) {
      case 'campaign_id':
        if ((formData.config_level === 'CAMPAIGN' || formData.config_level === 'CAMPAIGN_SITE') && !formData.campaign_id) {
          newErrors.campaign_id = 'Campaign is required';
        } else {
          delete newErrors.campaign_id;
        }
        break;
        
      case 'site_id':
        if (formData.config_level === 'CAMPAIGN_SITE') {
          if (!formData.site_id || formData.site_id.trim().length === 0) {
            newErrors.site_id = 'Sites are required for campaign-site-level rules';
          } else {
            const siteIds = formData.site_id.split(',').map(id => id.trim()).filter(id => id.length > 0);
            

            const invalidIds = siteIds.filter(id => !/^\d+$/.test(id) || parseInt(id, 10) <= 0);
            if (invalidIds.length > 0) {
              newErrors.site_id = 'Site IDs must be comma-separated positive integers';
            } else if (siteIds.length > 1000) {
              newErrors.site_id = 'Maximum of 1,000 Site IDs allowed';
            } else {
              delete newErrors.site_id;
            }
          }
        } else {
          delete newErrors.site_id;
        }
        break;
        
      case 'threshold_minute':
        if (formData.enable_detect_minute) {
          if (!formData.threshold_minute || formData.threshold_minute.trim() === '') {
            newErrors.threshold_minute = 'Minute threshold is required';
          } else {
            const val = parseFloat(formData.threshold_minute);
            if (val <= 0) {
              newErrors.threshold_minute = 'Minute threshold must be greater than 0';
            } else if (!Number.isInteger(val)) {
              newErrors.threshold_minute = 'Minute threshold must be a whole number';
            } else if (val > 1000000) {
              newErrors.threshold_minute = 'Minute threshold must not exceed 1,000,000';
            } else {
              delete newErrors.threshold_minute;
            }
          }
        } else {
          delete newErrors.threshold_minute;
        }
        break;
        
      case 'threshold_hour':
        if (formData.enable_detect_hour) {
          if (!formData.threshold_hour || formData.threshold_hour.trim() === '') {
            newErrors.threshold_hour = 'Hour threshold is required';
          } else {
            const val = parseFloat(formData.threshold_hour);
            const minuteVal = formData.threshold_minute ? parseFloat(formData.threshold_minute) : 0;
            if (val <= 0) {
              newErrors.threshold_hour = 'Hour threshold must be greater than 0';
            } else if (!Number.isInteger(val)) {
              newErrors.threshold_hour = 'Hour threshold must be a whole number';
            } else if (val > 10000000) {
              newErrors.threshold_hour = 'Hour threshold must not exceed 10,000,000';
            } else if (formData.enable_detect_minute && formData.threshold_minute && val < minuteVal) {
              newErrors.threshold_hour = 'Hour threshold must be ≥ minute threshold';
            } else {
              delete newErrors.threshold_hour;
            }
          }
        } else {
          delete newErrors.threshold_hour;
        }
        break;
        
      case 'threshold_day':
        if (formData.enable_detect_day) {
          if (!formData.threshold_day || formData.threshold_day.trim() === '') {
            newErrors.threshold_day = 'Day threshold is required';
          } else {
            const val = parseFloat(formData.threshold_day);
            const hourVal = formData.threshold_hour ? parseFloat(formData.threshold_hour) : 0;
            const minuteVal = formData.threshold_minute ? parseFloat(formData.threshold_minute) : 0;
            if (val <= 0) {
              newErrors.threshold_day = 'Day threshold must be greater than 0';
            } else if (!Number.isInteger(val)) {
              newErrors.threshold_day = 'Day threshold must be a whole number';
            } else if (val > 50000000) {
              newErrors.threshold_day = 'Day threshold must not exceed 50,000,000';
            } else if (formData.enable_detect_hour && formData.threshold_hour && val < hourVal) {
              newErrors.threshold_day = 'Day threshold must be ≥ hour threshold';
            } else if (formData.enable_detect_minute && formData.threshold_minute && !formData.enable_detect_hour && val < minuteVal) {
              newErrors.threshold_day = 'Day threshold must be ≥ minute threshold';
            } else {
              delete newErrors.threshold_day;
            }
          }
        } else {
          delete newErrors.threshold_day;
        }
        break;
        
      case 'email_recipients':
        const emailString = formData.email_recipients.trim();
        if (!emailString) {
          newErrors.email_recipients = 'At least one email recipient is required';
        } else {
          const emails = emailString.split(',').map(e => e.trim()).filter(e => e.length > 0);
          if (emails.length === 0) {
            newErrors.email_recipients = 'At least one valid email recipient is required';
          } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const invalidEmails = emails.filter(email => !emailRegex.test(email));
            if (invalidEmails.length > 0) {
              newErrors.email_recipients = `Invalid email format: ${invalidEmails.slice(0, 3).join(', ')}`;
            } else {
              delete newErrors.email_recipients;
            }
          }
        }
        break;
    }
    
    setErrors(newErrors);
    return !newErrors[field];
  }, [formData, errors]);


  const DRAFT_KEY = 'cfd-rule-form-draft';
  
  const saveDraft = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(formData));
    } catch (error) {
      console.error('Failed to save draft:', error);
    }
  }, [formData]);

  const loadDraft = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;
    
    try {
      const draftStr = localStorage.getItem(DRAFT_KEY);
      if (!draftStr) return false;
      
      const draft = JSON.parse(draftStr);
      if (!draft) return false;
      
      setFormData(draft);
      return true;
    } catch (error) {
      console.error('Failed to load draft:', error);
      return false;
    }
  }, []);

  const clearDraft = useCallback(() => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch (error) {
      console.error('Failed to clear draft:', error);
    }
  }, []);

  const markAsInitial = useCallback(() => {
    setInitialData(formData);
    setHasChanges(false);
  }, [formData]);


  const applyInheritedDefaults = useCallback(() => {
    if (!inheritanceInfo) return;
    
    if (inheritanceInfo.minute.inherited && inheritanceInfo.minute.enabled) {
      setFieldValue('threshold_minute', String(inheritanceInfo.minute.value || ''));
      setFieldValue('enable_detect_minute', true);
    }
    if (inheritanceInfo.hour.inherited && inheritanceInfo.hour.enabled) {
      setFieldValue('threshold_hour', String(inheritanceInfo.hour.value || ''));
      setFieldValue('enable_detect_hour', true);
    }
    if (inheritanceInfo.day.inherited && inheritanceInfo.day.enabled) {
      setFieldValue('threshold_day', String(inheritanceInfo.day.value || ''));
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
    applyInheritedDefaults,
  };
};