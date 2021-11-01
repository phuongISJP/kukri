export class CampaignClosureSummary {
    public campaigns: number;
    public totalCommission: number;
    public atCommission: number;
    public publisherReward: number;
    public conversions: number;
    public transactionItems: number;

    constructor() {
        this.campaigns = 0;
        this.totalCommission = 0;
        this.atCommission = 0;
        this.publisherReward = 0;
        this.conversions = 0;
        this.transactionItems = 0;
    }
}