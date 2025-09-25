export interface Campaign {
  id?: string;      
  value?: number;   
  name: string;     
}

export interface CampaignApiResponse {
  campaigns?: Campaign[];
  data?: Campaign[];
}

export interface CampaignFilters {
  searchKeyword?: string;
  countryCode?: string;
}