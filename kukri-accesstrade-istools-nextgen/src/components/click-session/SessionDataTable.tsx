'use client';

import React, {useState} from 'react';
import {SessionTableRow, AdditionalParameter} from '@/types/session';
import {truncateText, copyToClipboard} from '@/utils/sessionUtils';
import {Copy, ExternalLink, Check, ChevronDown, ChevronRight} from 'lucide-react';
import {LoadingSpinner} from '@/components/ui/tailwind/LoadingSpinner';

interface SessionDataTableProps {
  sessions: SessionTableRow[];
  loading?: boolean;
  error?: string | null;
}

export default function SessionDataTable({
  sessions,
  loading = false,
  error = null,
}: SessionDataTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (index: number) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  // Helper to render parameter value with smart formatting
  const renderParamValue = (param: AdditionalParameter) => {
    const isUrl = param.value.startsWith('http://') || param.value.startsWith('https://');

    return (
      <div className="flex-1 min-w-0">
        {isUrl ? (
          <a
            href={param.value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 hover:underline break-all text-sm inline-flex items-center gap-1"
          >
            <span className="break-all">{param.value}</span>
            <ExternalLink className="h-3 w-3 flex-shrink-0" />
          </a>
        ) : (
          <span className="text-sm text-gray-900 break-all">{param.value}</span>
        )}
      </div>
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12">
        <div className="flex flex-col items-center justify-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Searching sessions...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-white rounded-lg border border-red-200 p-6">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">
            <svg
              className="h-5 w-5 text-red-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-medium text-red-800">
              Failed to load sessions
            </h3>
            <p className="mt-1 text-sm text-red-700">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (sessions.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12">
        <div className="text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No results found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Try searching with different session IDs
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* Results Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Search Results ({sessions.length} session{sessions.length !== 1 ? 's' : ''} found)
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                {/* Expand column */}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Session ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                RK
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Site ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Creative ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Click Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Parameters
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sessions.map((session, index) => {
              const isExpanded = expandedRows.has(index);
              const hasParams = session.additionalParameters.length > 0;
              const paramCount = session.additionalParameters.length;

              return (
                <React.Fragment key={session.uuid + index}>
                  {/* Main Row */}
                  <tr className="hover:bg-gray-50 transition-colors">
                    {/* Expand Button */}
                    <td className="px-6 py-4">
                      {hasParams && (
                        <button
                          onClick={() => toggleRow(index)}
                          className="p-1 hover:bg-gray-200 rounded transition-colors"
                          title={isExpanded ? 'Collapse details' : 'Expand details'}
                        >
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4 text-gray-600" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-gray-600" />
                          )}
                        </button>
                      )}
                    </td>

                    {/* Session ID */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span
                        className="font-mono text-gray-900"
                        title={session.uuid}
                      >
                        {truncateText(session.uuid, 12)}
                      </span>
                    </td>

                    {/* RK */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                      {session.rk}
                    </td>

                    {/* Site ID */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {session.siteNo}
                    </td>

                    {/* Creative ID */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {session.bannerId}
                    </td>

                    {/* Click Time */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">
                      {session.clickDate}
                    </td>

                    {/* Parameters Summary */}
                    <td className="px-6 py-4 text-sm">
                      {hasParams ? (
                        <div className="flex flex-wrap gap-1 items-center">
                          {session.additionalParameters.slice(0, 3).map((param, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center px-2 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium"
                              title={`${param.name}: ${param.value}`}
                            >
                              {param.name}
                            </span>
                          ))}
                          {paramCount > 3 && (
                            <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-gray-700 text-xs font-semibold">
                              +{paramCount - 3}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400">No parameters</span>
                      )}
                    </td>
                  </tr>

                  {/* Expanded Row - Additional Parameters Detail */}
                  {isExpanded && hasParams && (
                    <tr className="bg-gradient-to-r from-gray-50 to-blue-50/30">
                      <td colSpan={7} className="px-6 py-6">
                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="text-sm font-semibold text-gray-900">
                              Additional Parameters ({paramCount})
                            </h4>
                            <button
                              onClick={() => toggleRow(index)}
                              className="text-xs text-gray-500 hover:text-gray-700"
                            >
                              Collapse
                            </button>
                          </div>

                          {/* Parameters List - Table Layout for Better Readability */}
                          <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                              <thead className="bg-gray-50">
                                <tr>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/3">
                                    Parameter Name
                                  </th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Value
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="bg-white divide-y divide-gray-200">
                                {session.additionalParameters.map((param, i) => (
                                  <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-4 py-3">
                                      <span className="text-sm font-medium text-gray-900">
                                        {param.name}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3">
                                      {renderParamValue(param)}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
