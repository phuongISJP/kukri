import { BaseReport } from '../base-report.model';

export class CampaignReport extends BaseReport {
    
    public campaignId: string;
    public campaignName: string;
    public campaignDisplayedName: string;
}