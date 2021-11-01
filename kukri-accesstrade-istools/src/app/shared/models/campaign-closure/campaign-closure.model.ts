export class CampaignClosure {
    public closeMonth: string;
    public campaignId: number;
    public campaignName: string;
    public totalCommission: number;
    public atCommission: number;
    public publisherReward: number;
    public conversions: number;
    public transactionItems: number;

    constructor( closeMonth: string, campaignId: number, campaignName: string) {
        this.closeMonth = closeMonth;
        this.campaignId = campaignId;
        this.campaignName = campaignName;
        this.totalCommission = 0;
        this.atCommission = 0;
        this.publisherReward = 0;
        this.conversions = 0;
        this.transactionItems = 0;
    }
}