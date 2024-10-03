export class CampaignReward {
    public campaignName: string;
    public reward: number;
    public rewardMonth: {
        month: number,
        year: number
    };

    constructor(campaignName: string, reward: number, rewardMonth: { month: number, year: number }) {
        this.campaignName = campaignName;
        this.reward = reward;
        this.rewardMonth = rewardMonth;
    }
}