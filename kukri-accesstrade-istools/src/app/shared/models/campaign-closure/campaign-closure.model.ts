export class CampaignClosure {
    public id: number;
    public closedMonth: string;
    public closedFrom: string;
    public closedTo: string;
    public note: string;
    public closedAt: string;
    public campaignId: number;
    public campaignName: string;
    public totalCommission: number;
    public atCommission: number;
    public publisherReward: number;
    public conversions: number;
    public transactionItems: number;
    public closedBy: string;
    public paymentGenerationStatus: string;

    constructor( id: number, closedMonth: string, closedAt: string, campaignId: number, campaignName: string ) {
        this.id = id;
        this.closedMonth = closedMonth;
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