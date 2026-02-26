import { RefreshStatusResponse } from "@/types/refresh-status";
import { api } from "@/lib/api-instance";
export class RefreshStatusService {

  private readonly endpoint = "/v1/staff/refresh-status";

  async getRefreshStatus(): Promise<RefreshStatusResponse> {
    try {
      const response = await api.get<RefreshStatusResponse>(this.endpoint);

      return response.data;
    } catch (error) {
      console.error("API call failed:", error);
      throw error;
    }
  }
}

// Export singleton instance
export const refreshStatusService = new RefreshStatusService();
