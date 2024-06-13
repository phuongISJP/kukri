import {CampaignReward} from './campaign-reward.model';

export class PaymentProcessSummary {
    public totalReward: number;
    public content: CampaignReward[];

    constructor(totalReward: number, content: CampaignReward[]) {
        this.totalReward = totalReward;
        this.content = content;
    }
}

export class PaymentInProcessState {
    public totalReward: number;
    public content: {
        rewardPaid: ProcessDetails,
        rewardBeingProcessPayment: ProcessDetails,
    };
}

export class ProcessDetails {
    constructor(
        public totalReward: number,
        public campaignRewards: CampaignReward[]
    ) {
    }
}

