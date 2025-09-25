import type { Publisher, MonthlyRecord, SearchFilters, ExportConfig } from '@/types/publisher';

export interface ExportData {
  publishers: Publisher[];
  monthlyRecords: Record<string, MonthlyRecord[]>;
  filters: SearchFilters;
}

const HEADER_FIELD_MAPPING: Record<string, string> = {
  'Month': 'month',
  'Site ID': 'siteId',
  'Campaign ID': 'campaignId',
  'Current Rank': 'currentRank',
  'Previous Rank': 'previousRank',
  'Updated By': 'updatedBy',
  'Updated On': 'updatedOn',
  'Change Type': 'changeType'
};

export const convertToCSV = (data: Array<Record<string, unknown>>, headers: string[]): string => {
  const csvContent = [
    headers.join(','),
    ...data.map(row =>
      headers.map(header => {
        const fieldName = HEADER_FIELD_MAPPING[header] || header;
        const value = row[fieldName as keyof typeof row];
        if (value === null || value === undefined) return '';
        const stringValue = String(value);
        if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
          return `"${stringValue.replace(/"/g, '""')}"`;
        }
        return stringValue;
      }).join(',')
    )
  ].join('\n');

  return csvContent;
};

/**
 * Formats publisher data and their monthly records for CSV export.
 *
 * IMPORTANT: This function exports ALL monthly records for each publisher,
 * regardless of whether the user has expanded the records in the UI.
 * This ensures complete data export even if users haven't manually expanded each publisher.
 *
 * @param publishers - Array of publishers to export
 * @param monthlyRecords - All monthly records keyed by publisher ID
 * @returns Formatted data array ready for CSV conversion
 */
export const formatMonthlyRecordsForExport = (
  publishers: Publisher[],
  monthlyRecords: Record<string, MonthlyRecord[]>
): Array<Record<string, unknown>> => {
  const exportData: Array<Record<string, unknown>> = [];

  publishers.forEach(publisher => {
    const records = monthlyRecords[publisher.id] || [];
    
    if (records.length === 0) {
      return;
    }
    
    records.forEach(record => {
      exportData.push({
        month: record.month,
        siteId: record.siteId,
        campaignId: record.campaignId,
        currentRank: record.currentRank || '',
        previousRank: record.previousRank || '',
        updatedBy: record.updatedBy || '',
        updatedOn: formatDateTime(record.updatedOn || ''),
        changeType: record.changeType
      });
    });
  });
  
  return exportData.sort((a, b) => {
    const monthA = String((a as Record<string, unknown>).month ?? '');
    const monthB = String((b as Record<string, unknown>).month ?? '');
    if (monthA !== monthB) {
      return monthB.localeCompare(monthA);
    }
    const siteA = String((a as Record<string, unknown>).siteId ?? '');
    const siteB = String((b as Record<string, unknown>).siteId ?? '');
    if (siteA !== siteB) {
      return siteA.localeCompare(siteB);
    }
    const campaignA = String((a as Record<string, unknown>).campaignId ?? '');
    const campaignB = String((b as Record<string, unknown>).campaignId ?? '');
    return campaignA.localeCompare(campaignB);
  });
};

export const getCSVHeaders = (): string[] => {
  return [
    'Month',
    'Site ID',
    'Campaign ID',
    'Current Rank',
    'Previous Rank',
    'Updated By',
    'Updated On',
    'Change Type'
  ];
};

export const formatDateTime = (dateValue: string): string => {
  if (!dateValue) return '';
  
  const date = new Date(dateValue);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const downloadCSV = (csvContent: string, filename: string = 'export.csv'): void => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};

export const generateFilename = (filters: SearchFilters, config: ExportConfig): string => {
  const baseFilename = config.filename || 'publisher-rank-history';
  
  let suffix = '';
  if (filters.dateRange) {
    const startMonth = formatToMonthString(filters.dateRange.startDate);
    const endMonth = formatToMonthString(filters.dateRange.endDate);
    suffix += `_${startMonth}-to-${endMonth}`;
  }
 
  
  return `${baseFilename}${suffix}.csv`;
};

/**
 * Convert date string to YYYY-MM format for month representation
 * @param dateStr - Date string (can be YYYY-MM-DD or YYYY-MM format)
 * @returns YYYY-MM formatted string
 */
const formatToMonthString = (dateStr: string): string => {
  if (!dateStr) return '';
  
  // If already in YYYY-MM format, return as is
  if (/^\d{4}-\d{2}$/.test(dateStr)) {
    return dateStr;
  }
  
  // If in YYYY-MM-DD format, extract YYYY-MM
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return dateStr.substring(0, 7); // Get YYYY-MM part
  }
  
  // For ISO dates or other formats, extract YYYY-MM from the string first if possible
  const isoMatch = dateStr.match(/^(\d{4}-\d{2})-\d{2}T/);
  if (isoMatch) {
    return isoMatch[1]; // Return the YYYY-MM part
  }
  
  // Try to parse as date and format to YYYY-MM (as fallback)
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) {
      return dateStr; // Return original if can't parse
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  } catch {
    return dateStr; // Fallback to original string
  }
};

export const exportToCSV = async (
  exportData: ExportData,
  config: ExportConfig = { format: 'csv', includeFilters: true }
): Promise<void> => {
  try {
    const { publishers, monthlyRecords, filters } = exportData;
    
    const formattedData = formatMonthlyRecordsForExport(publishers, monthlyRecords);
    
    const headers = getCSVHeaders();
    
    const csvContent = convertToCSV(formattedData, headers);
    
    let finalContent = csvContent;
    if (config.includeFilters) {
      const filterComments = generateFilterComments(filters);
      if (filterComments) {
        finalContent = filterComments + '\n' + csvContent;
      }
    }
    
    const filename = generateFilename(filters, config);
    
    downloadCSV(finalContent, filename);
    
  } catch (error) {
    console.error('Error exporting CSV:', error);
    throw new Error('Failed to export CSV file');
  }
};

const generateFilterComments = (filters: SearchFilters): string => {
  const comments: string[] = [];
  comments.push('# Publisher Rank History Export');
  
  if (filters.dateRange) {
    const startMonth = formatToMonthString(filters.dateRange.startDate);
    const endMonth = formatToMonthString(filters.dateRange.endDate);
    comments.push(`# Date Range: ${startMonth} to ${endMonth}`);
  }
  
  if (filters.statuses && filters.statuses.length > 0) {
    comments.push(`# Publisher Status Filter: ${filters.statuses.join(', ')}`);
  }
  
  if (filters.publisherIds && filters.publisherIds.length > 0) {
    comments.push(`# Publisher IDs: ${filters.publisherIds.join(', ')}`);
  }
  
  if (filters.siteIds && filters.siteIds.length > 0) {
    comments.push(`# Site IDs: ${filters.siteIds.join(', ')}`);
  }
  
  if (filters.campaignIds && filters.campaignIds.length > 0) {
    comments.push(`# Campaign IDs: ${filters.campaignIds.join(', ')}`);
  }
  
  if (filters.countries && filters.countries.length > 0) {
    comments.push(`# Countries: ${filters.countries.join(', ')}`);
  }
  
  if (filters.changeTypes && filters.changeTypes.length > 0) {
    comments.push(`# Change Types: ${filters.changeTypes.join(', ')}`);
  }
  
  if (filters.hasChangesOnly) {
    comments.push('# Showing only records with changes');
  }
  
  if (filters.searchQuery) {
    comments.push(`# Search Query: ${filters.searchQuery}`);
  }
  
  comments.push('#');
  
  return comments.join('\n');
};
