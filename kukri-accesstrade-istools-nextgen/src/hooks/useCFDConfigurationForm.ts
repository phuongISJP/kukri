'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { CFDConfiguration, CFDFormMode } from '@/types/cfd';
import { processConfigurationWithInheritance } from '@/utils/cfdInheritance';
import {
  CFD_CONFIG_LEVELS,
  CFD_FORM_MODES,
  CFD_THRESHOLD_LIMITS,
  CFD_STORAGE_KEYS,
  CFD_FORM_CONSTRAINTS,
  CFDConfigLevel,
} from '@/constants/cfd';

export interface CFDFormData {
  configLevel: CFDConfigLevel;
  campaignId: string | null;
  siteIds: string;
  minuteThreshold: string;
  enableDetectMinute: boolean;
  hourThreshold: string;
  enableDetectHour: boolean;
  dayThreshold: string;
  enableDetectDay: boolean;
  enableNotification: boolean;
  status: boolean;
  emailRecipients: string;
  name?: string;
}

export interface CFDFormErrors {
  [key: string]: string;
}

export interface InheritanceInfo {
  minuteThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  hourThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
  dayThreshold: { value: number | null; source: string; inherited: boolean; enabled: boolean };
}

const DEFAULT_FORM_DATA: CFDFormData = {
  configLevel: CFD_CONFIG_LEVELS.CAMPAIGN,
  campaignId: null,
  siteIds: '',
  minuteThreshold: '0',
  enableDetectMinute: false,
  hourThreshold: '0',
  enableDetectHour: false,
  dayThreshold: '0', 
  enableDetectDay: false,
  enableNotification: false,
  status: true,
  emailRecipients: '',
  name: '',
};

