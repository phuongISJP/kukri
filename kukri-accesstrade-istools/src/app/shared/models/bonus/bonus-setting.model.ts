export class BonusSettingConditions {
    fromDate: string;
    toDate: string;
    statuses: string[];

    constructor(fromDate: string, toDate: string) {
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}

export class BonusSettingData {
    constructor(
        public bonusSettingId: number,
        public campaignId: number,
        public campaignName: string,
        public rewardTargetFrom: string,
        public rewardTargetTo: string,
        public durationType: string | null,
        public paymentBy: string,
        public budgetCap: number,
        public status: string
    ) {
    }
}
