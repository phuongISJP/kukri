/**
 * Permission Constants
 * Centralized permission names used throughout the application
 */

/**
 * Click Flood Detection Permissions
 */
export const CLICK_FLOOD_PERMISSIONS = {
  READ: 'click_flood:read',
  WRITE: 'click_flood:write',
} as const;

/**
 * Click Session Permissions
 */
export const CLICK_SESSION_PERMISSIONS = {
  VIEW: 'click_session:view',
} as const;

/**
 * Postback Monitoring Permissions
 */
export const POSTBACK_MONITORING_PERMISSIONS = {
  VIEW: 'postback_summary:view',
} as const;

/**
 * All application permissions
 */
export const PERMISSIONS = {
  CLICK_FLOOD: CLICK_FLOOD_PERMISSIONS,
  CLICK_SESSION: CLICK_SESSION_PERMISSIONS,
  POSTBACK_MONITORING: POSTBACK_MONITORING_PERMISSIONS,
} as const;

/**
 * Type definitions for permissions
 */
export type ClickFloodPermission = typeof CLICK_FLOOD_PERMISSIONS[keyof typeof CLICK_FLOOD_PERMISSIONS];
export type ClickSessionPermission = typeof CLICK_SESSION_PERMISSIONS[keyof typeof CLICK_SESSION_PERMISSIONS];
export type PostbackMonitoringPermission = typeof POSTBACK_MONITORING_PERMISSIONS[keyof typeof POSTBACK_MONITORING_PERMISSIONS];
export type Permission = ClickFloodPermission | ClickSessionPermission | PostbackMonitoringPermission;

export default PERMISSIONS;
