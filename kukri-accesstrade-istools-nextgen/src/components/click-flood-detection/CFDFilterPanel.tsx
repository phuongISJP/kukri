'use client';

import React, {useEffect, useState} from 'react';
import {AlertCircle, Filter, RotateCcw, Search} from 'lucide-react';
import {Button, Form, FormErrorText, FormGroup, Input,} from '@/components/ui/tailwind';

import {cfdConfigLevelOptions, cfdStatusOptions,} from '@/constants/filterOptions';
import CampaignAsyncSelect from '@/components/ui/CampaignAsyncSelect';
import Select from 'react-select';
import {useCFDRuleSearch} from '@/hooks/useCFDRuleSearch';
import {CFDFilters, CFDRuleWithInheritance} from '@/types/cfd';
import {currentEnv} from '@/lib/environment';
import {SelectOption} from '@/types/select';
import {getTestId} from '@/utils/testId';

interface CFDFilterPanelProps {
    searchHook?: ReturnType<typeof useCFDRuleSearch> | {
        data: CFDRuleWithInheritance[];
        loading: boolean;
        error: string | null;
        hasSearched: boolean;
        search: (filters: CFDFilters) => Promise<void>;
        clearResults: () => void;
    };
}

export default function CFDFilterPanel({searchHook}: CFDFilterPanelProps = {}) {
    const [configLevel, setConfigLevel] = useState<string>('ALL');
    const [campaignId, setCampaignId] = useState<string | null>(null);
    const [siteIds, setSiteIds] = useState('');
    const [status, setStatus] = useState<string>('ALL');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const localHook = useCFDRuleSearch();
    const activeHook = searchHook || localHook;
    const {loading: searchLoading, error: searchError, search, clearResults} = activeHook;

    const validateCommaSeparatedIds = (value: string, maxCount: number, fieldName: string) => {
        if (!value) return '';
        const ids = value.split(',').map(id => id.trim());

        if (ids.length > maxCount) {
            return `Maximum of ${maxCount} ${fieldName} allowed.`;
        }

        for (const id of ids) {
            if (!/^\d+$/.test(id)) {
                return `${fieldName} must be comma-separated positive integers.`;
            }

            const idValue = parseInt(id, 10);
            if (idValue < 1 || idValue > 9999999) {
                return `${fieldName} must be between 1 and 9999999.`;
            }
        }
        return '';
    };

    const handleReset = () => {
        setConfigLevel('ALL');
        setCampaignId(null);
        setSiteIds('');
        setStatus('ALL');
        setErrors({});
        clearResults();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();


        const filters: CFDFilters = {
            configLevel: configLevel as CFDFilters['configLevel'],
            campaignId: campaignId,
            siteIds: siteIds.trim(),
            status: status as CFDFilters['status'],
        };

        try {
            await search(filters);
        } catch (error) {
            console.error('❌ Search failed:', error);
        }
    };

    useEffect(() => {
        const newErrors: { [key: string]: string } = {};
        newErrors.siteIds = validateCommaSeparatedIds(siteIds, 100, 'Site IDs');
        setErrors(newErrors);
    }, [siteIds]);

    const isSearchDisabled = Object.values(errors).some(Boolean) || searchLoading;

    const customSelectStyles = {
        control: (provided: Record<string, unknown>, state: { isFocused: boolean }) => ({
            ...provided,
            minHeight: '48px',
            borderColor: state.isFocused ? '#45a049' : '#d1d5db',
            boxShadow: state.isFocused ? '0 0 0 1px #45a049' : 'none',
            '&:hover': {
                borderColor: '#9ca3af'
            },
        }),
        option: (provided: Record<string, unknown>, state: { isSelected: boolean; isFocused: boolean }) => ({
            ...provided,
            backgroundColor: state.isSelected
                ? '#45a049'
                : state.isFocused
                    ? '#eff6ff'
                    : 'white',
            color: state.isSelected ? 'white' : '#374151',
        }),
    };

    return (
        <div {...getTestId('cfd-filter-panel')} className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-visible">
            {/* Header */}
            <div className="px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                    <Filter className="h-5 w-5 text-gray-500 flex-shrink-0"/>
                    <h3 className="text-base font-semibold text-gray-900">Filter Criteria</h3>
                </div>
            </div>

            {/* Form Content */}
            <div className="px-4 py-6 sm:px-6 relative">
                <Form onSubmit={handleSubmit} className="space-y-6">
                    {/* Row 1: Configuration Level & Site ID(s) */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">


                            {/* Config Level */}
                            <FormGroup>
                                <label htmlFor="configLevel" className="block text-sm font-medium text-gray-700 mb-2">
                                    Configuration Level
                                </label>
                                <Select<SelectOption<string>>
                                    id="configLevel"
                                    value={cfdConfigLevelOptions.find(opt => opt.value === configLevel)}
                                    onChange={(option) => setConfigLevel(option?.value || 'ALL')}
                                    options={cfdConfigLevelOptions}
                                    placeholder="Select level..."
                                    isSearchable={false}
                                    styles={customSelectStyles}
                                    menuPosition="fixed"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                />
                            </FormGroup>

                            {/* Site ID(s) */}
                            <FormGroup>
                                <label htmlFor="siteIds" className="block text-sm font-medium text-gray-700 mb-2">
                                    Site ID(s)
                                </label>
                                <Input
                type="text"
                id="siteIds"
                                    value={siteIds}
                                    onChange={(e) => setSiteIds(e.target.value)}
                                    placeholder="e.g., 1234, 5678, ..."
                                    error={!!errors.siteIds}
                                    inputSize="lg"
                                    />
                                    {errors.siteIds && (
                                    <FormErrorText>{errors.siteIds}</FormErrorText>
                                )}
                            </FormGroup>
                        </div>

                        {/* Row 2: Campaign & Status */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
                            {/* Campaign */}
                            <FormGroup>
                                <label htmlFor="campaignId" className="block text-sm font-medium text-gray-700 mb-2">
                                    Campaign
                                </label>
                                <CampaignAsyncSelect
                                    value={campaignId}
                                    onChange={(v) => setCampaignId(v as string | null)}
                countryCode={currentEnv.defaultSelectedCountryCode}
                                    placeholder="Search and select a campaign..."
                                    required={false}
                                error={false}
                                disabled={false}
                                    className=""
                                />
                            </FormGroup>

                            {/* Status */}
                            <FormGroup>
                                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                                    Status
                                </label>
                                <Select<SelectOption<string>>
                                    id="status"
                                    value={cfdStatusOptions.find(opt => opt.value === status)}
                                    onChange={(option) => setStatus(option?.value || 'ALL')}
                                    options={cfdStatusOptions}
                                    placeholder="Select status..."
                                    isSearchable={false}
                                    styles={customSelectStyles}
                                    menuPosition="fixed"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                />
                            </FormGroup>
                        </div>


                    {/* Action Buttons and Info */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                        {/* Action Buttons - Mobile-first responsive */}
                        <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:justify-end sm:space-x-6">
                            <Button
                                type="button"
                                variant="secondary"
                                size="md"
                                onClick={handleReset}
                                className="sm:w-auto"
                            >
                                <RotateCcw className="h-5 w-5 mr-2 sm:h-4 sm:w-4"/>
                                Reset
                            </Button>
                            <Button
                                type="submit"
                                size="md"
                                appearance={!isSearchDisabled ? 'primary' : 'default'}
                                disabled={isSearchDisabled}
                                className="sm:w-auto"
                            >
                                <Search className="h-5 w-5 mr-2 sm:h-4 sm:w-4"/>
                                {searchLoading ? 'Searching...' : 'Search'}
                            </Button>
                        </div>
                    </div>

                    {/* Search Error Display */}
                    {searchError && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-start">
                                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0"/>
                                <div className="text-sm text-red-800">
                                    <p className="font-medium">Search Error</p>
                                    <p className="mt-1">{searchError}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </Form>
            </div>
        </div>
    );
}
