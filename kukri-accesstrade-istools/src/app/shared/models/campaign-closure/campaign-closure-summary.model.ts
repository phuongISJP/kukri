export class CampaignClosureSummary {
    public totalCampaigns: number;
    public totalCommission: number;
    public atCommission: number;
    public publisherReward: number;
    public conversions: number;
    public transactionItems: number;
    public currency: string;
    public loadedTime: string;

    constructor() {
        this.totalCampaigns = 0;
        this.totalCommission = 0;
        this.atCommission = 0;
        this.publisherReward = 0;
        this.conversions = 0;
        this.transactionItems = 0;
        this.currency = '';
        this.loadedTime = '';
    }
}