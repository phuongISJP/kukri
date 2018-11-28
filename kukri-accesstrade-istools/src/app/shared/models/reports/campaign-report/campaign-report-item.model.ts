import { BaseReport } from '../base-report.model';

export class CampaignReportItem extends BaseReport {

    public campaignId: string;
    public campaignName: string;
    public campaignStatus: string;
    public merchantId: string;
    public merchantName: string;
    public campaignFixedFee: number;
}