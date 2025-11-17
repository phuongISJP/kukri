'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button, Form, FormErrorText, FormGroup, Input, } from '@/components/ui/tailwind';
import { CFDConfiguration, CFDConfigurationFormModalProps } from '@/types/cfd';
import { useCFDConfigurationForm } from '@/hooks/useCFDConfigurationForm';
import { SelectOption } from '@/types/select';
import CampaignAsyncSelect from '@/components/ui/CampaignAsyncSelect';
import { currentEnv } from '@/lib/environment';
import { AlertCircle, Check } from 'lucide-react';
import { useAlert } from '@/hooks/useAlert';
import AlertDialog from '@/components/ui/AlertDialog';
import { getTestId } from '@/utils/testId';

import { CFD_FORM_MODES, CFD_CONFIG_LEVELS, CFD_FORM_STEPS, CFD_FORM_STEP_INDEX, CFD_DRAFT_NOTIFICATION_TIMEOUT } from '@/constants/cfd';

// SiteID Validation Summary Component
const SiteIDValidationSummary: React.FC<{ siteIds: string }> = ({ siteIds }) => {
    const parseSiteIds = (input: string) => {
        return input
            .split(/[\n,]+/)
            .map(id => id.trim())
            .filter(id => id.length > 0);
    };

    const validateSiteIds = (siteIdArray: string[]) => {
        const validIds: number[] = [];
        const invalidIds: string[] = [];
        const duplicateIds: number[] = [];
        const outOfRangeIds: number[] = [];

        const seen = new Set<number>();

        siteIdArray.forEach(id => {
            const numId = parseInt(id, 10);
            if (!isNaN(numId) && numId > 0) {
                if (seen.has(numId)) {
                    if (!duplicateIds.includes(numId)) {
                        duplicateIds.push(numId);
                    }
                } else {
                    seen.add(numId);
                    // Check if ID is within reasonable range (1 to 9,999,999)
                    if (numId <= 9999999) {
                        validIds.push(numId);
                    } else {
                        outOfRangeIds.push(numId);
                    }
                }
            } else {
                invalidIds.push(id);
            }
        });

        return { validIds, invalidIds, duplicateIds, outOfRangeIds };
    };

    const siteIdArray = parseSiteIds(siteIds);
    const { validIds, invalidIds, duplicateIds, outOfRangeIds } = validateSiteIds(siteIdArray);

    if (siteIdArray.length === 0) {
        return null;
    }

    const hasIssues = invalidIds.length > 0 || duplicateIds.length > 0 || outOfRangeIds.length > 0;

    return (
        <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${validIds.length > 0 ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className="text-gray-600">{validIds.length} valid</span>
                </div>
                {invalidIds.length > 0 && (
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-red-600">{invalidIds.length} invalid</span>
                    </div>
                )}
                {outOfRangeIds.length > 0 && (
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-orange-500" />
                        <span className="text-orange-600">{outOfRangeIds.length} out of range</span>
                    </div>
                )}
                {duplicateIds.length > 0 && (
                    <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                        <span className="text-yellow-600">{duplicateIds.length} duplicates</span>
                    </div>
                )}
            </div>

            {/* Show detailed validation feedback */}
            {hasIssues && (
                <div className="text-xs space-y-1">
                    {invalidIds.length > 0 && (
                        <div className="text-red-600">
                            Invalid: {invalidIds.slice(0, 3).join(', ')}
                            {invalidIds.length > 3 && ` +${invalidIds.length - 3} more`}
                        </div>
                    )}
                    {outOfRangeIds.length > 0 && (
                        <div className="text-orange-600">
                            Out of range (1-9,999,999): {outOfRangeIds.slice(0, 3).join(', ')}
                            {outOfRangeIds.length > 3 && ` +${outOfRangeIds.length - 3} more`}
                        </div>
                    )}
                    {duplicateIds.length > 0 && (
                        <div className="text-yellow-600">
                            Duplicates: {duplicateIds.slice(0, 3).join(', ')}
                            {duplicateIds.length > 3 && ` +${duplicateIds.length - 3} more`}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
const configLevelOptions: SelectOption<string>[] = [
    { value: CFD_CONFIG_LEVELS.GLOBAL, label: 'Global' },
    { value: CFD_CONFIG_LEVELS.CAMPAIGN, label: 'Campaign' },
    { value: CFD_CONFIG_LEVELS.CAMPAIGN_SITE, label: 'Campaign Site' },
];

const STEPS = CFD_FORM_STEPS;

const CFDConfigurationFormModal: React.FC<CFDConfigurationFormModalProps> = ({
    open,
    onClose,
    mode,
    configuration,
    onSubmit,
    allConfigurations = [],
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
    } = useCFDConfigurationForm(mode, configuration, allConfigurations);

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDraftNotification, setShowDraftNotification] = useState(false);
    const [isDraftLoading, setIsDraftLoading] = useState(false);
    const { alertState, hideAlert, showConfirm } = useAlert();
    const hasInitializedRef = useRef(false);


    useEffect(() => {
        if (open && mode === CFD_FORM_MODES.CREATE && !hasInitializedRef.current) {
            hasInitializedRef.current = true;
            setIsDraftLoading(true);

            setTimeout(() => {
                const hasDraft = loadDraft();
                if (hasDraft) {
                    setShowDraftNotification(true);
                    setTimeout(() => setShowDraftNotification(false), CFD_DRAFT_NOTIFICATION_TIMEOUT);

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
            goToStep(CFD_FORM_STEP_INDEX.TYPE);
        }

    }, [open, mode]);

    const handleClose = () => {
        if (mode === CFD_FORM_MODES.EDIT && !isSubmitting && !isDraftLoading && hasChanges) {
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
        const isValid = validateStep(currentStep);
        if (isValid) {
            nextStep();
        }
    };

    const handleSubmit = async () => {
        if (!validateStep(currentStep)) {
            return;
        }

        setIsSubmitting(true);
        try {
            const emailRecipients = formData.emailRecipients
                .split(/[\n,]+/)
                .map(e => e.trim())
                .filter(e => e.length > 0);

            let siteIds: number[] | null = null;
            if (formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) {
                siteIds = formData.siteIds && typeof formData.siteIds === 'string'
                    ? formData.siteIds
                        .split(/[\n,]+/)
                        .map(id => parseInt(id.trim(), 10))
                        .filter(id => !isNaN(id))
                    : [];
                siteIds = siteIds.length > 0 ? siteIds : null;
            }

            const configurationData: Partial<CFDConfiguration> = {
                configLevel: formData.configLevel,
                campaignId: formData.campaignId ? parseInt(formData.campaignId) : null,
                siteIds: siteIds,
                minuteThreshold: formData.minuteThreshold ? parseInt(formData.minuteThreshold) : 0,
                enableDetectMinute: formData.enableDetectMinute,
                hourThreshold: formData.hourThreshold ? parseInt(formData.hourThreshold) : 0,
                enableDetectHour: formData.enableDetectHour,
                dayThreshold: formData.dayThreshold ? parseInt(formData.dayThreshold) : 0,
                enableDetectDay: formData.enableDetectDay,
                enableNotification: formData.enableNotification,
                emailRecipients: emailRecipients,
                status: formData.status,
            };

            if (mode === CFD_FORM_MODES.EDIT && configuration) {
                configurationData.id = configuration.id;
            }

            await onSubmit(configurationData);

            if (mode === CFD_FORM_MODES.CREATE) {
                clearDraft();
            }

            resetForm();
            onClose();

        } catch (error) {
            console.error('Submit failed:', error);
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
                                {mode === CFD_FORM_MODES.CREATE ? 'Create New Configuration' : 'Edit Configuration'}
                            </DialogTitle>
                            <DialogDescription className="text-sm text-gray-600 mt-1">
                                {mode === CFD_FORM_MODES.CREATE
                                    ? 'Configure a new Click Flood Detection configuration with thresholds and notifications'
                                    : 'Modify the existing Click Flood Detection configuration'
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
                                <AlertCircle className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0" />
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
                                                    <Check className="w-4 h-4 sm:w-5 sm:h-5" /> : step.id + 1}
                                            </button>
                                            <span
                                                className={`text-[10px] sm:text-xs mt-1 sm:mt-2 text-center ${step.id === currentStep ? 'font-semibold text-primary-600' : 'text-gray-600'}`}>
                                                {step.title}
                                            </span>
                                        </div>
                                        {index < STEPS.length - 1 && (
                                            <div
                                                className={`h-0.5 flex-1 mx-1 sm:mx-2 ${step.id < currentStep ? 'bg-green-500' : 'bg-gray-200'}`} />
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
                            {/* Step 0: Configuration Type */}
                            {currentStep === CFD_FORM_STEP_INDEX.TYPE && (
                                <div className="space-y-4">
                                    <FormGroup>
                                        <label className="block text-sm font-medium text-gray-700 mb-3">
                                            Configuration Level <span className="text-red-500">*</span>
                                        </label>
                                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                                            {configLevelOptions.map((option) => {
                                                const isGlobalDisabledForCreate = mode === CFD_FORM_MODES.CREATE && option.value === CFD_CONFIG_LEVELS.GLOBAL;
                                                const isDisabledForEdit = mode === CFD_FORM_MODES.EDIT;
                                                const isDisabled = isGlobalDisabledForCreate || isDisabledForEdit;

                                                return (
                                                    <label
                                                        key={option.value}
                                                        className={`flex items-center flex-1 px-4 py-3 rounded-lg border-2 transition-all ${isDisabled
                                                            ? 'cursor-not-allowed opacity-50 bg-gray-100 border-gray-200'
                                                            : 'cursor-pointer'
                                                            } ${formData.configLevel === option.value && !isDisabled
                                                                ? 'border-primary-500 bg-primary-50'
                                                                : formData.configLevel === option.value && isDisabled
                                                                    ? 'border-gray-300 bg-gray-100'
                                                                    : !isDisabled
                                                                        ? 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                                                                        : 'border-gray-200 bg-gray-100'
                                                            }`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="configLevel"
                                                            value={option.value}
                                                            checked={formData.configLevel === option.value}
                                                            disabled={isDisabled}
                                                            onChange={(e) => {
                                                                if (!isDisabled) {
                                                                    const newLevel = e.target.value as typeof CFD_CONFIG_LEVELS[keyof typeof CFD_CONFIG_LEVELS];
                                                                    setFieldValue('configLevel', newLevel);
                                                                    if (mode === CFD_FORM_MODES.CREATE) {
                                                                        applyInheritedDefaults();
                                                                    }
                                                                }
                                                            }}
                                                            className={`w-4 h-4 border-gray-300 focus:ring-primary-500 ${isDisabled
                                                                ? 'text-gray-400 cursor-not-allowed'
                                                                : 'text-primary-600'
                                                                }`}
                                                        />
                                                        <span
                                                            className={`ml-3 text-sm font-medium ${isDisabled
                                                                ? 'text-gray-400'
                                                                : formData.configLevel === option.value
                                                                    ? 'text-primary-700'
                                                                    : 'text-gray-700'
                                                                }`}
                                                        >
                                                            {option.label}
                                                            {isGlobalDisabledForCreate && (
                                                                <span className="text-xs text-gray-400 block">
                                                                    (Not available for new configurations)
                                                                </span>
                                                            )}
                                                            {isDisabledForEdit && (
                                                                <span className="text-xs text-gray-400 block">
                                                                    (Cannot be changed)
                                                                </span>
                                                            )}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                        {mode === CFD_FORM_MODES.EDIT && (
                                            <p className="text-sm text-gray-500 mt-2">
                                                Configuration level cannot be changed when editing an existing configuration.
                                            </p>
                                        )}
                                    </FormGroup>

                                    {formData.configLevel !== CFD_CONFIG_LEVELS.GLOBAL && (
                                        <FormGroup>
                                            <label htmlFor="campaignId"
                                                className="block text-sm font-medium text-gray-700 mb-2">
                                                Campaign <span className="text-red-500">*</span>
                                            </label>
                                            <CampaignAsyncSelect
                                                value={formData.campaignId ? formData.campaignId.toString() : null}
                                                onChange={(v) => {
                                                    if (mode === CFD_FORM_MODES.CREATE) {
                                                        setFieldValue('campaignId', v ? parseInt(v) : null);
                                                        if (formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) {
                                                            applyInheritedDefaults();
                                                        }
                                                    }
                                                }}
                                                countryCode={currentEnv.defaultSelectedCountryCode}
                                                placeholder={mode === CFD_FORM_MODES.EDIT ? "Campaign selection is locked" : "Search and select a campaign..."}
                                                error={!!errors.campaignId}
                                                disabled={mode === CFD_FORM_MODES.EDIT}
                                            />
                                            {errors.campaignId && <FormErrorText>{errors.campaignId}</FormErrorText>}
                                            {mode === CFD_FORM_MODES.EDIT && (
                                                <p className="text-sm text-gray-500 mt-1">
                                                    Campaign cannot be changed when editing an existing configuration.
                                                </p>
                                            )}
                                        </FormGroup>
                                    )}

                                    {formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE && (
                                        <FormGroup>
                                            <label htmlFor="siteIds"
                                                className="block text-sm font-medium text-gray-700 mb-2">
                                                Site ID <span className="text-red-500">*</span>
                                            </label>
                                            <textarea
                                                id="siteIds"
                                                value={formData.siteIds || ''}
                                                onChange={(e) => {
                                                    // Allow all characters but validate them
                                                    setFieldValue('siteIds', e.target.value);
                                                }}
                                                placeholder={"Enter Site IDs separated by commas or new lines\n\nValid examples:\n• 1,2,3\n• 1, 2, 3\n• 1\n2\n3\n\nOnly positive integers are accepted as valid Site IDs"}
                                                rows={4}
                                                className={`block w-full rounded-md shadow-sm px-3 py-2 focus:ring-primary-500 focus:border-primary-500 font-mono text-sm
                                                    ${errors.siteIds ? 'border-red-300' : 'border-gray-300'}`}
                                            />
                                            {errors.siteIds && <FormErrorText>{errors.siteIds}</FormErrorText>}
                                            {!errors.siteIds && (
                                                <div className="mt-1">
                                                    <p className="text-sm text-gray-500">
                                                        Enter multiple Site IDs using commas or new lines. Only numbers are allowed.
                                                    </p>
                                                    {formData.siteIds && formData.siteIds.trim() && (
                                                        <div className="mt-1 flex items-center gap-2">
                                                            <SiteIDValidationSummary siteIds={formData.siteIds} />
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </FormGroup>
                                    )}

                                </div>
                            )}

                            {/* Step 1: Thresholds */}
                            {currentStep === CFD_FORM_STEP_INDEX.THRESHOLDS && (
                                <div className="space-y-5">
                                    {/* Error Banner - At least one threshold must be enabled */}
                                    {!formData.enableDetectMinute && !formData.enableDetectHour && !formData.enableDetectDay && (
                                        <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
                                            <div className="flex items-start gap-2">
                                                <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-red-900">
                                                        At least one threshold must be enabled
                                                    </p>
                                                    <p className="text-xs text-red-700 mt-1">
                                                        Please enable at least one threshold (Minute, Hour, or Day) to continue.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Inheritance Info Banner */}
                                    {mode === CFD_FORM_MODES.CREATE && inheritanceInfo && (inheritanceInfo.minuteThreshold.inherited || inheritanceInfo.hourThreshold.inherited || inheritanceInfo.dayThreshold.inherited) && (
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4">
                                            <div className="flex items-start gap-2">
                                                <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-blue-900">
                                                        Inheriting
                                                        from {formData.configLevel === CFD_CONFIG_LEVELS.GLOBAL ? 'Global' : `Campaign ${formData.campaignId}`} Configuration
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
                                        <label htmlFor="minuteThreshold"
                                            className="block text-sm font-medium text-gray-700 mb-2">
                                            Minute Threshold
                                        </label>
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <Input
                                                    type="number"
                                                    id="minuteThreshold"
                                                    value={formData.minuteThreshold ? formData.minuteThreshold.toString() : ''}
                                                    onChange={(e) => setFieldValue('minuteThreshold', e.target.value || '')}
                                                    onFocus={(e) => {
                                                        if (e.target.value === '0') {
                                                            setFieldValue('minuteThreshold', '');
                                                        }
                                                    }}
                                                    placeholder="e.g., 100"
                                                    disabled={!formData.enableDetectMinute}
                                                    error={!!errors.minuteThreshold}
                                                    inputSize="lg"
                                                />
                                                {errors.minuteThreshold &&
                                                    <FormErrorText>{errors.minuteThreshold}</FormErrorText>}
                                            </div>
                                            <label
                                                className="flex items-center cursor-pointer px-4 py-3 rounded-lg border-2 border-gray-200 bg-white hover:border-gray-300 transition-colors whitespace-nowrap h-12">
                                                <input
                                                    {...getTestId('cfd-threshold-minute-enable')}
                                                    type="checkbox"
                                                    checked={formData.enableDetectMinute}
                                                    onChange={(e) => setFieldValue('enableDetectMinute', e.target.checked)}
                                                    className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Enable</span>
                                            </label>
                                        </div>
                                    </FormGroup>

                                    {/* Hour Threshold */}
                                    <FormGroup>
                                        <label htmlFor="hourThreshold"
                                            className="block text-sm font-medium text-gray-700 mb-2">
                                            Hour Threshold
                                        </label>
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <Input
                                                    type="number"
                                                    id="hourThreshold"
                                                    value={formData.hourThreshold ? formData.hourThreshold.toString() : ''}
                                                    onChange={(e) => setFieldValue('hourThreshold', e.target.value || '')}
                                                    onFocus={(e) => {
                                                        if (e.target.value === '0') {
                                                            setFieldValue('hourThreshold', '');
                                                        }
                                                    }}
                                                    placeholder="e.g., 1000"
                                                    disabled={!formData.enableDetectHour}
                                                    error={!!errors.hourThreshold}
                                                    inputSize="lg"
                                                />
                                                {errors.hourThreshold &&
                                                    <FormErrorText>{errors.hourThreshold}</FormErrorText>}
                                            </div>
                                            <label
                                                className="flex items-center cursor-pointer px-4 py-3 rounded-lg border-2 border-gray-200 bg-white hover:border-gray-300 transition-colors whitespace-nowrap h-12">
                                                <input
                                                    {...getTestId('cfd-threshold-hour-enable')}
                                                    type="checkbox"
                                                    checked={formData.enableDetectHour}
                                                    onChange={(e) => setFieldValue('enableDetectHour', e.target.checked)}
                                                    className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Enable</span>
                                            </label>
                                        </div>
                                    </FormGroup>

                                    {/* Day Threshold */}
                                    <FormGroup>
                                        <label htmlFor="dayThreshold"
                                            className="block text-sm font-medium text-gray-700 mb-2">
                                            Day Threshold
                                        </label>
                                        <div className="flex items-start gap-3">
                                            <div className="flex-1">
                                                <Input
                                                    type="number"
                                                    id="dayThreshold"
                                                    value={formData.dayThreshold ? formData.dayThreshold.toString() : ''}
                                                    onChange={(e) => setFieldValue('dayThreshold', e.target.value || '')}
                                                    onFocus={(e) => {
                                                        if (e.target.value === '0') {
                                                            setFieldValue('dayThreshold', '');
                                                        }
                                                    }}
                                                    placeholder="e.g., 10000"
                                                    disabled={!formData.enableDetectDay}
                                                    error={!!errors.dayThreshold}
                                                    inputSize="lg"
                                                />
                                                {errors.dayThreshold &&
                                                    <FormErrorText>{errors.dayThreshold}</FormErrorText>}
                                            </div>
                                            <label
                                                className="flex items-center cursor-pointer px-4 py-3 rounded-lg border-2 border-gray-200 bg-white hover:border-gray-300 transition-colors whitespace-nowrap h-12">
                                                <input
                                                    {...getTestId('cfd-threshold-day-enable')}
                                                    type="checkbox"
                                                    checked={formData.enableDetectDay}
                                                    onChange={(e) => setFieldValue('enableDetectDay', e.target.checked)}
                                                    className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                                />
                                                <span className="text-sm font-medium text-gray-700">Enable</span>
                                            </label>
                                        </div>
                                    </FormGroup>
                                </div>
                            )}

                            {/* Step 2: Email Recipients */}
                            {currentStep === CFD_FORM_STEP_INDEX.NOTIFICATIONS && (
                                <div className="space-y-4">
                                    <FormGroup>
                                        <label className="flex items-center cursor-pointer mb-3">
                                            <input
                                                type="checkbox"
                                                checked={formData.enableNotification}
                                                onChange={(e) => setFieldValue('enableNotification', e.target.checked)}
                                                className="w-4 h-4 mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                            />
                                            <span className="text-sm font-medium text-gray-700">Enable Email Notifications</span>
                                        </label>
                                    </FormGroup>

                                    <FormGroup>
                                        <label htmlFor="emailRecipients"
                                            className={`block text-sm font-medium text-gray-700 mb-2 ${!formData.enableNotification ? 'text-gray-400' : ''}`}>
                                            Email Recipients {formData.enableNotification && <span className="text-red-500">*</span>}
                                        </label>
                                        <textarea
                                            id="emailRecipients"
                                            value={formData.emailRecipients}
                                            onChange={(e) => setFieldValue('emailRecipients', e.target.value)}
                                            placeholder={formData.enableNotification
                                                ? "Enter emails separated by commas or new lines (e.g.,\nadmin@example.com, fraud@example.com)"
                                                : "Email recipients are optional when notifications are disabled"}
                                            rows={4}
                                            disabled={!formData.enableNotification}
                                            className={`block w-full rounded-md shadow-sm px-3 py-2 focus:ring-green-500 focus:border-green-500 ${errors.emailRecipients ? 'border-red-300' : 'border-gray-300'} ${!formData.enableNotification ? 'bg-gray-50 text-gray-400 cursor-not-allowed' : ''}`}
                                        />
                                        {errors.emailRecipients &&
                                            <FormErrorText>{errors.emailRecipients}</FormErrorText>}
                                        <p className={`text-sm mt-1 ${!formData.enableNotification ? 'text-gray-400' : 'text-gray-500'}`}>
                                            {formData.enableNotification
                                                ? "Separate emails with commas or by placing each on a new line"
                                                : "Email notifications are disabled. Email addresses are optional and won't be used."}
                                        </p>
                                    </FormGroup>
                                </div>
                            )}

                            {/* Step 3: Review */}
                            {currentStep === CFD_FORM_STEP_INDEX.REVIEW && (
                                <div className="space-y-4">
                                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                                        <h3 className="font-semibold text-gray-900">Configuration Summary</h3>

                                        <div>
                                            <span className="text-sm text-gray-600">Configuration Level:</span>
                                            <span className="ml-2 text-sm font-medium text-gray-900">
                                                {formData.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE ? 'Campaign Site' : formData.configLevel}
                                            </span>
                                        </div>

                                        {formData.campaignId && (
                                            <div>
                                                <span className="text-sm text-gray-600">Campaign ID:</span>
                                                <span
                                                    className="ml-2 text-sm font-medium text-gray-900">{formData.campaignId}</span>
                                            </div>
                                        )}

                                        {formData.siteIds && typeof formData.siteIds === 'string' && formData.siteIds.trim() && (
                                            <div>
                                                <span
                                                    className="text-sm text-gray-600">Site ID{typeof formData.siteIds === 'string' && formData.siteIds.split(/[\n,]+/).length > 1 ? 's' : ''}:</span>
                                                <span
                                                    className="ml-2 text-sm font-medium text-gray-900">{
                                                        formData.siteIds
                                                            .split(/[\n,]+/)
                                                            .map(s => s.trim())
                                                            .filter(s => s.length > 0)
                                                            .join(', ')
                                                    }</span>
                                            </div>
                                        )}


                                        <div className="border-t border-gray-200 pt-3 mt-3">
                                            <h4 className="text-sm font-semibold text-gray-900 mb-2">Thresholds:</h4>
                                            {formData.enableDetectMinute && (
                                                <div className="text-sm text-gray-600">
                                                    • Minute: <span
                                                        className="font-medium text-gray-900">{parseInt(formData.minuteThreshold || '0', 10)}</span>
                                                </div>
                                            )}
                                            {formData.enableDetectHour && (
                                                <div className="text-sm text-gray-600">
                                                    • Hour: <span
                                                        className="font-medium text-gray-900">{parseInt(formData.hourThreshold || '0', 10)}</span>
                                                </div>
                                            )}
                                            {formData.enableDetectDay && (
                                                <div className="text-sm text-gray-600">
                                                    • Day: <span
                                                        className="font-medium text-gray-900">{parseInt(formData.dayThreshold || '0', 10)}</span>
                                                </div>
                                            )}
                                        </div>

                                        {formData.emailRecipients && (
                                            <div className="border-t border-gray-200 pt-3 mt-3">
                                                <span
                                                    className="text-sm text-gray-600 block mb-1">Email Recipients:</span>
                                                <span
                                                    className="text-sm text-gray-900">{
                                                        formData.emailRecipients
                                                            .split(/[\n,]+/)
                                                            .map(e => e.trim())
                                                            .filter(e => e.length > 0)
                                                            .join(', ')
                                                    }</span>
                                            </div>
                                        )}

                                        <div className="border-t border-gray-200 pt-3 mt-3">
                                            <div className="flex items-center justify-start gap-2">
                                                <span className="text-sm text-gray-600">Notification:</span>
                                                <span className={`text-sm font-medium ${formData.enableNotification ? 'text-green-600' : 'text-gray-500'}`}>
                                                    {formData.enableNotification ? 'Enabled' : 'Disabled'}
                                                </span>
                                            </div>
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
                                {currentStep > CFD_FORM_STEP_INDEX.TYPE && (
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
                                {currentStep < CFD_FORM_STEP_INDEX.REVIEW ? (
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
                                            {isSubmitting ? 'Submitting...' : mode === CFD_FORM_MODES.CREATE ? 'Create Configuration' : 'Update Configuration'}
                                        </span>
                                        <span className="sm:hidden">
                                            {isSubmitting ? 'Saving...' : mode === CFD_FORM_MODES.CREATE ? 'Create' : 'Update'}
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

export default CFDConfigurationFormModal;
