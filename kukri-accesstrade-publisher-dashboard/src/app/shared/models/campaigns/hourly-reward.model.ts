export class HourlyRewardItem {
    constructor(
        public type: string,
        public name: string,
        public monthlyReward: number,
        public reward: number,
        public customerType: string,
        public rewardByPublisherCurrency: number,
        public targetTimeFrom: string,
        public targetTimeTo: string,
        public isExpired: boolean
    ) {
    }
}

export interface HourlyRewardResponse {
    hourlyRewards: HourlyRewardItem[];
}
