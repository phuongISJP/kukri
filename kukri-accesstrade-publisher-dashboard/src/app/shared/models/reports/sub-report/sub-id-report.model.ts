import { BaseReport } from "../base-report.model";

export class SubIdReport{
    public subIdDisplayedName: string;
    public subIdType : string;
    public campaignId : string;
    public campaignName : string;
    public clicks: number;
    public conversions: number;
    public conversionRate: number;
    public transactionAmount: number;
    public reward: number;
    public earningsPerClick: number;
}