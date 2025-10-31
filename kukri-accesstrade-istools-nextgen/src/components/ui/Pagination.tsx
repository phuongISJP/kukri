import React from 'react';
import {cn} from '@/lib/utils';
import {getTestId} from '@/utils/testId';

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
}

interface PaginationProps {
  pagination: PaginationInfo;
  onPageChange: (page: number, pageSize: number) => void;
  itemName: string;
  pageSizeOptions?: number[];
  className?: string;
  'data-testid'?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  pagination,
  onPageChange,
  itemName = 'items',
  pageSizeOptions = [10, 25, 50, 100],
  className,
  'data-testid': testId,
}) => {
  const actualTotalPages = Math.max(1, Math.ceil(pagination.totalRecords / pagination.pageSize));
  const adjustedPagination = {
    ...pagination,
    totalPages: actualTotalPages,
    currentPage: Math.min(pagination.currentPage, actualTotalPages) 
  };

  const showNavigationControls = adjustedPagination.totalPages > 1;
  const getPageNumbers = () => {
    const delta = 2; 
    const range = [];
    const rangeWithDots = [];
    
    for (let i = Math.max(2, adjustedPagination.currentPage - delta); 
         i <= Math.min(adjustedPagination.totalPages - 1, adjustedPagination.currentPage + delta); 
         i++) {
      range.push(i);
    }
    
    if (adjustedPagination.currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }
    
    rangeWithDots.push(...range);
    
    if (adjustedPagination.currentPage + delta < adjustedPagination.totalPages - 1) {
      rangeWithDots.push('...', adjustedPagination.totalPages);
    } else if (adjustedPagination.totalPages > 1) {
      rangeWithDots.push(adjustedPagination.totalPages);
    }
    
    return rangeWithDots;
  };

  return (
    <div className={cn("px-3 sm:px-4 py-2 sm:py-3 bg-gray-50 border-t border-gray-200", className)}>
      {/* Mobile & Tablet: Stacked/Wrapped Layout */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">

        {/* Row 1: Info & Page Size - Left side */}
        <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4">
          {/* Total info - Shortened on mobile */}
          <div className="text-xs sm:text-sm text-gray-600">
            <span className="hidden sm:inline">Show </span>
            {Math.min(pagination.pageSize, pagination.totalRecords)} of {pagination.totalRecords.toLocaleString()} {itemName}
          </div>

          {/* Page size dropdown - Compact on mobile */}
          <select
            value={pagination.pageSize}
            onChange={(e) => onPageChange(1, parseInt(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 text-xs sm:text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            {pageSizeOptions.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        {/* Row 2: Navigation Controls - Right side on desktop, full width on mobile */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
          {/* Page info - Always visible but compact on mobile */}
          <div className="text-xs sm:text-sm text-gray-600 whitespace-nowrap transition-all duration-300 ease-in-out">
            Page {adjustedPagination.currentPage} of {adjustedPagination.totalPages}
          </div>

          {showNavigationControls && (
          <div className="hidden lg:flex text-sm text-gray-600 mr-2 transition-all duration-300 ease-in-out">
            {((adjustedPagination.currentPage - 1) * adjustedPagination.pageSize) + 1} - {Math.min(adjustedPagination.currentPage * adjustedPagination.pageSize, adjustedPagination.totalRecords)} of {adjustedPagination.totalRecords.toLocaleString()}
          </div>
          )}

          {/* Navigation buttons - Larger touch targets on mobile */}
          <div className="flex items-center gap-1">
            {/* First page */}
            <button
              onClick={() => onPageChange(1, adjustedPagination.pageSize)}
              disabled={adjustedPagination.currentPage <= 1}
              className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation transition-all duration-200 ease-in-out hover:scale-105 active:scale-95"
              title="First page"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>

            {/* Previous page */}
            <button
              {...getTestId(testId ? `${testId}-previous` : 'pagination-previous')}
              onClick={() => onPageChange(adjustedPagination.currentPage - 1, adjustedPagination.pageSize)}
              disabled={adjustedPagination.currentPage <= 1}
              className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation transition-all duration-200 ease-in-out hover:scale-105 active:scale-95"
              title="Previous page"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Page numbers - Hidden on mobile, visible on tablet+, only shown when multiple pages */}
            {showNavigationControls && (
            <div className="hidden sm:flex items-center gap-1">
              {getPageNumbers().map((page, index) => {
              if (page === '...') {
                return (
                  <span key={`dots-${index}`} className="px-2 text-gray-400">
                    ...
                  </span>
                );
              }

              const pageNum = page as number;
              const isCurrent = pageNum === adjustedPagination.currentPage;

              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum, adjustedPagination.pageSize)}
                  className={cn(
                    "w-8 h-8 flex items-center justify-center text-sm border rounded transition-all duration-300 ease-in-out",
                    isCurrent
                      ? "bg-primary-600 border-primary-600 text-white scale-110"
                      : "border-gray-300 hover:bg-gray-50 text-gray-700 hover:scale-105"
                  )}
                >
                  {pageNum}
                </button>
              );
              })}
            </div>
            )}

            {/* Next page */}
            <button
              {...getTestId(testId ? `${testId}-next` : 'pagination-next')}
              onClick={() => onPageChange(adjustedPagination.currentPage + 1, adjustedPagination.pageSize)}
              disabled={adjustedPagination.currentPage >= adjustedPagination.totalPages}
              className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation transition-all duration-200 ease-in-out hover:scale-105 active:scale-95"
              title="Next page"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Last page */}
            <button
              onClick={() => onPageChange(adjustedPagination.totalPages, adjustedPagination.pageSize)}
              disabled={adjustedPagination.currentPage >= adjustedPagination.totalPages}
              className="w-9 h-9 sm:w-8 sm:h-8 flex items-center justify-center text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation transition-all duration-200 ease-in-out hover:scale-105 active:scale-95"
              title="Last page"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M6 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pagination;