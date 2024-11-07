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
    LAST_3_MONTHS = 'Last 3 Months',
    LAST_6_MONTHS = 'Last 6 Months',
    NEXT_3_MONTHS = 'Next 3 Months',
    NEXT_6_MONTHS = 'Next 6 Months',
}

/**
 * Date range labels for upsized rewards filter
 */
export const upsizedRangeLabels: string[] = [
    dateRangeLabels.THIS_MONTH,
    dateRangeLabels.LAST_6_MONTHS,
    dateRangeLabels.LAST_3_MONTHS,
    dateRangeLabels.NEXT_3_MONTHS,
    dateRangeLabels.NEXT_6_MONTHS,
];