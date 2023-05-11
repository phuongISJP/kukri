import { CampaignSummary } from "../..";

export class ConversionReportDetails {
    public campaignSummaries: CampaignSummary[];
    public totalReward: number;
    public conversionCount: number;
    public currencyCode: string;
    public campaignCount: number;
    public isPostbackEnabled: boolean;

    constructor(campaignSummaries: CampaignSummary[], totalReward: number, totalConversionsCount: number, isPostbackEnabled: boolean, campaignCount: number, currencyCode: string) {
        this.campaignSummaries = campaignSummaries;
        this.totalReward = totalReward;
        this.conversionCount = totalConversionsCount;
        this.isPostbackEnabled = isPostbackEnabled;
        this.campaignCount = campaignCount;
        this.currencyCode = currencyCode;
    }
}