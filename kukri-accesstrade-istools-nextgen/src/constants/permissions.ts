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
 * All application permissions
 */
export const PERMISSIONS = {
  CLICK_FLOOD: CLICK_FLOOD_PERMISSIONS,
} as const;

/**
 * Type definitions for permissions
 */
export type ClickFloodPermission = typeof CLICK_FLOOD_PERMISSIONS[keyof typeof CLICK_FLOOD_PERMISSIONS];
export type Permission = ClickFloodPermission;

export default PERMISSIONS;
