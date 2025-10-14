'use client';

import React, {useEffect, useRef, useState} from 'react';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription} from '@/components/ui/dialog';
import {Button, Form, FormErrorText, FormGroup, Input,} from '@/components/ui/tailwind';
import {CFDRule, CFDRuleFormModalProps} from '@/types/cfd';
import {useCFDRuleForm} from '@/hooks/useCFDRuleForm';
import {SelectOption} from '@/types/select';
import CampaignAsyncSelect from '@/components/ui/CampaignAsyncSelect';
import {currentEnv} from '@/lib/environment';
import {AlertCircle, Check} from 'lucide-react';
import {useAlert} from '@/hooks/useAlert';
import AlertDialog from '@/components/ui/AlertDialog';
import {getTestId} from '@/utils/testId';

const configLevelOptions: SelectOption<string>[] = [
    {value: 'GLOBAL', label: 'Global'},
    {value: 'CAMPAIGN', label: 'Campaign'},
    {value: 'CAMPAIGN_SITE', label: 'Campaign Site'},
];

const STEPS = [
    {id: 0, title: 'Type', description: 'Select configuration level and target'},
    {id: 1, title: 'Thresholds', description: 'Configure detection thresholds'},
    {id: 2, title: 'Notifications', description: 'Set up email notifications'},
    {id: 3, title: 'Review', description: 'Review and confirm'},
];

