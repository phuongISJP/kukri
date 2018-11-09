import { Item } from '../../common';

export class CampaignReport {

    public campaignId: number;
    public campaignName: string;
    public campaignStatus: string;
    public merchantId: string;
    public merchantName: string;
    public impressions: number;
    public clicks: number;
    public clickThroughRate: number;
    public conversions: number;
    public conversionRate: number;
    public transactionItems: number;
    public transactionAmount: number;
    public clickReward: number;
    public salesReward: number;
    public reward: number;
    public atCommission: number;
    public merchantAgentCommission: number;
    public publisherAgentCommission: number;
    public totalCommission: number;
    public campaignFixedFee: number;
    public pendingConversionCount: number;
    public rejectedConversionCount: number;
    public approvedConversionCount: number;
    public approvalRate: number;
}