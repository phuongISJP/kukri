'use client';

import React, {useState} from 'react';
import {Panel} from '@/components/ui/tailwind/Panel';
import {Form, FormGroup, FormControlLabel, FormErrorText, FormHelperText} from '@/components/ui/tailwind/Form';
import {Button} from '@/components/ui/tailwind/Button';
import {Search, RotateCcw, Filter, Info} from 'lucide-react';
import CampaignAsyncSelect from '@/components/ui/CampaignAsyncSelect';
import {currentEnv} from '@/lib/environment';
import {generateSessionIds} from '@/utils/sessionUtils';
import {getTestId} from '@/utils/testId';

interface SessionFilterPanelProps {
  onSearch: (campaignNo: string, sessionIds: string[]) => void;
  isLoading?: boolean;
}

const MAX_SESSION_IDS = 100;

export default function SessionFilterPanel({
  onSearch,
  isLoading = false,
}: SessionFilterPanelProps) {
  const [campaignId, setCampaignId] = useState<string | null>(null);
  const [sessionIds, setSessionIds] = useState('');
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const [errors, setErrors] = useState<{
    campaignId?: string;
    sessionIds?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!campaignId) {
      newErrors.campaignId = 'Campaign selection is required';
    }

    if (!sessionIds.trim()) {
      newErrors.sessionIds = 'Session IDs are required';
    } else {
      const lines = sessionIds
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      if (lines.length === 0) {
        newErrors.sessionIds = 'Please enter at least one session ID';
      } else if (lines.length > MAX_SESSION_IDS) {
        newErrors.sessionIds = `Maximum ${MAX_SESSION_IDS} session IDs allowed (you entered ${lines.length})`;
      } else {
        const uniqueIds = new Set(lines);
        if (uniqueIds.size !== lines.length) {
          const duplicates = lines.filter((id, index) => lines.indexOf(id) !== index);
          const uniqueDuplicates = [...new Set(duplicates)];
          newErrors.sessionIds = `Duplicate session IDs found: ${uniqueDuplicates.slice(0, 3).join(', ')}${uniqueDuplicates.length > 3 ? ` and ${uniqueDuplicates.length - 3} more` : ''}`;
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = () => {
    setHasAttemptedSubmit(true);

    if (!validateForm()) {
      return;
    }

    const sessionIdList = sessionIds
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    onSearch(campaignId!, sessionIdList);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSearch();
  };

  const handleReset = () => {
    setCampaignId(null);
    setSessionIds('');
    setErrors({});
    setHasAttemptedSubmit(false);
  };

  const handleSessionIdsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSessionIds(e.target.value);
    if (errors.sessionIds) {
      setErrors((prev) => ({...prev, sessionIds: undefined}));
    }
  };

  const sessionIdLines = sessionIds
    .split('\n')
    .filter((line) => line.trim().length > 0).length;

  const hasData = campaignId || sessionIds.trim().length > 0;
  const isSearchDisabled = !campaignId || !sessionIds.trim() || Object.keys(errors).some(key => errors[key as keyof typeof errors]) || isLoading;

  return (
    <div className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-visible mb-6">
      {/* Header - Similar to Rank History */}
      <div className="px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Filter className="h-5 w-5 text-gray-500 flex-shrink-0" />
          <h3 className="text-base font-semibold text-gray-900">Search Criteria</h3>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4 py-6 sm:px-6">
        <Form onSubmit={handleFormSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campaign Select */}
          <FormGroup>
            <label htmlFor="campaignId" className="block text-sm font-medium text-gray-700 mb-2">
              Campaign <span className="text-red-500 ml-1">*</span>
            </label>
            <CampaignAsyncSelect
              value={campaignId}
              onChange={(v) => {
                setCampaignId(v as string | null);
                if (errors.campaignId) {
                  setErrors((prev) => ({...prev, campaignId: undefined}));
                }
              }}
              countryCode={currentEnv.defaultSelectedCountryCode}
              placeholder="Search and select a campaign..."
              required
              error={hasAttemptedSubmit && !campaignId}
              disabled={isLoading}
            />
            {hasAttemptedSubmit && !campaignId && (
              <FormErrorText>Campaign selection is required</FormErrorText>
            )}
          </FormGroup>

          {/* Session IDs Textarea */}
          <FormGroup>
            <FormControlLabel htmlFor="sessionIds" required>
              Session IDs
            </FormControlLabel>
            <textarea
              id="sessionIds"
              className={`
                w-full px-3 py-2 border rounded-md
                focus:outline-none focus:ring-2 focus:ring-blue-500
                disabled:bg-gray-100 disabled:cursor-not-allowed
                ${errors.sessionIds ? 'border-red-500' : 'border-gray-300'}
              `}
              rows={8}
              placeholder="XxKc8tc6NpOtCp01D1uH6UapAiC7w2RtKoKkEM34A5TgnOsG&#10;naj0BIiOWx30qU2lGpkUZgvXZoKq3YHQHaomIzmyRA49tpRh&#10;..."
              value={sessionIds}
              onChange={handleSessionIdsChange}
              disabled={isLoading}
            />
            {errors.sessionIds && (
              <FormErrorText>{errors.sessionIds}</FormErrorText>
            )}
            <div className="flex items-center justify-between mt-1">
              <FormHelperText className="mt-0">
                Enter one session ID per line
              </FormHelperText>
              <span className={`text-xs ${sessionIdLines > MAX_SESSION_IDS ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
                {sessionIdLines} / {MAX_SESSION_IDS}
              </span>
            </div>
          </FormGroup>
        </div>

        {/* Validation Message - Only show for campaign/session issues when not loading */}
        {(!campaignId || !sessionIds.trim()) && !isLoading && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg mt-6">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
              <div className="text-sm text-amber-800">
                {!campaignId && !sessionIds.trim() ? (
                  <>
                    <p className="font-medium">Campaign and session IDs required</p>
                    <p className="mt-1">Please select a campaign and enter session IDs before searching.</p>
                  </>
                ) : !campaignId ? (
                  <>
                    <p className="font-medium">Campaign selection required</p>
                    <p className="mt-1">Please select a campaign before searching.</p>
                  </>
                ) : (
                  <>
                    <p className="font-medium">Session IDs required</p>
                    <p className="mt-1">Please enter at least one session ID before searching.</p>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-6">
          <Button
            type="submit"
            disabled={isSearchDisabled}
            loading={isLoading}
            appearance={!isSearchDisabled ? 'primary' : 'default'}
          >
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>

          <Button
            type="button"
            onClick={handleReset}
            disabled={isLoading || !hasData}
            variant="outline"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
        </Form>
      </div>
    </div>
  );
}
