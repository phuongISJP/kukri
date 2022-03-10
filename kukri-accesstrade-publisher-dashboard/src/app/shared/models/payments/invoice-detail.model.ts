import { CampaignRewardDetail } from "./campaign-reward-detail.model";

export class InvoiceDetail {

    public invoiceId: string;
    public totalReward: number;
    public rewards: CampaignRewardDetail[];

    constructor(invoiceId: string,
        totalReward: number,
        rewards: CampaignRewardDetail[]
    ) {
        this.invoiceId = invoiceId;
        this.totalReward = totalReward;
        this.rewards = rewards;
    }
}