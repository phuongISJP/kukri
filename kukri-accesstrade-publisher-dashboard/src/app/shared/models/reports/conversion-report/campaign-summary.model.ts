
export class CampaignSummary {

    public completed: boolean;
    public expanded: boolean;
    public campaignId: number;
    public campaignName: string;
    public customerType: string;
    public totalReward: number;
    public conversionCount: number;
}

export class CampaignDetails {
    constructor(
        public campaignId: number,
        public campaignName: string,
        public customerType: string,
    ) {
    }
}
