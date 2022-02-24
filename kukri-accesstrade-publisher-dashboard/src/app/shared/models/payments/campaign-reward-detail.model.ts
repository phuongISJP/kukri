export class CampaignRewardDetail {
    public campaignName: string;
    public rewardMonth: string;
    public amount: number;

    constructor(campaignName: string, rewardMonth: string, amount: number) {
        this.campaignName = campaignName;
        this.rewardMonth = rewardMonth;
        this.amount = amount;
    }
}