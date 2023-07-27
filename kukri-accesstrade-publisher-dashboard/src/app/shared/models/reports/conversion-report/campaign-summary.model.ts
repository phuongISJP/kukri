import { ConversionReport } from "..";

export class CampaignSummary {
    
    public completed: boolean;
    public expanded: boolean;
    public campaignId: number;
    public campaignName: string;
    public customerType: string;
    public verificationIdCount: number;
    public clickTimeCount: number;
    public conversionTimeCount: number;
    public confirmationTimeCount: number;
    public totalReward: number;
    public conversionCount: number;
    public conversionReports: ConversionReport[] = [];
}

export class CampaignDetails {
    constructor(
        public campaignId: number,
        public campaignName: string,
        public customerType: string,
    ) {
    }
}
