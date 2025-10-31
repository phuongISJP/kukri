import React, {useState} from 'react';
import {cn} from '@/lib/utils';
import {getTestId} from '@/utils/testId';
import {CFD_VIEW_MODES, CFDViewMode} from '@/constants/cfd';

interface ViewModeToggleProps {
    viewMode: CFDViewMode;
    onViewModeChange: (mode: CFDViewMode) => void;
    className?: string;
}

const ViewModeToggle: React.FC<ViewModeToggleProps> = ({
                                                           viewMode,
                                                           onViewModeChange,
                                                           className
                                                       }) => {
    const [hoveredButton, setHoveredButton] = useState<CFDViewMode | null>(null);

    return (
        <div className={cn('inline-flex rounded-full border border-gray-200 bg-white px-1 py-0.5 relative', className)}>
            <button
                onClick={() => onViewModeChange(CFD_VIEW_MODES.GROUP)}
                onMouseEnter={() => setHoveredButton(CFD_VIEW_MODES.GROUP)}
                onMouseLeave={() => setHoveredButton(null)}
                className={cn(
                    'inline-flex items-center justify-center px-2 py-1.5 text-sm font-medium rounded-full transition-all relative',
                    viewMode === CFD_VIEW_MODES.GROUP
                        ? 'bg-primary-50 text-primary-700 border border-primary-300'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
                aria-label="Group View"
                {...getTestId('view-mode-group')}
            >
                <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                    />
                </svg>
                {hoveredButton === CFD_VIEW_MODES.GROUP && (
                    <div
                        className="absolute bottom-full mb-2 px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded whitespace-nowrap z-10">
                        Group View
                        <div
                            className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                )}
            </button>
            <button
                onClick={() => onViewModeChange(CFD_VIEW_MODES.LIST)}
                onMouseEnter={() => setHoveredButton(CFD_VIEW_MODES.LIST)}
                onMouseLeave={() => setHoveredButton(null)}
                className={cn(
                    'inline-flex items-center justify-center px-2 py-1.5 text-sm font-medium rounded-full transition-all relative',
                    viewMode === CFD_VIEW_MODES.LIST
                        ? 'bg-primary-50 text-primary-700 border border-primary-300'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
                aria-label="List View"
                {...getTestId('view-mode-list')}
            >
                <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                    />
                </svg>
                {hoveredButton === CFD_VIEW_MODES.LIST && (
                    <div
                        className="absolute bottom-full mb-2 px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded whitespace-nowrap z-10">
                        List View
                        <div
                            className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                )}
            </button>
        </div>
    );
};

export default ViewModeToggle;
