import { BaseReport } from '../base-report.model';

export class CampaignReport extends BaseReport {
    
    public campaignId: number;
    public campaignName: string;
    public campaignDisplayedName: string;
}