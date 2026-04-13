'use client';

import React, { useState, useMemo } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X, AlertCircle, RefreshCcw, Link as LinkIcon, Hash } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGetFailedPostbackDetailsQuery } from '@/store/features/postback/postbackApi';
import { FailedPostbackDetail } from '@/types/postback';

interface FailedPostbackDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  date: string;
  siteId: number;
  totalFailed: number;
}

const FailedPostbackDetailsDialog: React.FC<FailedPostbackDetailsDialogProps> = ({
  open,
  onClose,
  date,
  siteId,
  totalFailed,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data, isLoading, isError, error } = useGetFailedPostbackDetailsQuery(
    { date, siteId },
    { skip: !open } // Only fetch when dialog is open
  );

  // Reset to page 1 when dialog opens
  React.useEffect(() => {
    if (open) {
      setCurrentPage(1);
    }
  }, [open]);

  // Paginate data
  const paginatedData = useMemo(() => {
    if (!data || !data.data) return [];
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.data.slice(startIndex, endIndex);
  }, [data, currentPage]);

  const totalPages = useMemo(() => {
    if (!data || !data.data) return 0;
    return Math.ceil(data.data.length / itemsPerPage);
  }, [data]);

  const formatTimestamp = (timestamp?: string): string => {
    if (!timestamp) return 'N/A';
    try {
      const date = new Date(timestamp);
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return timestamp;
    }
  };

  const formatDate = (dateStr: string): string => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[9998] bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-[9999] w-full max-w-4xl translate-x-[-50%] translate-y-[-50%] border border-gray-200 bg-white shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 bg-gradient-to-r from-red-50 to-orange-50">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 p-2 rounded-full bg-red-100">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <DialogPrimitive.Title className="text-xl font-semibold text-gray-900">
                  Failed Postback Details
                </DialogPrimitive.Title>
                <div className="text-sm text-gray-600 mt-1">
                  {formatDate(date)} • Site ID: <span className="font-semibold">{siteId}</span> • Total Failed: <span className="font-semibold text-red-600">{totalFailed}</span>
                </div>
              </div>
            </div>
            <DialogPrimitive.Close className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
              <X className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {isLoading && (
              <div className="flex items-center justify-center py-12">
                <div className="flex flex-col items-center gap-3">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
                  <p className="text-sm text-gray-600">Loading failed postback details...</p>
                </div>
              </div>
            )}

            {isError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-red-900">Error Loading Details</h4>
                    <p className="text-sm text-red-700 mt-1">
                      {error && 'message' in error ? String(error.message) : 'Failed to load postback details. Please try again.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!isLoading && !isError && data && data.data.length === 0 && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No failed postback details found.</p>
              </div>
            )}

            {!isLoading && !isError && data && data.data.length > 0 && (
              <div className="space-y-4">
                {paginatedData.map((detail, index) => (
                  <FailedPostbackCard 
                    key={detail.conversionId} 
                    detail={detail} 
                    index={(currentPage - 1) * itemsPerPage + index} 
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <p className="text-sm text-gray-600">
                  {!isLoading && data && (
                    <>
                      Showing <span className="font-semibold">{(currentPage - 1) * itemsPerPage + 1}</span> to{' '}
                      <span className="font-semibold">{Math.min(currentPage * itemsPerPage, data.data.length)}</span> of{' '}
                      <span className="font-semibold">{data.data.length}</span> failed {data.data.length === 1 ? 'postback' : 'postbacks'}
                    </>
                  )}
                </p>
                {!isLoading && data && totalPages > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-600">
                      Page <span className="font-semibold">{currentPage}</span> of <span className="font-semibold">{totalPages}</span>
                    </span>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage >= totalPages}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition"
                    >
                      Next
                    </button>
                  </div>
                )}
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition"
              >
                Close
              </button>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

interface FailedPostbackCardProps {
  detail: FailedPostbackDetail;
  index: number;
}

const FailedPostbackCard: React.FC<FailedPostbackCardProps> = ({ detail, index }) => {
  const formatTimestamp = (timestamp?: string): string => {
    if (!timestamp) return 'N/A';
    try {
      const date = new Date(timestamp);
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return timestamp;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-100 text-red-700 text-sm font-semibold">
          {index + 1}
        </span>
        <h4 className="text-sm font-medium text-gray-500">Failed Postback #{index + 1}</h4>
      </div>

      {/* Details Grid */}
      <div className="space-y-3">
        {/* Conversion ID */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <Hash className="h-4 w-4 text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Conversion ID
            </p>
            <p className="text-sm font-mono text-gray-900 break-all">
              {detail.conversionId}
            </p>
          </div>
        </div>

        {/* Postback URL */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <LinkIcon className="h-4 w-4 text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Postback URL
            </p>
            <a
              href={detail.postbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-mono text-blue-600 hover:text-blue-800 hover:underline break-all"
            >
              {detail.postbackUrl}
            </a>
          </div>
        </div>

        {/* Error Message */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <AlertCircle className="h-4 w-4 text-red-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Error Message
            </p>
            <div className="text-sm text-red-700 bg-red-50 px-3 py-2 rounded border border-red-200 max-h-48 overflow-y-auto break-words whitespace-pre-wrap">
              {detail.errorMessage}
            </div>
          </div>
        </div>

        {/* Retry Count */}
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            <RefreshCcw className="h-4 w-4 text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
              Retry Count
            </p>
            <div className="flex items-center gap-2">
              <span className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-semibold',
                detail.retryCount === 0 ? 'bg-gray-100 text-gray-800' :
                detail.retryCount <= 2 ? 'bg-yellow-100 text-yellow-800' :
                'bg-orange-100 text-orange-800'
              )}>
                {detail.retryCount} {detail.retryCount === 1 ? 'retry' : 'retries'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FailedPostbackDetailsDialog;
