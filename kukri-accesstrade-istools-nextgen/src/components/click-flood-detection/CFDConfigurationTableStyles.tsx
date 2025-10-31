'use client';

import React from 'react';
import {getTestId} from '@/utils/testId';


export const cfdTableStyles = {

    table: `
    w-full border-collapse border-spacing-0
    overflow-x-auto
    md:overflow-x-visible
  `,


    mobileWrapper: `
    overflow-x-auto
    -webkit-overflow-scrolling: touch
    scrollbar-width: thin
    scrollbar-color: #cbd5e0 #f7fafc
  `,


    indent: {
        level0: 'pl-2',
        level1: 'pl-6 bg-gray-50',
        level2: 'pl-10 bg-blue-50',
    },


    focusRing: `
    focus:outline-none
    focus:ring-2
    focus:ring-blue-500
    focus:ring-offset-2
    focus:ring-offset-white
  `,


    touchTarget: `
    min-h-[44px]
    min-w-[44px]
    flex
    items-center
    justify-center
  `,


    status: {
        enabled: 'text-green-600 bg-green-50 border-green-200',
        disabled: 'text-red-600 bg-red-50 border-red-200',
        inherited: 'text-blue-600 bg-blue-50 border-blue-200',
    },


    warning: {
        base: 'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
        orphaned: 'bg-amber-100 text-amber-800 border border-amber-200',
        conflict: 'bg-red-100 text-red-800 border border-red-200',
    },


    threshold: {
        inherited: 'text-gray-600 italic bg-gray-50 border-gray-200',
        overridden: 'text-gray-900 font-medium bg-white border-gray-300',
        conflict: 'text-red-800 bg-red-50 border-red-200',
    },
};


export const ResponsiveTableWrapper: React.FC<{ children: React.ReactNode }> = ({children}) => {
    return (
        <div className={cfdTableStyles.mobileWrapper}>
            <div className="min-w-full">
                {children}
            </div>
        </div>
    );
};


export const AccessibleExpandButton: React.FC<{
    isExpanded: boolean;
    onClick: () => void;
    configurationId: string;
    configurationName?: string;
}> = ({isExpanded, onClick, configurationId, configurationName}) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`${cfdTableStyles.touchTarget} ${cfdTableStyles.focusRing} rounded hover:bg-gray-100`}
            {...getTestId(`expand-chevron-${configurationId}`)}
            aria-expanded={isExpanded}
            aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${configurationName || 'configuration'}`}
        >
            <svg
                className="h-4 w-4 transition-transform duration-200"
                style={{transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)'}}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
        </button>
    );
};


export const AccessibleConfigurationCheckbox: React.FC<{
    checked: boolean;
    onChange: (checked: boolean) => void;
    configurationId: string;
    configurationName?: string;
}> = ({checked, onChange, configurationId, configurationName}) => {
    return (
        <label className="flex items-center space-x-2 cursor-pointer">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className={`${cfdTableStyles.focusRing} h-4 w-4 text-blue-600 border-gray-300 rounded`}
                {...getTestId(`configuration-checkbox-${configurationId}`)}
                aria-label={`Select ${configurationName || 'configuration'}`}
            />
            <span className="sr-only">Select {configurationName || 'configuration'}</span>
        </label>
    );
};


export const ScreenReaderAnnouncement: React.FC<{ message: string }> = ({message}) => {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="sr-only"
        >
            {message}
        </div>
    );
};


export const CFDTableSkeleton: React.FC = () => {
    return (
        <div className="animate-pulse" {...getTestId("loading-skeleton")}>
            <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex space-x-4">
                        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                        <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};
