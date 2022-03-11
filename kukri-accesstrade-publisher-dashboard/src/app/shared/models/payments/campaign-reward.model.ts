export class CampaignReward {
    public campaignName: string;
    public reward: number;

    constructor(campaignName: string, reward: number) {
        this.campaignName = campaignName;
        this.reward = reward;
    }
}