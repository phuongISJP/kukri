/**
 * Date range labels for the date range picker, can add more labels as needed
 */
export enum dateRangeLabels {
    TODAY = 'Today',
    YESTERDAY = 'Yesterday',
    THIS_WEEK = 'This Week',
    LAST_WEEK = 'Last Week',
    THIS_MONTH = 'This Month',
    LAST_MONTH = 'Last Month',
    LAST_12_MONTHS = 'Last 12 Months',
    THIS_YEAR = 'This Year',
    LAST_YEAR = 'Last Year',
}

/**
 * Date range labels for payment date range picker
 */
export const reportRangeLabels: string[] = [
    dateRangeLabels.LAST_12_MONTHS,
    dateRangeLabels.THIS_YEAR,
    dateRangeLabels.LAST_YEAR,
];