const CFDRuleFormModal: React.FC<CFDRuleFormModalProps> = ({
                                                               open,
                                                               onClose,
                                                               mode,
                                                               rule,
                                                               onSubmit,
                                                               allRules = [],
                                                           }) => {
    const {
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
    } = useCFDRuleForm(mode, rule, allRules);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDraftNotification, setShowDraftNotification] = useState(false);
    const [isDraftLoading, setIsDraftLoading] = useState(false);
    const {alertState, hideAlert, showConfirm} = useAlert();
    const hasInitializedRef = useRef(false);


    useEffect(() => {
        if (open && mode === 'create' && !hasInitializedRef.current) {
            hasInitializedRef.current = true;
            setIsDraftLoading(true);


            const timeoutId = setTimeout(() => {
                const hasDraft = loadDraft();
                if (hasDraft) {
                    setShowDraftNotification(true);
                    setTimeout(() => setShowDraftNotification(false), 5000);


                    setTimeout(() => {
                        markAsInitial();
                        setIsDraftLoading(false);
                    }, 100);
                } else {
                    setIsDraftLoading(false);
                }
            }, 0);
        }


        if (!open) {
            hasInitializedRef.current = false;
            setIsDraftLoading(false);
            goToStep(0);
        goToStep(0);}

    }, [open, mode]);

    const handleClose = () => {

        if (mode === 'edit' && !isSubmitting && !isDraftLoading && hasChanges) {
            const title = 'Discard Changes?';
            const message = 'Are you sure you want to discard your changes? Any modifications will be lost.';

            showConfirm(
                title,
                message,
                () => {
                    resetForm();
                    onClose();
                },
                undefined,
                'Discard',
                'Cancel',
                'warning'
            );
            return;
        }



        onClose();
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            nextStep();
        }
    };

    const handleSubmit = async () => {
        if (!validateStep(currentStep)) {
            return;
        }

        setIsSubmitting(true);
        try {

            const emailRecipients = formData.email_recipients
                .split(',')
                .map(e => e.trim())
                .filter(e => e.length > 0);


            const siteIds = formData.site_id
                ? formData.site_id.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id))
                : [];

            const ruleData: Partial<CFDRule> = {
                config_level: formData.config_level,
                campaign_id: formData.campaign_id ? parseInt(formData.campaign_id) : null,
                site_id: siteIds.length > 0 ? siteIds : null,
                threshold_minute: formData.threshold_minute ? parseInt(formData.threshold_minute) : null,
                enable_detect_minute: formData.enable_detect_minute,
                threshold_hour: formData.threshold_hour ? parseInt(formData.threshold_hour) : null,
                enable_detect_hour: formData.enable_detect_hour,
                threshold_day: formData.threshold_day ? parseInt(formData.threshold_day) : null,
                enable_detect_day: formData.enable_detect_day,
                email_recipients: emailRecipients,
                status: formData.status,
            };

            if (mode === 'edit' && rule) {
                ruleData.id = rule.id;
            }

            await onSubmit(ruleData);
            clearDraft();
            resetForm();
            onClose();
        } catch (error) {
            console.error('Failed to submit configuration:', error);
            if (mode === 'create') {
                clearDraft();
            }
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <>
            <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleClose()}>
                <DialogContent
                    {...getTestId('cfd-form-modal')}
                    className="w-full h-full sm:max-w-3xl sm:h-auto sm:max-h-[90vh] overflow-hidden sm:rounded-lg rounded-none !fixed !left-0 !top-0 sm:!left-[50%] sm:!top-[50%] !translate-x-0 !translate-y-0 sm:!-translate-x-1/2 sm:!-translate-y-1/2 flex flex-col p-0"
                    onInteractOutside={(e) => {
                        const target = e.target as HTMLElement;
                        if (target.closest('[class*="select__menu"]') || target.closest('[class*="campaign-select"]')) {
                            e.preventDefault();
                        }
                    }}
                >
                    {/* Fixed Header */}
                    <div
                        className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4">
                        <DialogHeader className="mb-0">
                            <DialogTitle className="text-lg sm:text-xl">
                                {mode === 'create' ? 'Create New Configuration' : 'Edit Configuration'}
                            </DialogTitle>
                            <DialogDescription className="text-sm text-gray-600 mt-1">
                                {mode === 'create'
                                    ? 'Configure a new Click Flood Detection rule with thresholds and notifications'
                                    : 'Modify the existing Click Flood Detection rule configuration'
                                }
                            </DialogDescription>
                        </DialogHeader>

                        {/* Draft Notification */}
                        <div
                            className={`mt-3 overflow-hidden transition-all duration-500 ease-in-out ${showDraftNotification
                                ? 'max-h-24 opacity-100'
                                : 'max-h-0 opacity-0'
                            }`}
                        >
                            <div
                                className="p-2 sm:p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0"/>
                                <div className="flex-1 min-w-0">
                                    <span className="text-xs sm:text-sm font-medium text-blue-900">Draft Restored</span>
                                    <p className="text-xs text-blue-700 mt-0.5 hidden sm:block">
                                        Your previous data has been restored. You can continue where you left off.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Progress Stepper */}
                        <div className="mt-4 sm:mt-5" {...getTestId('cfd-form-stepper')} >
                            <div className="flex items-center justify-between">
                                {STEPS.map((step, index) => (
                                    <React.Fragment key={step.id}>
                                        <div className="flex flex-col items-center flex-1">
                                            <button
                                                {...getTestId(`cfd-form-step-${step.id}`)}
                                                aria-current={step.id === currentStep ? 'step' : undefined}
                                                onClick={() => goToStep(step.id)}
                                                disabled={step.id > currentStep}
                                                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm sm:text-base font-semibold transition-colors ${step.id < currentStep
                                                    ? 'bg-primary-500 text-white'
                                                    : step.id === currentStep
                                                        ? 'bg-primary-600 text-white'
                                                        : 'bg-gray-200 text-gray-500'
                                                } ${step.id <= currentStep ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                                            >
                                                {step.id < currentStep ?
                                                    <Check className="w-4 h-4 sm:w-5 sm:h-5"/> : step.id + 1}
                                            </button>
                                            <span
                                                className={`text-[10px] sm:text-xs mt-1 sm:mt-2 text-center ${step.id === currentStep ? 'font-semibold text-primary-600' : 'text-gray-600'}`}>
                        {step.title}
                      </span>
                                        </div>
                                        {index < STEPS.length - 1 && (
                                            <div
                                                className={`h-0.5 flex-1 mx-1 sm:mx-2 ${step.id < currentStep ? 'bg-green-500' : 'bg-gray-200'}`}/>
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Scrollable Content Area */}
                    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 sm:py-5">
                        <Form onSubmit={(e) => {
                            e.preventDefault();
                            handleNext();
                        }}>
                            {/* Step 0: Rule Type */}
            {currentStep === 0 && (
                                <div className="space-y-4">
                                    <FormGroup>
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            Configuration Level <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                                            {configLevelOptions.map((option) => (
                                                <label
                                                    key={option.value}
                                                    className={`flex items-center cursor-pointer flex-1 px-4 py-3 rounded-lg border-2 transition-all ${formData.config_level === option.value
                                                        ? 'border-primary-500 bg-primary-50'
                                                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                                                    }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="config_level"
                                                        value={option.value}
                                                        checked={formData.config_level === option.value}
                                                        onChange={(e) => {
                                                            const newLevel = e.target.value as 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
                                                            setFieldValue('config_level', newLevel);
                                                            if (mode === 'create') {

                                                                applyInheritedDefaults();
                                                            }
                                                        }}
                                                        className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500"
                                                    />
                                                    <span
                                                        className={`ml-3 text-sm font-medium ${formData.config_level === option.value ? 'text-primary-700' : 'text-gray-700'
                                                        }`}>
                            {option.label}
                          </span>
                                                </label>
                                            ))}
                                        </div>
                                    </FormGroup>

                                    {formData.config_level !== 'GLOBAL' && (
                                        <FormGroup>
                                            <label htmlFor="campaign_id"
                                                   className="block text-sm font-medium text-gray-700 mb-2">
                                                Campaign <span className="text-red-500">*</span>
                                            </label>
                                            <CampaignAsyncSelect
                                                value={formData.campaign_id? formData.campaign_id.toString() : null}
                                                onChange={(v) => {
                                                    setFieldValue('campaign_id', v? parseInt(v) : null);
                                                    if (mode === 'create' && formData.config_level === 'CAMPAIGN_SITE') {

                                                        applyInheritedDefaults();
                                                    }
                                                }}
                                                countryCode={currentEnv.defaultSelectedCountryCode}
                                                placeholder="Search and select a campaign..."
                                                error={!!errors.campaign_id}
                                            />
                                            {errors.campaign_id && <FormErrorText>{errors.campaign_id}</FormErrorText>}
                                        </FormGroup>
                                    )}

                                    {formData.config_level === 'CAMPAIGN_SITE' && (
                                        <FormGroup>
                                            <label htmlFor="site_id"
                                                   className="block text-sm font-medium text-gray-700 mb-2">
                                                Site ID <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                id="site_id"
                                                value={formData.site_id || ''}
                                                onChange={(e) => {
                      const value = e.target.value;
                      const siteIds = value ? value.split(',').map(id => parseInt(id.trim())).filter(id => !isNaN(id)) : null;
                      setFieldValue('site_id', siteIds);
                    }}
                                                placeholder="Enter site IDs separated by commas (e.g., 1,2,3)"
                                                rows={3}
                                                className={`block w-full rounded-md shadow-sm px-3 py-2 focus:ring-primary-500 focus:border-primary-500 ${errors.site_id ? 'border-red-300' : 'border-gray-300'
                                                }`}
                                            />
                                            {errors.site_id && <FormErrorText>{errors.site_id}</FormErrorText>}
                                            {!errors.site_id && (
                                                <p className="text-sm text-gray-500 mt-1">
                                                    You can enter multiple site IDs separated by commas
                                                </p>
                                            )}
                                        </FormGroup>
                                    )}

                                </div>
                            )}

                            {/* Step 1: Thresholds */}
          {currentStep === 1 && (
                                <div className="space-y-5">
                                    {/* Inheritance Info Banner */}
                                    {mode === 'create' && inheritanceInfo && (inheritanceInfo.minute.inherited || inheritanceInfo.hour.inherited || inheritanceInfo.day.inherited) && (
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                                            <div className="flex items-start gap-2">
                                                <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5"/>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-blue-900">
                                                        Inheriting
                                                        from {formData.config_level === 'GLOBAL' ? 'Global' : `Campaign ${formData.campaign_id}`} Configuration
                                                    </p>
                                                    <p className="text-xs text-blue-700 mt-1">
                                                        Default values have been pre-filled. You can modify them as
                                                        needed.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Minute Threshold */}
                                    <FormGroup>
                                        <label htmlFor="threshold_minute"
                                               className="block text-sm font-medium text-gray-700 mb-2">
                                            Minute Threshold
                                        </label>
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <Input
                                                    type="number"
                                                    id="threshold_minute"
                                                    value={formData.threshold_minute? formData.threshold_minute.toString() : ''}
                                                    onChange={(e) => setFieldValue('threshold_minute', e.target.value || '')}
                                                    placeholder="e.g., 100"
                                                    disabled={!formData.enable_detect_minute}
                                                    error={!!errors.threshold_minute}
                                                    inputSize="lg"
                                                />
                                                {errors.threshold_minute &&
                                                    <FormErrorText>{errors.threshold_minute}</FormErrorText>}
                                            </div>
                                            <label
                                                className="flex items-center cursor-pointer px-4 py-3 rounded-lg border-2 border-gray-200 bg-white hover:border-gray-300 transition-colors whitespace-nowrap h-12">
                                                <input
                                                    {...getTestId('cfd-threshold-minute-enable')}
                                                    type="checkbox"
                                                    checked={formData.enable_detect_minute}
                                                    onChange={(e) => setFieldValue('enable_detect_minute', e.target.checked)}
                                                    className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Enable</span>
                                            </label>
                                        </div>
                                    </FormGroup>

                                    {/* Hour Threshold */}
                                    <FormGroup>
                                        <label htmlFor="threshold_hour"
                                               className="block text-sm font-medium text-gray-700 mb-2">
                                            Hour Threshold
                                        </label>
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <Input
                                                    type="number"
                                                    id="threshold_hour"
                                                    value={formData.threshold_hour ? formData.threshold_hour.toString() : ''}
                                                    onChange={(e) => setFieldValue('threshold_hour', e.target.value || '')}
                                                    placeholder="e.g., 1000"
                                                    disabled={!formData.enable_detect_hour}
                                                    error={!!errors.threshold_hour}
                                                    inputSize="lg"
                                                />
                                                {errors.threshold_hour &&
                                                    <FormErrorText>{errors.threshold_hour}</FormErrorText>}
                                            </div>
                                            <label
                                                className="flex items-center cursor-pointer px-4 py-3 rounded-lg border-2 border-gray-200 bg-white hover:border-gray-300 transition-colors whitespace-nowrap h-12">
                                                <input
                                                    {...getTestId('cfd-threshold-hour-enable')}
                                                    type="checkbox"
                                                    checked={formData.enable_detect_hour}
                                                    onChange={(e) => setFieldValue('enable_detect_hour', e.target.checked)}
                                                    className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Enable</span>
                                            </label>
                                        </div>
                                    </FormGroup>

                                    {/* Day Threshold */}
                                    <FormGroup>
                                        <label htmlFor="threshold_day"
                                               className="block text-sm font-medium text-gray-700 mb-2">
                                            Day Threshold
                                        </label>
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <Input
                                                    type="number"
                                                    id="threshold_day"
                                                    value={formData.threshold_day ? formData.threshold_day.toString() : ''}
                                                    onChange={(e) => setFieldValue('threshold_day', e.target.value || '')}
                                                    placeholder="e.g., 10000"
                                                    disabled={!formData.enable_detect_day}
                                                    error={!!errors.threshold_day}
                                                    inputSize="lg"
                                                />
                                                {errors.threshold_day &&
                                                    <FormErrorText>{errors.threshold_day}</FormErrorText>}
                                            </div>
                                            <label
                                                className="flex items-center cursor-pointer px-4 py-3 rounded-lg border-2 border-gray-200 bg-white hover:border-gray-300 transition-colors whitespace-nowrap h-12">
                                                <input
                                                    {...getTestId('cfd-threshold-day-enable')}
                                                    type="checkbox"
                                                    checked={formData.enable_detect_day}
                                                    onChange={(e) => setFieldValue('enable_detect_day', e.target.checked)}
                                                    className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Enable</span>
                                            </label>
                                        </div>
                                    </FormGroup>
                                </div>
                            )}

                            {/* Step 2: Email Recipients */}
                            {currentStep === 2 && (
                                <div className="space-y-4">
                                    <FormGroup>
                                        <label htmlFor="email_recipients"
                                               className="block text-sm font-medium text-gray-700 mb-2">
                                            Email Recipients
                                        </label>
                                        <textarea
                                            id="email_recipients"
                                            value={formData.email_recipients}
                                            onChange={(e) => setFieldValue('email_recipients', e.target.value)}
                                            placeholder="Enter email addresses separated by commas (e.g., admin@example.com, fraud@example.com)"
                                            rows={4}
                                            className={`block w-full rounded-md shadow-sm px-3 py-2 focus:ring-green-500 focus:border-green-500 ${errors.email_recipients ? 'border-red-300' : 'border-gray-300'
                                            }`}
                                        />
                                        {errors.email_recipients &&
                                            <FormErrorText>{errors.email_recipients}</FormErrorText>}
                                        <p className="text-sm text-gray-500 mt-1">
                                            Separate multiple email addresses with commas
                                        </p>
                                    </FormGroup>

                                    <FormGroup>
                                        <label className="flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={formData.status}
                                                onChange={(e) => setFieldValue('status', e.target.checked)}
                                                className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                            />
                                            <span className="text-sm font-medium text-gray-700">Enable Email Notifications</span>
                                        </label>
                                    </FormGroup>
                                </div>
                            )}

                            {/* Step 3: Review */}
                            {currentStep === 3 && (
                                <div className="space-y-4">
                                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                        <h3 className="font-semibold text-gray-900">Configuration Summary</h3>

                                        <div>
                                            <span className="text-sm text-gray-600">Configuration Level:</span>
                                            <span className="ml-2 text-sm font-medium text-gray-900">
                        {formData.config_level === 'CAMPAIGN_SITE' ? 'Campaign Site' : formData.config_level}
                      </span>
                                        </div>

                                        {formData.campaign_id && (
                                            <div>
                                                <span className="text-sm text-gray-600">Campaign ID:</span>
                                                <span
                                                    className="ml-2 text-sm font-medium text-gray-900">{formData.campaign_id}</span>
                                            </div>
                                        )}

                                        {formData.site_id && formData.site_id.trim() && (
                                            <div>
                                                <span
                                                    className="text-sm text-gray-600">Site ID{formData.site_id.split(',').length > 1 ? 's' : ''}:</span>
                                                <span
                                                    className="ml-2 text-sm font-medium text-gray-900">{formData.site_id}</span>
                                            </div>
                                        )}


                                        <div className="border-t border-gray-200 pt-3 mt-3">
                                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Thresholds:</h4>
                                            {formData.enable_detect_minute && (
                                                <div className="text-sm text-gray-600">
                                                    • Minute: <span
                                                    className="font-medium text-gray-900">{formData.threshold_minute}</span>
                                                </div>
                                            )}
                                            {formData.enable_detect_hour && (
                                                <div className="text-sm text-gray-600">
                                                    • Hour: <span
                                                    className="font-medium text-gray-900">{formData.threshold_hour}</span>
                                                </div>
                                            )}
                                            {formData.enable_detect_day && (
                                                <div className="text-sm text-gray-600">
                                                    • Day: <span
                                                    className="font-medium text-gray-900">{formData.threshold_day}</span>
                                                </div>
                                            )}
                                        </div>

                                        {formData.email_recipients && (
                                            <div className="border-t border-gray-200 pt-3 mt-3">
                                                <span
                                                    className="text-sm text-gray-600 block mb-1">Email Recipients:</span>
                                                <span
                                                    className="text-sm text-gray-900">{formData.email_recipients}</span>
                                            </div>
                                        )}

                                        <div className="border-t border-gray-200 pt-3 mt-3">
                                            <span className="text-sm text-gray-600">Status:</span>
                                            <span
                                                className={`ml-2 text-sm font-medium ${formData.status ? 'text-green-600' : 'text-gray-500'}`}>
                        {formData.status ? 'Enabled' : 'Disabled'}
                      </span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </Form>
                    </div>

                    {/* Fixed Footer */}
                    <div className="sticky bottom-0 z-10 bg-white border-t border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
                        <div className="flex items-center justify-between gap-2 sm:gap-3">
                            {/* Previous Button - Left Side */}
                            <div className="flex-shrink-0">
                                {currentStep > 0 && (
                                    <Button
                                        {...getTestId('cfd-form-previous-button')}
                                        type="button"
                                        variant="secondary"
                                        onClick={prevStep}
                                        disabled={isSubmitting}
                                        className="min-w-[60px] sm:min-w-[80px] text-xs sm:text-sm px-3 sm:px-4 py-2"
                                    >
                                        <span className="hidden sm:inline">Previous</span>
                                        <span className="sm:hidden">Prev</span>
                                    </Button>
                                )}
                            </div>

                            {/* Cancel and Next/Submit Buttons - Right Side */}
                            <div className="flex gap-2 sm:gap-3 flex-shrink-0">
                                <Button
                                    {...getTestId('cfd-form-cancel-button')}
                                    type="button"
                                    variant="secondary"
                                    onClick={handleClose}
                                    disabled={isSubmitting}
                                    className="min-w-[60px] sm:min-w-[80px] text-xs sm:text-sm px-3 sm:px-4 py-2"
                                >
                                    Cancel
                                </Button>
                                {currentStep < 3 ? (
                                    <Button
                                        {...getTestId('cfd-form-next-button')}
                                        type="button"
                                        appearance="primary"
                                        onClick={handleNext}
                                        className="min-w-[60px] sm:min-w-[80px] text-xs sm:text-sm px-3 sm:px-4 py-2"
                                    >
                                        Next
                                    </Button>
                                ) : (
                                    <Button
                                        {...getTestId('cfd-form-submit-button')}
                                        type="button"
                                        appearance="primary"
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}
                                        className="min-w-[80px] sm:min-w-[120px] text-xs sm:text-sm px-3 sm:px-4 py-2 whitespace-nowrap"
                                    >
                    <span className="hidden sm:inline">
                      {isSubmitting ? 'Submitting...' : mode === 'create' ? 'Create Configuration' : 'Update Configuration'}
                    </span>
                                        <span className="sm:hidden">
                      {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create' : 'Update'}
                    </span>
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Alert Dialog for confirmation - Outside main dialog */}
    {alertState.open && (
                <AlertDialog
                    open={alertState.open}
                    onClose={hideAlert}
                    title={alertState.title}
                    message={alertState.message}
                    type={alertState.type}
                    confirmText={alertState.confirmText}
                    showCancelButton={alertState.showCancelButton}
                    cancelText={alertState.cancelText}
                    onConfirm={alertState.onConfirm}
                    onCancel={alertState.onCancel}
                />
            )}
        </>
    );
};

export default CFDRuleFormModal;