export const useCFDConfigurationForm = (
  mode: CFDFormMode,
  configuration?: CFDConfiguration | null,
  _allConfigurations: CFDConfiguration[] = []
) => {
  const [formData, setFormData] = useState<CFDFormData>(DEFAULT_FORM_DATA);
  const [errors, setErrors] = useState<CFDFormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Set<string>>(new Set());
  const [currentStep, setCurrentStep] = useState(0);
  const [hasChanges, setHasChanges] = useState(false);
  const [initialData, setInitialData] = useState<CFDFormData | null>(null);

  useEffect(() => {
    if (configuration && mode === CFD_FORM_MODES.EDIT) {

      const configurationData: CFDFormData = {
        configLevel: configuration.configLevel,
        campaignId: configuration.campaignId ? String(configuration.campaignId) : null,
        siteIds: configuration.siteIds && configuration.siteIds.length > 0 ? configuration.siteIds.join(',') : '',
        minuteThreshold: configuration.minuteThreshold !== null && configuration.minuteThreshold !== undefined 
          ? String(configuration.minuteThreshold) 
          : '0',
        enableDetectMinute: configuration.enableDetectMinute ?? false,
        hourThreshold: configuration.hourThreshold !== null && configuration.hourThreshold !== undefined 
          ? String(configuration.hourThreshold) 
          : '0',
        enableDetectHour: configuration.enableDetectHour ?? false,
        dayThreshold: configuration.dayThreshold !== null && configuration.dayThreshold !== undefined 
          ? String(configuration.dayThreshold) 
          : '0',
        enableDetectDay: configuration.enableDetectDay ?? false,
        enableNotification: configuration.enableNotification ?? false,
        status: configuration.status ?? true,
        emailRecipients: configuration.emailRecipients && configuration.emailRecipients.length > 0 
          ? configuration.emailRecipients.join(', ') 
          : '',
        name: configuration.name || '',
      };
      
      setFormData(configurationData);
      setInitialData(configurationData);
    } else if (mode === CFD_FORM_MODES.CREATE) {
      setFormData(DEFAULT_FORM_DATA);
      setInitialData(DEFAULT_FORM_DATA);
    }
  }, [configuration, mode]);

  const inheritanceInfo = useMemo((): InheritanceInfo | null => {
    if (mode === CFD_FORM_MODES.EDIT) {
      return null;
    }

    if (mode === CFD_FORM_MODES.CREATE || !configuration) {
      return {
        minuteThreshold: { value: null, source: '', inherited: false, enabled: false },
        hourThreshold: { value: null, source: '', inherited: false, enabled: false },
        dayThreshold: { value: null, source: '', inherited: false, enabled: false },
      };
    }

    const configurationWithInheritance = processConfigurationWithInheritance(configuration);
    return configurationWithInheritance.inheritedThresholds;
  }, [mode, configuration]);


  useEffect(() => {
    if (initialData) {
      const hasFormChanges = JSON.stringify(formData) !== JSON.stringify(initialData);
      setHasChanges(hasFormChanges);
    }
  }, [formData, initialData]);


  useEffect(() => {
    // Only auto-save draft in CREATE mode when there are actual changes
    if (mode !== CFD_FORM_MODES.CREATE || typeof window === 'undefined' || !hasChanges) return;

    const timer = setTimeout(() => {
      try {
        localStorage.setItem(CFD_STORAGE_KEYS.FORM_DRAFT, JSON.stringify(formData));
      } catch (error) {
        console.error('Failed to autosave draft:', error);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [formData, mode, hasChanges]);


  useEffect(() => {
    const newErrors: CFDFormErrors = { ...errors };

    const minuteVal = formData.minuteThreshold ? parseFloat(formData.minuteThreshold) : 0;
    const hourVal = formData.hourThreshold ? parseFloat(formData.hourThreshold) : 0;
    const dayVal = formData.dayThreshold ? parseFloat(formData.dayThreshold) : 0;

    if (touchedFields.has('minuteThreshold')) {
      if (formData.enableDetectMinute) {
        if (!formData.minuteThreshold || formData.minuteThreshold.trim() === '') {
          newErrors.minuteThreshold = 'Minute threshold is required';
        } else {
          const val = parseFloat(formData.minuteThreshold);
          if (val <= 0) {
            newErrors.minuteThreshold = 'Minute threshold must be greater than 0';
          } else if (!Number.isInteger(val)) {
            newErrors.minuteThreshold = 'Minute threshold must be a whole number';
          } else if (val > CFD_THRESHOLD_LIMITS.MINUTE.MAX) {
            newErrors.minuteThreshold = `Minute threshold must not exceed ${CFD_THRESHOLD_LIMITS.MINUTE.MAX.toLocaleString()}`;
          } else {
            delete newErrors.minuteThreshold;
          }
        }
      } else {
        if (!formData.minuteThreshold || formData.minuteThreshold.trim() === '') {
          newErrors.minuteThreshold = 'Minute threshold is required';
        } else {
          const val = parseFloat(formData.minuteThreshold);
          if (val < 0) {
            newErrors.minuteThreshold = 'Minute threshold must be 0 or greater';
          } else if (!Number.isInteger(val)) {
            newErrors.minuteThreshold = 'Minute threshold must be a whole number';
          } else if (val > CFD_THRESHOLD_LIMITS.MINUTE.MAX) {
            newErrors.minuteThreshold = `Minute threshold must not exceed ${CFD_THRESHOLD_LIMITS.MINUTE.MAX.toLocaleString()}`;
          } else {
            delete newErrors.minuteThreshold;
          }
        }
      }
    }

    if (touchedFields.has('hourThreshold')) {
      if (formData.enableDetectHour) {
        if (!formData.hourThreshold || formData.hourThreshold.trim() === '') {
          newErrors.hourThreshold = 'Hour threshold is required';
        } else {
          const val = parseFloat(formData.hourThreshold);
          if (val <= 0) {
            newErrors.hourThreshold = 'Hour threshold must be greater than 0';
          } else if (!Number.isInteger(val)) {
            newErrors.hourThreshold = 'Hour threshold must be a whole number';
          } else if (val > CFD_THRESHOLD_LIMITS.HOUR.MAX) {
            newErrors.hourThreshold = `Hour threshold must not exceed ${CFD_THRESHOLD_LIMITS.HOUR.MAX.toLocaleString()}`;
          } else if (formData.enableDetectMinute && minuteVal > 0 && val <= minuteVal) {
            newErrors.hourThreshold = 'Hour threshold must be greater than minute threshold';
          } else {
            delete newErrors.hourThreshold;
          }
        }
      } else {
        if (!formData.hourThreshold || formData.hourThreshold.trim() === '') {
          newErrors.hourThreshold = 'Hour threshold is required';
        } else {
          const val = parseFloat(formData.hourThreshold);
          if (val < 0) {
            newErrors.hourThreshold = 'Hour threshold must be 0 or greater';
          } else if (!Number.isInteger(val)) {
            newErrors.hourThreshold = 'Hour threshold must be a whole number';
          } else if (val > CFD_THRESHOLD_LIMITS.HOUR.MAX) {
            newErrors.hourThreshold = `Hour threshold must not exceed ${CFD_THRESHOLD_LIMITS.HOUR.MAX.toLocaleString()}`;
          } else {
            delete newErrors.hourThreshold;
          }
        }
      }
    }

    if (touchedFields.has('dayThreshold')) {
      if (formData.enableDetectDay) {
        if (!formData.dayThreshold || formData.dayThreshold.trim() === '') {
          newErrors.dayThreshold = 'Day threshold is required';
        } else {
          const val = parseFloat(formData.dayThreshold);
          if (val <= 0) {
            newErrors.dayThreshold = 'Day threshold must be greater than 0';
          } else if (!Number.isInteger(val)) {
            newErrors.dayThreshold = 'Day threshold must be a whole number';
          } else if (val > CFD_THRESHOLD_LIMITS.DAY.MAX) {
            newErrors.dayThreshold = `Day threshold must not exceed ${CFD_THRESHOLD_LIMITS.DAY.MAX.toLocaleString()}`;
          } else if (formData.enableDetectHour && hourVal > 0 && val <= hourVal) {
            newErrors.dayThreshold = 'Day threshold must be greater than hour threshold';
          } else if (formData.enableDetectMinute && minuteVal > 0 && val <= minuteVal) {
            newErrors.dayThreshold = 'Day threshold must be greater than minute threshold';
          } else {
            delete newErrors.dayThreshold;
          }
        }
      } else {
        if (!formData.dayThreshold || formData.dayThreshold.trim() === '') {
          newErrors.dayThreshold = 'Day threshold is required';
        } else {
          const val = parseFloat(formData.dayThreshold);
          if (val < 0) {
            newErrors.dayThreshold = 'Day threshold must be 0 or greater';
          } else if (!Number.isInteger(val)) {
            newErrors.dayThreshold = 'Day threshold must be a whole number';
          } else if (val > CFD_THRESHOLD_LIMITS.DAY.MAX) {
            newErrors.dayThreshold = `Day threshold must not exceed ${CFD_THRESHOLD_LIMITS.DAY.MAX.toLocaleString()}`;
          } else {
            delete newErrors.dayThreshold;
          }
        }
      }
    }

    if (touchedFields.has('minuteThreshold') || touchedFields.has('hourThreshold')) {
      if (formData.enableDetectMinute && formData.enableDetectHour && minuteVal > 0 && hourVal > 0 && hourVal <= minuteVal) {
        if (!newErrors.hourThreshold) {
          newErrors.hourThreshold = 'Hour threshold must be greater than minute threshold';
        }
      }
    }

    if (touchedFields.has('minuteThreshold') || touchedFields.has('dayThreshold')) {
      if (formData.enableDetectMinute && formData.enableDetectDay && minuteVal > 0 && dayVal > 0 && dayVal <= minuteVal) {
        if (!newErrors.dayThreshold) {
          newErrors.dayThreshold = 'Day threshold must be greater than minute threshold';
        }
      }
    }

    if (touchedFields.has('hourThreshold') || touchedFields.has('dayThreshold')) {
      if (formData.enableDetectHour && formData.enableDetectDay && hourVal > 0 && dayVal > 0 && dayVal <= hourVal) {
        if (!newErrors.dayThreshold) {
          newErrors.dayThreshold = 'Day threshold must be greater than hour threshold';
        }
      }
    }

    if (JSON.stringify(newErrors) !== JSON.stringify(errors)) {
      setErrors(newErrors);
    }
  }, [
    formData.minuteThreshold,
    formData.enableDetectMinute,
    formData.hourThreshold,
    formData.enableDetectHour,
    formData.dayThreshold,
    formData.enableDetectDay,
    touchedFields,
    errors,
  ]);


  const setFieldValue = useCallback((field: keyof CFDFormData, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    if (field === 'configLevel') {
      setErrors(prev => {
        const newErrors = { ...prev };
        if (value === CFD_CONFIG_LEVELS.GLOBAL) {
          delete newErrors.campaignId;
          delete newErrors.siteIds;
        }
        return newErrors;
      });
    }

    if (field === 'minuteThreshold' || field === 'hourThreshold' || field === 'dayThreshold') {
      setTouchedFields(prev => new Set(prev).add(field));
    }

    if (field === 'enableDetectMinute' || field === 'enableDetectHour' || field === 'enableDetectDay') {
      setTouchedFields(prev => {
        const newTouched = new Set(prev);
        newTouched.add('minuteThreshold');
        newTouched.add('hourThreshold');
        newTouched.add('dayThreshold');
        return newTouched;
      });
    }
  }, []);


  const validateStep = useCallback((step: number): boolean => {
    const newErrors: CFDFormErrors = {};

    switch (step) {
      case 0:
        if (!formData.configLevel) {
          newErrors.configLevel = 'Configuration level is required';
        }
        if (formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN && !formData.campaignId) {
          newErrors.campaignId = 'Campaign is required for campaign-level configurations';
        }
        if (formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) {
          if (!formData.campaignId || !formData.siteIds || (typeof formData.siteIds === 'string' && formData.siteIds.trim().length === 0)) {
            newErrors.siteIds = 'Campaign and sites are required for campaign-site-level configurations';
          } else if (typeof formData.siteIds === 'string') {
            const siteIds = formData.siteIds.split(/[\n,]+/).map(id => id.trim()).filter(id => id.length > 0);
            if (siteIds.length > CFD_FORM_CONSTRAINTS.MAX_SITE_IDS) {
              newErrors.siteIds = `Maximum of ${CFD_FORM_CONSTRAINTS.MAX_SITE_IDS.toLocaleString()} Site IDs allowed`;
            }
          }
        }
        break;

      case 1:
        const minuteVal = formData.minuteThreshold ? parseFloat(formData.minuteThreshold) : 0;
        const hourVal = formData.hourThreshold ? parseFloat(formData.hourThreshold) : 0;
        const dayVal = formData.dayThreshold ? parseFloat(formData.dayThreshold) : 0;

        if (!formData.enableDetectMinute && !formData.enableDetectHour && !formData.enableDetectDay) {
          setErrors(newErrors);
          return false;
        }

        if (formData.enableDetectMinute) {
          if (!formData.minuteThreshold || minuteVal <= 0) {
            newErrors.minuteThreshold = 'Minute threshold must be a positive integer';
          } else if (!Number.isInteger(minuteVal)) {
            newErrors.minuteThreshold = 'Minute threshold must be a whole number';
          } else if (minuteVal > CFD_THRESHOLD_LIMITS.MINUTE.MAX) {
            newErrors.minuteThreshold = `Minute threshold must not exceed ${CFD_THRESHOLD_LIMITS.MINUTE.MAX.toLocaleString()}`;
          }
        }

        if (formData.enableDetectHour) {
          if (!formData.hourThreshold || hourVal <= 0) {
            newErrors.hourThreshold = 'Hour threshold must be a positive integer';
          } else if (!Number.isInteger(hourVal)) {
            newErrors.hourThreshold = 'Hour threshold must be a whole number';
          } else if (hourVal > CFD_THRESHOLD_LIMITS.HOUR.MAX) {
            newErrors.hourThreshold = `Hour threshold must not exceed ${CFD_THRESHOLD_LIMITS.HOUR.MAX.toLocaleString()}`;
          } else if (formData.enableDetectMinute && minuteVal > 0 && hourVal <= minuteVal) {
            newErrors.hourThreshold = 'Hour threshold must be greater than minute threshold';
          }
        }

        if (formData.enableDetectDay) {
          if (!formData.dayThreshold || dayVal <= 0) {
            newErrors.dayThreshold = 'Day threshold must be a positive integer';
          } else if (!Number.isInteger(dayVal)) {
            newErrors.dayThreshold = 'Day threshold must be a whole number';
          } else if (dayVal > CFD_THRESHOLD_LIMITS.DAY.MAX) {
            newErrors.dayThreshold = `Day threshold must not exceed ${CFD_THRESHOLD_LIMITS.DAY.MAX.toLocaleString()}`;
          } else if (formData.enableDetectHour && hourVal > 0 && dayVal <= hourVal) {
            newErrors.dayThreshold = 'Day threshold must be greater than hour threshold';
          } else if (formData.enableDetectMinute && minuteVal > 0 && dayVal <= minuteVal) {
            newErrors.dayThreshold = 'Day threshold must be greater than minute threshold';
          }
        }
        break;

      case 2:

        const emailString = formData.emailRecipients.trim();

        if (!emailString) {
          newErrors.emailRecipients = 'At least one email recipient is required';
        } else {

          const emails = emailString
            .split(/[\n,]+/)
            .map(e => e.trim())
            .filter(e => e.length > 0);

          if (emails.length === 0) {
            newErrors.emailRecipients = 'At least one valid email recipient is required';
          } else {

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const invalidEmails = emails.filter(email => !emailRegex.test(email));

            if (invalidEmails.length > 0) {
              newErrors.emailRecipients = `Invalid email format: ${invalidEmails.slice(0, 3).join(', ')}${invalidEmails.length > 3 ? '...' : ''}`;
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
      case 'campaignId':
        if ((formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN || formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) && !formData.campaignId) {
          newErrors.campaignId = 'Campaign is required';
        } else {
          delete newErrors.campaignId;
        }
        break;

      case 'siteIds':
        if (formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) {
          if (!formData.siteIds || (typeof formData.siteIds === 'string' && formData.siteIds.trim().length === 0)) {
            newErrors.siteIds = 'Sites are required for campaign-site-level configurations';
          } else if (typeof formData.siteIds === 'string') {
            const siteIds = formData.siteIds.split(/[\n,]+/).map(id => id.trim()).filter(id => id.length > 0);
            

            const invalidIds = siteIds.filter(id => !/^\d+$/.test(id) || parseInt(id, 10) <= 0);
            if (invalidIds.length > 0) {
              newErrors.siteIds = 'Site IDs must be positive integers separated by commas or new lines';
            } else if (siteIds.length > 1000) {
              newErrors.siteIds = 'Maximum of 1,000 Site IDs allowed';
            } else {
              delete newErrors.siteIds;
            }
          }
        } else {
          delete newErrors.siteIds;
        }
        break;
        
      case 'minuteThreshold':
        if (formData.enableDetectMinute) {
          if (!formData.minuteThreshold || formData.minuteThreshold.trim() === '') {
            newErrors.minuteThreshold = 'Minute threshold is required';
          } else {
            const val = parseFloat(formData.minuteThreshold);
            if (val <= 0) {
              newErrors.minuteThreshold = 'Minute threshold must be greater than 0';
            } else if (!Number.isInteger(val)) {
              newErrors.minuteThreshold = 'Minute threshold must be a whole number';
            } else if (val > 1000000) {
              newErrors.minuteThreshold = 'Minute threshold must not exceed 1,000,000';
            } else {
              delete newErrors.minuteThreshold;
            }
          }
        } else {
          delete newErrors.minuteThreshold;
        }
        break;
        
      case 'hourThreshold':
        if (formData.enableDetectHour) {
          if (!formData.hourThreshold || formData.hourThreshold.trim() === '') {
            newErrors.hourThreshold = 'Hour threshold is required';
          } else {
            const val = parseFloat(formData.hourThreshold);
            const minuteVal = formData.minuteThreshold ? parseFloat(formData.minuteThreshold) : 0;
            if (val <= 0) {
              newErrors.hourThreshold = 'Hour threshold must be greater than 0';
            } else if (!Number.isInteger(val)) {
              newErrors.hourThreshold = 'Hour threshold must be a whole number';
            } else if (val > 10000000) {
              newErrors.hourThreshold = 'Hour threshold must not exceed 10,000,000';
            } else if (formData.enableDetectMinute && minuteVal > 0 && val <= minuteVal) {
              newErrors.hourThreshold = 'Hour threshold must be greater than minute threshold';
            } else {
              delete newErrors.hourThreshold;
            }
          }
        } else {
          delete newErrors.hourThreshold;
        }
        break;
        
      case 'dayThreshold':
        if (formData.enableDetectDay) {
          if (!formData.dayThreshold || formData.dayThreshold.trim() === '') {
            newErrors.dayThreshold = 'Day threshold is required';
          } else {
            const val = parseFloat(formData.dayThreshold);
            const hourVal = formData.hourThreshold ? parseFloat(formData.hourThreshold) : 0;
            const minuteVal = formData.minuteThreshold ? parseFloat(formData.minuteThreshold) : 0;
            if (val <= 0) {
              newErrors.dayThreshold = 'Day threshold must be greater than 0';
            } else if (!Number.isInteger(val)) {
              newErrors.dayThreshold = 'Day threshold must be a whole number';
            } else if (val > 50000000) {
              newErrors.dayThreshold = 'Day threshold must not exceed 50,000,000';
            } else if (formData.enableDetectHour && hourVal > 0 && val <= hourVal) {
              newErrors.dayThreshold = 'Day threshold must be greater than hour threshold';
            } else if (formData.enableDetectMinute && minuteVal > 0 && val <= minuteVal) {
              newErrors.dayThreshold = 'Day threshold must be greater than minute threshold';
            } else {
              delete newErrors.dayThreshold;
            }
          }
        } else {
          delete newErrors.dayThreshold;
        }
        break;
        
      case 'emailRecipients':
        const emailString = formData.emailRecipients.trim();
        if (!emailString) {
          newErrors.emailRecipients = 'At least one email recipient is required';
        } else {
          const emails = emailString.split(/[\n,]+/).map(e => e.trim()).filter(e => e.length > 0);
          if (emails.length === 0) {
            newErrors.emailRecipients = 'At least one valid email recipient is required';
          } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const invalidEmails = emails.filter(email => !emailRegex.test(email));
            if (invalidEmails.length > 0) {
              newErrors.emailRecipients = `Invalid email format: ${invalidEmails.slice(0, 3).join(', ')}`;
            } else {
              delete newErrors.emailRecipients;
            }
          }
        }
        break;
    }
    
    setErrors(newErrors);
    return !newErrors[field];
  }, [formData, errors]);


  const saveDraft = useCallback(() => {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(CFD_STORAGE_KEYS.FORM_DRAFT, JSON.stringify(formData));
    } catch (error) {
      console.error('Failed to save draft:', error);
    }
  }, [formData]);

  const loadDraft = useCallback((): boolean => {
    if (typeof window === 'undefined') return false;

    try {
      const draftStr = localStorage.getItem(CFD_STORAGE_KEYS.FORM_DRAFT);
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
      localStorage.removeItem(CFD_STORAGE_KEYS.FORM_DRAFT);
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
    
    if (inheritanceInfo.minuteThreshold.inherited && inheritanceInfo.minuteThreshold.enabled) {
      setFieldValue('minuteThreshold', String(inheritanceInfo.minuteThreshold.value || ''));
      setFieldValue('enableDetectMinute', true);
    }
    if (inheritanceInfo.hourThreshold.inherited && inheritanceInfo.hourThreshold.enabled) {
      setFieldValue('hourThreshold', String(inheritanceInfo.hourThreshold.value || ''));
      setFieldValue('enableDetectHour', true);
    }
    if (inheritanceInfo.dayThreshold.inherited && inheritanceInfo.dayThreshold.enabled) {
      setFieldValue('dayThreshold', String(inheritanceInfo.dayThreshold.value || ''));
      setFieldValue('enableDetectDay', true);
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