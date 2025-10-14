import { getApiService } from '@/lib/api-instance';
import { CFDRule, CFDRulesResponse } from '@/types/cfd';
import { ApiError } from '@/lib/api-error';

/**
 * CFD Service
 * Handles all API calls related to Click Flood Detection rules
 *
 * Note: This service does NOT support delete operations.
 * Rules can only be enabled/disabled via status toggle.
 */
export class CFDService {
  private apiService = getApiService();
  private baseUrl = '/api/click-flood-detection/rules';

  /**
   * Fetch all CFD rules
   * @returns Promise<CFDRule[]> - Array of all CFD rules
   * @throws {ApiError} - On network or server errors
   */
  async fetchRules(): Promise<CFDRule[]> {
    try {
      const response = await this.apiService.get<CFDRulesResponse>(this.baseUrl);
      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw new ApiError(`Failed to fetch CFD rules: ${error.message}`, error.status);
      }
      throw new Error('Failed to fetch CFD rules');
    }
  }

  /**
   * Create a new CFD rule
   * @param data - Partial CFD rule data
   * @returns Promise<CFDRule> - Created rule
   * @throws {ApiError} - On validation or server errors
   */
  async createRule(data: Partial<CFDRule>): Promise<CFDRule> {
    try {
      const response = await this.apiService.post<{ data: CFDRule; message: string }>(
        this.baseUrl,
        data
      );
      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new Error('Failed to create CFD rule');
    }
  }

  /**
   * Update an existing CFD rule
   * @param id - Rule ID to update
   * @param data - Partial CFD rule data
   * @returns Promise<CFDRule> - Updated rule
   * @throws {ApiError} - On validation or server errors
   */
  async updateRule(id: number, data: Partial<CFDRule>): Promise<CFDRule> {
    try {
      const response = await this.apiService.put<{ data: CFDRule; message: string }>(
        `${this.baseUrl}/${id}`,
        data
      );
      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new Error('Failed to update CFD rule');
    }
  }

  /**
   * Toggle a single rule's status
   * @param id - Rule ID to toggle
   * @param status - New status (true = enabled, false = disabled)
   * @returns Promise<{ id: number; status: boolean }> - Updated rule status
   * @throws {ApiError} - On network or server errors
   */
  async toggleRuleStatus(id: number, status: boolean): Promise<{ id: number; status: boolean }> {
    try {
      const response = await this.apiService.patch<{ data: { id: number; status: boolean }; message: string }>(
        `${this.baseUrl}/${id}/status`,
        { status }
      );
      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new Error('Failed to toggle rule status');
    }
  }

  /**
   * Bulk toggle status for multiple rules
   * Falls back to individual calls if bulk API not available
   * @param ruleIds - Array of rule IDs to update
   * @param status - New status (true = enabled, false = disabled)
   * @returns Promise<{ updated: number }> - Number of rules updated
   * @throws {ApiError} - On network or server errors
   */
  async bulkToggleStatus(ruleIds: number[], status: boolean): Promise<{ updated: number }> {
    return this.bulkToggleStatusViaIndividualCalls(ruleIds, status);
  }

  /**
   * Bulk toggle using dedicated bulk API endpoint
   * @private
   */
  private async bulkToggleStatusViaBulkAPI(
    ruleIds: number[], 
    status: boolean
  ): Promise<{ updated: number }> {
    try {
      const response = await this.apiService.patch<{ data: { updated: number }; message: string }>(
        `${this.baseUrl}/bulk/status`,
        { ruleIds, status }
      );
      return response.data.data;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new Error('Failed to bulk toggle rule status');
    }
  }

  /**
   * Bulk toggle using multiple individual API calls
   * Fallback strategy when bulk API not available
   * @private
   */
  private async bulkToggleStatusViaIndividualCalls(
    ruleIds: number[], 
    status: boolean
  ): Promise<{ updated: number }> {
    try {
      // Execute all individual toggles in parallel for better performance
      const results = await Promise.allSettled(
        ruleIds.map(id => this.toggleRuleStatus(id, status))
      );

      // Count successful updates
      const successCount = results.filter(result => result.status === 'fulfilled').length;
      const failedCount = results.filter(result => result.status === 'rejected').length;

      // If some failed, throw error with details
      if (failedCount > 0) {
        const failedResults = results
          .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
          .map(result => result.reason);
        
        console.error('Some bulk toggle operations failed:', failedResults);
        
        // If all failed, throw error
        if (successCount === 0) {
          throw new Error(`Failed to toggle any rules. All ${failedCount} operations failed.`);
        }
        
        // Partial success - still return success count but log warning
        console.warn(`Bulk toggle partially succeeded: ${successCount} succeeded, ${failedCount} failed`);
      }

      return { updated: successCount };
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to bulk toggle rule status via individual calls');
    }
  }
}


export const cfdService = new CFDService();