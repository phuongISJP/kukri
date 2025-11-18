/**
 * Utility functions for session data processing
 */

import {SessionData, SessionTableRow} from '@/types/session';
import dayjs from 'dayjs';
import {Md5} from 'ts-md5';

/**
 * Transform SessionData to SessionTableRow for table display
 */
export function transformSessionData(sessions: SessionData[]): SessionTableRow[] {
  return sessions.map((session) => ({
    uuid: session.sessionId,
    rk: session.rk,
    siteNo: session.siteId,
    bannerId: session.creativeId,
    clickDate: formatClickTime(session.clickTime),
    additionalParameters: session.additionalParameters,
    _original: session,
  }));
}

/**
 * Format click time from API format to display format
 * Input: "2022-09-15 17:21:44"
 * Output: "2022-09-15 17:21:44" (same format, but validated)
 */
export function formatClickTime(clickTime: string): string {
  const parsed = dayjs(clickTime, 'YYYY-MM-DD HH:mm:ss');
  if (!parsed.isValid()) {
    return clickTime; // Return original if parsing fails
  }
  return parsed.format('YYYY-MM-DD HH:mm:ss');
}

/**
 * Truncate long text with ellipsis
 */
export function truncateText(text: string, maxLength: number = 30): string {
  if (text === '-' || text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + '...';
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

/**
 * Generate full session IDs with MD5 prefix
 * Format: MD5(campaignId) + sessionId
 * @param campaignNo Campaign number for generating MD5 prefix
 * @param sessionIds Array of session IDs to be prefixed
 * @returns Array of full IDs with MD5 prefix
 */
export function generateSessionIds(campaignNo: string, sessionIds: string[]): string[] {
  const md5Prefix = Md5.hashStr(campaignNo);
  return sessionIds.map((sessionId) => `${md5Prefix}${sessionId}`);
}
