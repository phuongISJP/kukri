import {getApiService} from '@/lib/api-instance';
import {ApiResponse} from '@/types/api';

/**
 * Permission Service
 * Handles staff permission checks via API
 */
export class PermissionService {
  private apiService;

  constructor() {
    this.apiService = getApiService();
  }

  /**
   * Check if the current user has a specific permission
   * @param permissionName - The permission name to check (e.g., 'click_flood:read', 'click_flood:write')
   * @returns Promise<boolean> - True if user has permission, false otherwise
   */
  async checkPermission(permissionName: string): Promise<boolean> {
    try {
      const response: ApiResponse<boolean> = await this.apiService.get<boolean>(
        `/v1/staff/permission/check/${permissionName}`
      );
      return response.data || false;
    } catch (error) {
      console.error(`Permission check failed for ${permissionName}:`, error);
      return false;
    }
  }

  /**
   * Check multiple permissions at once
   * @param permissionNames - Array of permission names to check
   * @returns Promise<Record<string, boolean>> - Object mapping permission names to their status
   */
  async checkMultiplePermissions(permissionNames: string[]): Promise<Record<string, boolean>> {
    try {
      const results = await Promise.all(
        permissionNames.map(async (name) => {
          const hasPermission = await this.checkPermission(name);
          return { name, hasPermission };
        })
      );

      return results.reduce((acc, { name, hasPermission }) => {
        acc[name] = hasPermission;
        return acc;
      }, {} as Record<string, boolean>);
    } catch (error) {
      console.error('Multiple permission check failed:', error);
      return permissionNames.reduce((acc, name) => {
        acc[name] = false;
        return acc;
      }, {} as Record<string, boolean>);
    }
  }

  /**
   * Check if user is all country data access permitted
   * @returns Promise<boolean>
   */
  async isAllCountryDataAccessPermitted(): Promise<boolean> {
    try {
      const response: ApiResponse<boolean> = await this.apiService.get<boolean>(
        '/v1/staff/permission/is-all-country-data-access-permitted'
      );
      return response.data || false;
    } catch (error) {
      console.error('All country data access permission check failed:', error);
      return false;
    }
  }
}

// Export singleton instance
export const permissionService = new PermissionService();

// Export default
export default permissionService;
