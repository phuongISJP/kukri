import { CampaignReward } from './campaign-reward.model';

export class CampaignConversionsPending {
    public totalReward: number;
    public campaignRewards: CampaignReward[];

    constructor(totalReward: number, campaignRewards: CampaignReward[]) {
        this.totalReward = totalReward;
        this.campaignRewards = campaignRewards;
    }
}