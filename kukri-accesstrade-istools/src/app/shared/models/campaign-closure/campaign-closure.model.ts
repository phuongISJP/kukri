export class CampaignClosure {
    public id: number;
    public closeMonth: string;
    public closedAt: string;
    public campaignId: number;
    public campaignName: string;
    public totalCommission: number;
    public atCommission: number;
    public publisherReward: number;
    public conversions: number;
    public transactionItems: number;

    constructor( id: number, closeMonth: string, closedAt: string, campaignId: number, campaignName: string ) {
        this.id = id;
        this.closeMonth = closeMonth;
        this.closedAt = closedAt;
        this.campaignId = campaignId;
        this.campaignName = campaignName;
        this.totalCommission = 0;
        this.atCommission = 0;
        this.publisherReward = 0;
        this.conversions = 0;
        this.transactionItems = 0;
    }
}