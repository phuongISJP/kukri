/**
 * Date Helpers for E2E Tests
 *
 * Provides utilities for date manipulation and formatting in tests.
 * Useful for testing date pickers, reports, and time-sensitive features.
 *
 * Usage:
 * ```typescript
 * import { formatDate, getDateRange, addDays } from '../utils/date-helpers';
 *
 * const today = formatDate(new Date());
 * const { startDate, endDate } = getDateRange(30);
 * ```
 */

/**
 * Format date to YYYY-MM-DD string
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format date to MM/DD/YYYY string
 */
export function formatDateUS(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
}

/**
 * Format date to DD/MM/YYYY string
 */
export function formatDateEU(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Format date with time (YYYY-MM-DD HH:MM:SS)
 */
export function formatDateTime(date: Date): string {
  const datePart = formatDate(date);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${datePart} ${hours}:${minutes}:${seconds}`;
}

/**
 * Get today's date
 */
export function getToday(): Date {
  return new Date();
}

/**
 * Get today's date as formatted string
 */
export function getTodayFormatted(): string {
  return formatDate(getToday());
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Subtract days from a date
 */
export function subtractDays(date: Date, days: number): Date {
  return addDays(date, -days);
}

/**
 * Add months to a date
 */
export function addMonths(date: Date, months: number): Date {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
}

/**
 * Subtract months from a date
 */
export function subtractMonths(date: Date, months: number): Date {
  return addMonths(date, -months);
}

/**
 * Get date range (start and end dates)
 */
export function getDateRange(daysBack: number): { startDate: string; endDate: string } {
  const endDate = getToday();
  const startDate = subtractDays(endDate, daysBack);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
}

/**
 * Get date range for current month
 */
export function getCurrentMonthRange(): { startDate: string; endDate: string } {
  const now = getToday();
  const startDate = new Date(now.getFullYear(), now.getMonth(), 1);
  const endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
}

/**
 * Get date range for previous month
 */
export function getPreviousMonthRange(): { startDate: string; endDate: string } {
  const now = getToday();
  const startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth(), 0);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
}

/**
 * Get date range for current week (Monday to Sunday)
 */
export function getCurrentWeekRange(): { startDate: string; endDate: string } {
  const now = getToday();
  const dayOfWeek = now.getDay();
  const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  const monday = subtractDays(now, diffToMonday);
  const sunday = addDays(monday, 6);

  return {
    startDate: formatDate(monday),
    endDate: formatDate(sunday),
  };
}

/**
 * Get date range for previous week
 */
export function getPreviousWeekRange(): { startDate: string; endDate: string } {
  const currentWeek = getCurrentWeekRange();
  const startDate = subtractDays(new Date(currentWeek.startDate), 7);
  const endDate = subtractDays(new Date(currentWeek.endDate), 7);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
}

/**
 * Get yesterday's date
 */
export function getYesterday(): Date {
  return subtractDays(getToday(), 1);
}

/**
 * Get yesterday's date as formatted string
 */
export function getYesterdayFormatted(): string {
  return formatDate(getYesterday());
}

/**
 * Get tomorrow's date
 */
export function getTomorrow(): Date {
  return addDays(getToday(), 1);
}

/**
 * Get tomorrow's date as formatted string
 */
export function getTomorrowFormatted(): string {
  return formatDate(getTomorrow());
}

/**
 * Check if date is weekend
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6; // Sunday or Saturday
}

/**
 * Get first day of month
 */
export function getFirstDayOfMonth(date: Date = getToday()): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

/**
 * Get last day of month
 */
export function getLastDayOfMonth(date: Date = getToday()): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

/**
 * Parse date from string (YYYY-MM-DD)
 */
export function parseDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Get number of days between two dates
 */
export function getDaysBetween(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000; // hours * minutes * seconds * milliseconds
  return Math.round(Math.abs((date1.getTime() - date2.getTime()) / oneDay));
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date, date2: Date): boolean {
  return formatDate(date1) === formatDate(date2);
}

/**
 * Get date range for last N days (excluding today)
 */
export function getLastNDaysRange(days: number): { startDate: string; endDate: string } {
  const endDate = getYesterday();
  const startDate = subtractDays(endDate, days - 1);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
}

/**
 * Get date range for last N months
 */
export function getLastNMonthsRange(months: number): { startDate: string; endDate: string } {
  const endDate = getToday();
  const startDate = subtractMonths(endDate, months);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate),
  };
}

/**
 * Format date for specific locale
 */
export function formatDateForLocale(date: Date, locale: 'en' | 'vi' | 'id' | 'th' | 'ja' | 'zh'): string {
  const localeMap = {
    en: 'en-US',
    vi: 'vi-VN',
    id: 'id-ID',
    th: 'th-TH',
    ja: 'ja-JP',
    zh: 'zh-CN',
  };

  return date.toLocaleDateString(localeMap[locale]);
}

/**
 * Get common date ranges for quick selection
 */
export const COMMON_DATE_RANGES = {
  today: () => ({ startDate: getTodayFormatted(), endDate: getTodayFormatted() }),
  yesterday: () => ({ startDate: getYesterdayFormatted(), endDate: getYesterdayFormatted() }),
  last7Days: () => getDateRange(7),
  last30Days: () => getDateRange(30),
  last90Days: () => getDateRange(90),
  thisMonth: getCurrentMonthRange,
  lastMonth: getPreviousMonthRange,
  thisWeek: getCurrentWeekRange,
  lastWeek: getPreviousWeekRange,
};
